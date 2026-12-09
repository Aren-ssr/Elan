/* Shared browser utilities */
const locales = ['en', 'hy', 'ru', 'fr'];
const $ = id => document.getElementById(id);

let studentStorageId = '';

function studentStorageKey(key) {
  if (!studentStorageId || key === 'ufar-lang' || key === 'ufar-theme') return key;
  return 'elan-student:' + studentStorageId + ':' + key;
}

function pref(key, fallback) {
  try { return localStorage.getItem(studentStorageKey(key)) || fallback; }
  catch { return fallback; }
}

function set(key, value) {
  try { localStorage.setItem(studentStorageKey(key), value); }
  catch { /* The calculator also works without persistent storage. */ }
}

let lang = Number(pref('ufar-lang', '1'));
if (!locales[lang]) lang = 1;
const t = key => strings[key][lang];

function num(id) {
  const input = $(id);
  return input.validity.valid && input.value.trim() !== '' ? Number(input.value) : NaN;
}

function fmt(value, digits = 2) {
  if (value === null) return '—';
  return value.toLocaleString(locales[lang], {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function node(tag, text, className) {
  const element = document.createElement(tag);
  element.textContent = text;
  if (className) element.className = className;
  return element;
}

function button(text, action) {
  const element = node('button', text, 'secondary');
  element.type = 'button';
  element.onclick = action;
  return element;
}

function updateTheme() {
  const theme = $('theme');
  theme.setAttribute('aria-label', t(48));
  theme.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'dark'));
}
;

/* Account, sign-in and profile */
(() => {
  const accountsKey = 'elan-accounts-v1';
  const sessionKey = 'elan-session-v1';
  const openProfileKey = 'elan-open-profile';
  const views = {
    login: {title: 224, intro: 225},
    register: {title: 230, intro: 231},
    reset: {title: 235, intro: 236},
    recovery: {title: 243, intro: 246},
  };
  const authView = $('auth-view');
  const opener = $('account-open');
  const closer = $('account-close');
  const passwordToggle = document.querySelector('[data-password-toggle]');
  let view = 'login';
  let pendingRegistration = null;
  let error = 0;
  let status = 0;
  let busy = false;
  let passwordVisible = false;
  const passwordInputs = ['register-password', 'reset-password'].map($);
  const loginIdentifier = $('login-email');
  const loginPassword = $('login-password');

  function updateLoginIdentifierState() {
    const missing = loginPassword.value.length > 0 && loginIdentifier.value.trim() === '';
    if (missing || loginIdentifier.hasAttribute('data-invalid')) loginIdentifier.setAttribute('aria-invalid', 'true');
    else loginIdentifier.removeAttribute('aria-invalid');
  }

  loginIdentifier.addEventListener('input', updateLoginIdentifierState);
  loginPassword.addEventListener('input', updateLoginIdentifierState);

  function passwordRequirements(password) {
    return {
      upper: /\p{Lu}/u.test(password),
      length: Array.from(password).length >= 8,
      digit: /\p{Nd}/u.test(password),
    };
  }

  function updatePasswordGuide(input) {
    const checklist = $(input.id + '-help');
    checklist.hidden = input.value.length === 0;
    const results = passwordRequirements(input.value);
    for (const item of checklist.querySelectorAll('[data-password-rule]')) {
      const met = results[item.dataset.passwordRule];
      item.dataset.met = String(met);
      const mark = item.querySelector('.password-rule-mark');
      mark.textContent = met ? '✓' : '○';
      const state = item.querySelector('.password-rule-state');
      const message = ' ' + t(met ? 270 : 271);
      if (state.textContent !== message) state.textContent = message;
    }
  }

  for (const input of passwordInputs) {
    input.addEventListener('input', () => updatePasswordGuide(input));
  }

  function readAccounts() {
    return JSON.parse(localStorage.getItem(accountsKey)) || {accounts: [], legacyOwner: ''};
  }

  function signedInAccount() {
    try {
      const session = JSON.parse(sessionStorage.getItem(sessionKey));
      if (!session) return null;
      const {accounts, legacyOwner} = readAccounts();
      const account = accounts.find(item => item.id === session.id && item.version === session.version);
      if (!account) return null;
      return {id: account.id, name: account.name, email: account.email, ownsLegacyGrades: account.id === legacyOwner, academicProfile: account.academicProfile};
    } catch {
      return null;
    }
  }

  const account = signedInAccount();
  globalThis.studentAcademicProfile = account?.academicProfile;
  let hasLegacyOwner = false;
  try { hasLegacyOwner = Boolean(readAccounts().legacyOwner); } catch { /* Storage may be blocked. */ }
  // Keep existing grades with the first account while giving visitors their own space.
  studentStorageId = account ? (account.ownsLegacyGrades ? '' : account.id) : (hasLegacyOwner ? 'guest' : '');
  opener.dataset.signedIn = String(Boolean(account));
  document.body.dataset.signedIn = String(Boolean(account));
  let returnToAcademics = false;
  $('account-email').textContent = account?.email || '';
  $('account-name').textContent = account?.name || '';
  $('account-name').hidden = !account?.name;
  function openAccount() {
    renderAuth();
    if (!authView.open) authView.showModal();
    $('auth-title').focus();
  }
  opener.addEventListener('click', openAccount);
  document.addEventListener('elan:academics-login', () => {
    if (account) return;
    returnToAcademics = true;
    openAccount();
  });
  closer.addEventListener('click', () => { if (!busy) authView.close(); });
  authView.addEventListener('cancel', event => { if (busy) event.preventDefault(); });
  authView.addEventListener('close', () => {
    returnToAcademics = false;
    pendingRegistration = null;
    showView('login', {email: ''});
    opener.focus();
  });

  $('sign-out').addEventListener('click', () => {
    sessionStorage.removeItem(sessionKey);
    sessionStorage.removeItem(openProfileKey);
    if (location.hash === '#academics') history.replaceState(null, '', '#home');
    location.reload();
  });

  window.addEventListener('storage', event => {
    if (account && (event.key === accountsKey || event.key === null) && !signedInAccount()) location.reload();
  });

  function updateFeedback() {
    for (const [id, code] of [['auth-error', error], ['auth-status', status]]) {
      const message = $(id);
      message.textContent = code ? t(code) : '';
      message.hidden = !code;
    }
  }

  function updatePasswordToggle() {
    $('login-password').type = passwordVisible ? 'text' : 'password';
    const label = t(passwordVisible ? 251 : 250);
    passwordToggle.setAttribute('aria-label', label);
    passwordToggle.title = label;
    passwordToggle.querySelector('.auth-eye-slash')?.toggleAttribute('hidden', !passwordVisible);
  }

  function renderRegisterSelect(select, prompt, options) {
    const value = select.value;
    select.replaceChildren(new Option(t(prompt), ''), ...options);
    select.value = value;
  }

  function renderAuth() {
    opener.setAttribute('aria-label', t(264));
    opener.title = t(264);
    closer.setAttribute('aria-label', t(266));
    const showingProfile = Boolean(account) && view === 'login';
    $('auth-profile').hidden = !showingProfile;
    for (const name of Object.keys(views)) $('auth-' + name).hidden = showingProfile || name !== view;
    $('auth-intro').hidden = showingProfile;
    authView.dataset.view = showingProfile ? 'profile' : view;
    if (showingProfile) {
      const title = $('auth-title');
      title.dataset.t = '278';
      title.textContent = t(278);
      renderStudentProfile();
      updateFeedback();
      return;
    }
    for (const [id, key] of [['auth-title', 'title'], ['auth-intro', 'intro']]) {
      const element = $(id);
      element.dataset.t = views[view][key];
      if (id === 'auth-intro' && view === 'login' && returnToAcademics) element.dataset.t = '273';
      element.textContent = t(element.dataset.t);
    }
    const back = $('reset-back-label');
    back.dataset.t = account ? '279' : '240';
    back.textContent = t(back.dataset.t);
    const next = $('recovery-next-label');
    next.dataset.t = account || pendingRegistration ? '279' : '245';
    next.textContent = t(next.dataset.t);
    if (view === 'register') {
      renderRegisterSelect($('register-faculty'), 262,
        gradebookFacultyCatalog.map(faculty => new Option(faculty.names[lang], faculty.id)));
      renderRegisterSelect($('register-year'), 263,
        gradebookAcademicYears.map(year => new Option(t(97 + year), String(year))));
    }
    updatePasswordToggle();
    updateLoginIdentifierState();
    for (const input of passwordInputs) updatePasswordGuide(input);
    updateFeedback();
  }

  function showView(next, {email, code = '', message = 0} = {}) {
    const previous = $('auth-' + view);
    const username = email ?? previous.elements?.namedItem('username')?.value ?? $('login-email').value;
    if (view === 'recovery') $('recovery-code').value = '';
    previous.reset?.();
    for (const field of previous.querySelectorAll('[data-invalid]')) markInvalidField(field, false);
    passwordVisible = false;
    view = next;
    error = 0;
    status = message;
    if (next === 'recovery') {
      $('recovery-code').value = code;
      $('login-email').value = username;
    } else {
      const emailInput = $(next + '-email');
      emailInput.value = next === 'reset' && account ? account.email : next === 'login' || username.includes('@') ? username : '';
      if (next === 'reset') emailInput.readOnly = Boolean(account);
    }
    renderAuth();
    $('auth-title').focus();
  }

  document.querySelectorAll('[data-auth-view]').forEach(button => {
    button.addEventListener('click', () => {
      if (busy) return;
      if (view === 'recovery' && pendingRegistration && button.dataset.authView === 'login') {
        sessionStorage.setItem(sessionKey, JSON.stringify(pendingRegistration));
        sessionStorage.setItem(openProfileKey, '1');
        if (returnToAcademics) history.replaceState(null, '', '#academics');
        location.reload();
        return;
      }
      showView(button.dataset.authView);
    });
  });

  passwordToggle.addEventListener('click', () => {
    passwordVisible = !passwordVisible;
    updatePasswordToggle();
  });

  $('copy-recovery').addEventListener('click', async () => {
    const input = $('recovery-code');
    try {
      await navigator.clipboard.writeText(input.value);
      if (view !== 'recovery') return;
      status = 252;
    } catch {
      if (view !== 'recovery') return;
      input.focus();
      input.select();
      status = 253;
    }
    updateFeedback();
  });

  const hex = bytes => Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');

  const randomId = () => hex(crypto.getRandomValues(new Uint8Array(16)));

  async function hashSecret(secret, salt) {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', encoder.encode(secret), 'PBKDF2', false, ['deriveBits']);
    const digest = await crypto.subtle.deriveBits({
      name: 'PBKDF2', hash: 'SHA-256', salt: encoder.encode(salt), iterations: 600000,
    }, key, 256);
    return hex(new Uint8Array(digest));
  }

  async function storeSecret(secret) {
    const salt = randomId();
    return {salt, digest: await hashSecret(secret, salt)};
  }

  async function makeCredentials(password) {
    const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    const code = Array.from(crypto.getRandomValues(new Uint8Array(16)), byte => alphabet[byte & 31]).join('');
    const [passwordHash, recoveryHash] = await Promise.all([storeSecret(password), storeSecret(code)]);
    return {
      code: code.match(/.{4}/g).join('-'),
      credentials: {password: passwordHash, recovery: recoveryHash, version: randomId()},
    };
  }

  // Serialize account updates across tabs where Web Locks are available.
  function updateAccounts(action) {
    return navigator.locks ? navigator.locks.request(accountsKey, action) : action();
  }

  function saveAccounts(database) {
    localStorage.setItem(accountsKey, JSON.stringify(database));
  }

  function showError(code, field = $('auth-error')) {
    const isFieldError = [247, 256, 257, 258, 272, 277].includes(code);
    error = (view === 'login' || view === 'register') && isFieldError ? 256 : code;
    updateFeedback();
    field.focus();
  }

  function markInvalidField(field, invalid) {
    field.toggleAttribute('data-invalid', invalid);
    if (field === loginIdentifier) updateLoginIdentifierState();
    else if (invalid) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  function fieldIssue(field, form) {
    if (field.required && !field.value.trim()) return 256;
    if (field.validity.typeMismatch) return 257;
    if (passwordInputs.includes(field) && !Object.values(passwordRequirements(field.value)).every(Boolean)) return 272;
    if (field.name === 'displayName' && field.value.includes('@')) return 277;
    if (field.name === 'confirm' && field.value !== form.elements.namedItem('password').value) return 247;
    return field.validity.valid ? 0 : 258;
  }

  function validateForm(form) {
    let firstIssue = null;
    for (const field of form.querySelectorAll('input, select')) {
      const code = fieldIssue(field, form);
      markInvalidField(field, Boolean(code));
      if (code && !firstIssue) firstIssue = {field, code};
    }
    if (!firstIssue) return true;
    showError(firstIssue.code, firstIssue.field);
    return false;
  }

  function accountNameKey(name) {
    return (name || '').normalize('NFC').trim().replace(/\s+/g, ' ').toLowerCase();
  }

  function lookupLogin(accounts, identifier) {
    const key = accountNameKey(identifier);
    if (!key) return [];
    if (key.includes('@')) return accounts.filter(item => item.email === key);
    return accounts.filter(item => accountNameKey(item.name) === key);
  }

  async function authenticate(form) {
    const fields = new FormData(form);
    const identifier = String(fields.get('username') || '').trim();
    const email = identifier.toLowerCase();
    const name = String(fields.get('displayName') || '').trim();
    const password = String(fields.get('password') || '');
    if (!identifier || !password.trim() || (view === 'register' && !name)) return showError(256);
    if (view === 'register' && (name.length > 80 || name.includes('@'))) return showError(277, $('register-name'));
    if (!globalThis.crypto?.subtle) return showError(259);
    if (view !== 'login' && !Object.values(passwordRequirements(password)).every(Boolean)) {
      const input = form.elements.namedItem('password');
      updatePasswordGuide(input);
      return showError(272, input);
    }
    if (view !== 'login' && fields.get('confirm') !== password) return showError(247);

    const {accounts} = readAccounts();
    if (view === 'login') {
      const matches = lookupLogin(accounts, identifier);
      if (matches.length > 1) return showError(276, $('login-email'));
      const [stored] = matches;
      if (!stored) return showError(260);
      if (await hashSecret(password, stored.password.salt) !== stored.password.digest) return showError(248);
      await updateAccounts(() => {
        if (!readAccounts().accounts.some(item => item.id === stored.id && item.version === stored.version)) {
          return showError(248);
        }
        sessionStorage.setItem(sessionKey, JSON.stringify({id: stored.id, version: stored.version}));
        if (returnToAcademics) history.replaceState(null, '', '#academics');
        location.reload();
      });
      return;
    }

    const stored = accounts.find(item => item.email === email);
    const registering = view === 'register';
    if (registering && stored) return showError(254);

    const facultyId = fields.get('faculty');
    const year = Number(fields.get('year'));
    if (registering) {
      if (!gradebookFacultyCatalog.some(faculty => faculty.id === facultyId)) return showError(256, $('register-faculty'));
      if (!gradebookAcademicYears.includes(year)) return showError(256, $('register-year'));
    } else {
      const code = fields.get('recovery').replace(/[\s-]/g, '').toUpperCase();
      if (!stored || (account && stored.id !== account.id) ||
          await hashSecret(code, stored.recovery.salt) !== stored.recovery.digest) return showError(255);
    }
    const {code, credentials} = await makeCredentials(password);
    await updateAccounts(() => {
      const database = readAccounts();
      const matching = database.accounts.find(item => item.email === email);
      if (registering) {
        if (matching) return showError(254);
        const id = randomId();
        database.accounts.push({id, name, email, academicProfile: {facultyId, year}, ...credentials});
        if (!database.legacyOwner) database.legacyOwner = id;
        pendingRegistration = {id, version: credentials.version};
      } else {
        if (!matching || matching.version !== stored.version) return showError(255);
        Object.assign(matching, credentials);
      }
      saveAccounts(database);
      if (account && matching?.id === account.id) {
        sessionStorage.setItem(sessionKey, JSON.stringify({id: account.id, version: credentials.version}));
      }
      showView('recovery', {email, code});
    });
  }

  for (const name of ['login', 'register', 'reset']) {
    const form = $('auth-' + name);
    const refreshInvalidFields = () => {
      const marked = [...form.querySelectorAll('[data-invalid]')];
      if (!marked.length) return;
      for (const field of marked) markInvalidField(field, Boolean(fieldIssue(field, form)));
      if (!form.querySelector('[data-invalid]') && [247, 256, 257, 258, 272, 277].includes(error)) {
        error = 0;
        updateFeedback();
      }
    };
    form.addEventListener('input', refreshInvalidFields);
    form.addEventListener('change', refreshInvalidFields);
    form.addEventListener('submit', async event => {
      event.preventDefault();
      if (busy || !validateForm(form)) return;
      busy = true;
      const submit = form.querySelector('[type="submit"]');
      const label = submit.querySelector('[data-t]');
      const labelKey = label.dataset.t;
      submit.disabled = true;
      form.setAttribute('aria-busy', 'true');
      label.dataset.t = '261';
      label.textContent = t(261);
      error = 0;
      status = 0;
      updateFeedback();
      try {
        await authenticate(form);
      } catch {
        showError(249);
      } finally {
        label.dataset.t = labelKey;
        label.textContent = t(labelKey);
        form.removeAttribute('aria-busy');
        submit.disabled = false;
        busy = false;
      }
    });
  }

  $('auth-error').tabIndex = -1;

  function studentProfileGrades(facultyId, year) {
    if (facultyId === 'informatics' && year === 1) {
      const grades = curriculum.flatMap(semester => semester.blocks.flatMap(block => block.courses))
        .filter(course => Number.isFinite(savedYearGrades[course.row]))
        .map(course => ({name: course.names[lang], credits: course.credits, grade: savedYearGrades[course.row]}));
      if (grades.length) return grades;
    }
    const blocks = gradebookYears(facultyId)[String(year)] || [];
    const completed = new Map();
    for (const subject of gradebookSubjects(blocks)) {
      const result = gradebookCore.summarizeWeightedSubject(subject);
      if (!result.complete) continue;
      const course = lookupAcademicCourse(subject.catalogId);
      const key = subject.catalogId || subject.id || subject.name;
      if (!completed.has(key)) {
        completed.set(key, {name: course?.names[lang] || subject.name, grade: result.finalGrade, credits: result.credits});
      }
    }
    return [...completed.values()];
  }

  function renderStudentProfile() {
    const {facultyId, year} = account.academicProfile || {};
    const faculty = gradebookFacultyCatalog.find(item => item.id === facultyId);
    const validYear = gradebookAcademicYears.includes(year);
    $('account-faculty').textContent = faculty?.names[lang] || '—';
    $('account-year').textContent = validYear ? t(97 + year) : '—';
    const grades = faculty && validYear ? studentProfileGrades(facultyId, year) : [];
    const credits = grades.reduce((sum, item) => sum + item.credits, 0);
    const points = grades.reduce((sum, item) => sum + item.grade * item.credits, 0);
    $('account-average').textContent = credits ? `${t(222)} · ${fmt(points / credits)} / 20` : '—';
    $('account-empty').hidden = grades.length > 0;
    $('account-grades').replaceChildren(...grades.map(item => {
      const row = node('li', '');
      row.append(node('span', item.name), node('strong', `${fmt(item.grade)} / 20`));
      return row;
    }));
  }

  document.addEventListener('elan:render', () => {
    renderAuth();
    if (!account) return;
    try {
      if (sessionStorage.getItem(openProfileKey) === '1') {
        sessionStorage.removeItem(openProfileKey);
        openAccount();
      }
    } catch { /* Account opening is still available from its button. */ }
  });
})();
