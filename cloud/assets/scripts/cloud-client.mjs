import { createAuthClient } from "@neon/auth";
import { BetterAuthVanillaAdapter } from "@neon/auth/vanilla/adapters";

const auth = createAuthClient("https://ep-damp-hall-bhfi020b.neonauth.c-10.eu-central-1.aws.neon.tech/elan/auth", {
  adapter: BetterAuthVanillaAdapter({fetchOptions: {timeout: 15000}}),
});
const apiBase = "https://br-broad-wildflower-bhpku4cv-elanapi.compute.c-10.eu-central-1.aws.neon.tech";
const gradeKeys = new Set(["ufar-year-one-v1", "ufar-flexible-gradebook-v1", "ufar-assessments-v1"]);
const keys = new Set([
  ...gradeKeys,
  "ufar-flexible-gradebook-selected-year-v1",
  "ufar-flexible-gradebook-selected-faculty-v1",
  "ufar-workbook-law-track",
]);
const values = new Map();
const revisions = new Map();
const pending = new Map();
const conflicts = new Set();
let account = null;
let timer, activeFlush;
let startupVersion = 0;
let failed = false, ready = false;

const event = () => document.dispatchEvent(new Event("elan:cloud-status"));

function unwrap(result) {
  if (result.error) throw new Error(result.error.code || "auth_failed");
  return result.data;
}

// This comparison prevents using a new session's token with the previous
// account's data. The API still verifies the token and authorizes each request.
function tokenMatchesSession(token, userId) {
  if (typeof token !== "string") return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  try {
    const payload = parts[1].replaceAll("-", "+").replaceAll("_", "/");
    const bytes = Uint8Array.from(atob(payload), character => character.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes)).sub === userId;
  } catch {
    return false;
  }
}

async function withDeadline(milliseconds, action) {
  const controller = new AbortController();
  let deadlineTimer;
  const deadline = new Promise((_, reject) => {
    deadlineTimer = setTimeout(() => {
      reject(new Error("timeout"));
      controller.abort();
    }, milliseconds);
  });
  try {
    return await Promise.race([deadline, action(controller.signal)]);
  } finally {
    clearTimeout(deadlineTimer);
  }
}

async function api(path, method, body, signal, expectedAccountId = account?.id) {
  const session = unwrap(await auth.getSession());
  if (!session?.user?.emailVerified || (expectedAccountId && session.user.id !== expectedAccountId)) {
    throw new Error("session");
  }
  if (signal.aborted) throw new Error("timeout");
  const token = unwrap(await auth.token())?.token;
  if (!tokenMatchesSession(token, session.user.id)) throw new Error("session");
  if (signal.aborted) throw new Error("timeout");
  const response = await fetch(apiBase + path, {
    method,
    headers: {Authorization: "Bearer " + token, ...(body ? {"Content-Type": "application/json"} : {})},
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
    signal,
  });
  if (!response.ok) {
    const error = new Error("api");
    error.status = response.status;
    throw error;
  }
  return response.json();
}

function request(path, method = "GET", body) {
  return withDeadline(15000, signal => api(path, method, body, signal));
}

function stateRows(response) {
  if (!Array.isArray(response?.state)) throw new Error("api");
  return response.state.filter(row => keys.has(row?.state_key));
}

async function initialize(timeout = 10000) {
  if (pending.size) throw new Error("unsaved");
  const version = ++startupVersion;
  account = null;
  values.clear();
  revisions.clear();
  conflicts.clear();
  ready = false;
  failed = false;
  const snapshot = await withDeadline(timeout, async signal => {
    const session = unwrap(await auth.getSession());
    if (!session?.user?.emailVerified) return {account: null, rows: []};
    if (signal.aborted) throw new Error("timeout");
    const user = session.user;
    const {profile} = await api("/v1/profile", "GET", undefined, signal, user.id);
    const rows = profile ? stateRows(await api("/v1/state", "GET", undefined, signal, user.id)) : [];
    return {
      account: {
        id: user.id,
        name: profile?.display_name || user.name,
        email: user.email,
        academicProfile: profile ? {facultyId: profile.faculty_id, year: Number(profile.academic_year)} : null,
      },
      rows,
    };
  });
  if (version !== startupVersion) return;
  account = snapshot.account;
  for (const row of snapshot.rows) {
    values.set(row.state_key, row.value);
    revisions.set(row.state_key, row.revision);
  }
  ready = true;
}

