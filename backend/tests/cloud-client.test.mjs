import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { runInNewContext } from "node:vm";

const script = readFileSync(new URL("../../cloud/assets/scripts/cloud-client.mjs", import.meta.url), "utf8")
  .replace(/^import [^\n]+\n/gm, "");
const grades = "ufar-year-one-v1";
const planner = "ufar-assessments-v1";
const profile = {display_name: "Synthetic Student", faculty_id: "informatics", academic_year: 1};
const session = {data: {user: {id: "synthetic", emailVerified: true}}};

function deferred() {
  let resolve;
  const promise = new Promise(done => { resolve = done; });
  return {promise, resolve};
}

function setup({fetch, getSession = async () => session, tokenSubject = "synthetic"}) {
  const window = {addEventListener() {}};
  const document = {dispatchEvent() {}};
  const claims = Buffer.from(JSON.stringify({sub: tokenSubject})).toString("base64url");
  runInNewContext(script, {
    window, document, fetch, setTimeout, clearTimeout, AbortController, Event, TextDecoder, atob,
    BetterAuthVanillaAdapter: options => options,
    createAuthClient: () => ({getSession, token: async () => ({data: {token: "header." + claims + ".signature"}})}),
  });
  return window.ElanCloud;
}

const row = (state_key, value, revision) => ({state_key, value, revision});
const reply = (data, status = 200) => Response.json(data, {status});

test("startup avoids loading profile data a token does not match to its session", async () => {
  const cloud = setup({tokenSubject: "different-session", fetch() {
    assert.fail("switching accounts must stop the request before it is sent");
  }});
  await assert.rejects(cloud.initialize(), /session/);
  assert.equal(cloud.ready, false);
  assert.equal(cloud.account, null);
});

test("cloud startup times out and late state cannot replace the guest session", async () => {
  const stateRequested = deferred();
  const stateResponse = deferred();
  const cloud = setup({fetch(url) {
    if (url.endsWith("/profile")) return reply({profile});
    stateRequested.resolve();
    return stateResponse.promise;
  }});
  const starting = assert.rejects(cloud.initialize(40), /timeout/);
  await stateRequested.promise;
  await starting;
  assert.equal(cloud.ready, false);
  assert.equal(cloud.account, null);
  stateResponse.resolve(reply({state: [row(grades, '{"1":19}', 1)]}));
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(cloud.ready, false);
  assert.equal(cloud.get(grades, "guest"), "guest");
});

test("conflicting grade changes stay exportable while a separate planner record saves", async () => {
  let remote = '{"1":18}';
  let states = 0;
  const writes = [];
  const cloud = setup({async fetch(url, request) {
    if (url.endsWith("/profile")) return reply({profile});
    if (url.endsWith("/state")) {
      return reply({state: [states++ === 0 ? row(grades, '{"1":10}', 1) : row(grades, remote, 2)]});
    }
    const key = url.split("/").at(-1);
    writes.push(key);
    return key === grades ? reply({error: "conflict"}, 409) : reply({revision: 1});
  }});
  await cloud.initialize();
  cloud.set(grades, '{"1":15}');
  cloud.set(planner, '{"a":[]}');
  assert.equal(await cloud.flush(), false);
  assert.deepEqual(writes, [grades, planner]);
  assert.equal(cloud.hasConflicts, true);
  assert.equal(cloud.exportState().state[grades], '{"1":15}');
  assert.equal(await cloud.flush(), false);
  assert.deepEqual(writes, [grades, planner], "retry must not overwrite a divergent cloud value");
  remote = '{"1":15}';
  assert.equal(await cloud.flush(), true);
  assert.equal(cloud.status, "saved");
});

test("retry acknowledges an earlier write that reached the server without a response", async () => {
  let saved = "{}";
  let revision = 1;
  const writes = [];
  const cloud = setup({async fetch(url, request) {
    if (url.endsWith("/profile")) return reply({profile});
    if (url.endsWith("/state")) return reply({state: [row(grades, saved, revision)]});
    const write = JSON.parse(request.body);
    writes.push(write);
    if (write.revision !== revision) return reply({error: "conflict"}, 409);
    saved = write.value;
    revision += 1;
    if (revision === 2) throw new Error("connection closed");
    return reply({revision});
  }});
  await cloud.initialize();
  cloud.set(grades, '{"1":15}');
  assert.equal(await cloud.flush(), false);
  assert.equal(await cloud.flush(), true);
  assert.equal(cloud.hasConflicts, false);
  cloud.set(grades, '{"1":19}');
  assert.equal(await cloud.flush(), true);
  assert.deepEqual(writes.map(write => write.revision), [1, 1, 2]);
});

test("concurrent callers await the same in-flight save", async () => {
  const saving = deferred();
  const write = deferred();
  const cloud = setup({async fetch(url) {
    if (url.endsWith("/profile")) return reply({profile});
    if (url.endsWith("/state")) return reply({state: []});
    write.resolve();
    return saving.promise;
  }});
  await cloud.initialize();
  cloud.set(grades, '{"1":15}');
  const first = cloud.flush();
  await write.promise;
  const second = cloud.flush();
  assert.equal(first, second);
  saving.resolve(reply({revision: 1}));
  assert.equal(await second, true);
  assert.equal(cloud.unsaved, false);
});