async function saveProfile(display_name, faculty_id, academic_year) {
  await request("/v1/profile", "PUT", {display_name, faculty_id, academic_year});
}

function get(key, fallback) {
  return values.has(key) ? values.get(key) : fallback;
}

function set(key, value) {
  if (!ready || !account?.academicProfile || !keys.has(key)) return;
  value = String(value);
  if (values.get(key) === value) return;
  values.set(key, value);
  pending.set(key, value);
  clearTimeout(timer);
  timer = setTimeout(flush, 700);
  event();
}

async function syncPending(attempt) {
  let snapshot;
  async function reconcile(key, attemptedValue) {
    snapshot ??= stateRows(await request("/v1/state"));
    const remote = snapshot.find(row => row.state_key === key);
    const latest = pending.get(key);
    // A retry can observe a write that reached the server before the response was lost.
    if (remote && (remote.value === attemptedValue || remote.value === latest)) {
      revisions.set(key, remote.revision);
      if (remote.value === latest) pending.delete(key);
      conflicts.delete(key);
    } else {
      conflicts.add(key);
    }
  }

  for (const [key, value] of attempt) {
    try {
      if (conflicts.has(key)) {
        await reconcile(key, value);
        continue;
      }
      try {
        const result = await request("/v1/state/" + key, "PUT", {value, revision: revisions.get(key) || 0});
        revisions.set(key, result.revision);
        if (pending.get(key) === value) pending.delete(key);
      } catch (error) {
        if (error.status !== 409) throw error;
        await reconcile(key, value);
      }
    } catch {
      failed = true;
    }
  }
  return pending.size === 0;
}

function flush() {
  if (activeFlush) return activeFlush;
  clearTimeout(timer);
  if (!pending.size) return Promise.resolve(true);
  failed = false;
  const attempt = new Map(pending);
  activeFlush = Promise.resolve().then(() => syncPending(attempt)).finally(() => {
    activeFlush = undefined;
    event();
    // Include edits made during this save without automatically retrying failed writes.
    if ([...pending].some(([key, value]) => !conflicts.has(key) && attempt.get(key) !== value)) {
      clearTimeout(timer);
      timer = setTimeout(flush, 250);
    }
  });
  event();
  return activeFlush;
}

window.addEventListener("online", () => { if (pending.size) flush(); });
window.addEventListener("beforeunload", event => {
  if (pending.size) {
    event.preventDefault();
    event.returnValue = "";
  }
});

function importLegacy(data) {
  if (!ready || !account?.academicProfile || !data || data.format !== "elan-academic-state-v1"
      || !data.state || typeof data.state !== "object" || Array.isArray(data.state)) throw new Error("import");
  const entries = Object.entries(data.state);
  for (const [key, value] of entries) {
    if (!keys.has(key) || typeof value !== "string" || new TextEncoder().encode(value).length > 131072) throw new Error("import");
    if (gradeKeys.has(key)) JSON.parse(value);
  }
  let added = 0;
  for (const [key, value] of entries) {
    if (!values.has(key)) {
      set(key, value);
      added++;
    }
  }
  return added;
}

function exportState() {
  return {format: "elan-academic-state-v1", state: Object.fromEntries(values)};
}

window.ElanCloud = {
  auth, unwrap, initialize, saveProfile, get, set, flush, keys, importLegacy, exportState,
  get account() { return account; },
  get ready() { return ready; },
  get status() {
    if (failed || conflicts.size) return "error";
    return activeFlush || pending.size ? "pending" : "saved";
  },
  get hasConflicts() { return conflicts.size > 0; },
  get unsaved() { return pending.size > 0; },
};
