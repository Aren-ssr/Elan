/* Half-point grade controls */
function stepGrade(value, direction, minimum = 0, maximum = 20) {
  minimum = Math.ceil(minimum * 2) / 2;
  maximum = Math.floor(maximum * 2) / 2;
  const current = Number.isFinite(value) ? value : minimum;
  const position = current * 2;
  const next = direction > 0 ? Math.floor(position) + 1 : Math.ceil(position) - 1;
  return Math.min(maximum, Math.max(minimum, next / 2));
}

function isHalfGrade(value, minimum = 0, maximum = 20) {
  return Number.isFinite(value) && value >= minimum && value <= maximum && Number.isInteger(value * 2);
}

const stepperButtons = [];
const gradeMessages = new Map();
function resetGradeValidation(input) {
  const message = gradeMessages.get(input);
  if (!message) return;
  input.setCustomValidity('');
  input.removeAttribute('aria-invalid');
  message.hidden = true;
  message.textContent = '';
}

function validateGradeEntry(input) {
  const message = gradeMessages.get(input);
  const value = input.valueAsNumber;
  const minimum = Number(input.min);
  const maximum = Number(input.max);
  if ((input.value === '' && !input.validity.badInput) || isHalfGrade(value, minimum, maximum)) {
    resetGradeValidation(input);
    return;
  }
  const suggestion = Number.isFinite(value) && value >= minimum && value <= maximum
    ? Math.max(Math.ceil(minimum), Math.min(Math.floor(maximum), Math.round(value))) : null;
  const prompt = maximum === 20 ? t(87) : t(92);
  message.textContent = prompt + (suggestion === null ? '' : ` ${t(88)} ${suggestion}.`);
  input.setCustomValidity(message.textContent);
  input.setAttribute('aria-invalid', 'true');
  message.hidden = false;
}

function installGradeStepper(input) {
  const label = input.closest('label');
  if (!label || gradeMessages.has(input)) return;
  const adjust = direction => {
    if (input.disabled) return;
    input.value = String(stepGrade(input.valueAsNumber, direction, Number(input.min), Number(input.max)));
    input.dispatchEvent(new Event('input', {bubbles: true}));
  };
  const field = node('div', '', 'grade-step-field');
  const buttons = node('div', '', 'grade-step-buttons');
  const message = node('small', '', 'grade-entry-error');
  message.id = 'grade-error-' + gradeMessages.size;
  message.hidden = true;
  message.setAttribute('aria-live', 'polite');
  gradeMessages.set(input, message);
  input.setAttribute('aria-describedby', message.id);
  const increase = button('+', () => adjust(1));
  const decrease = button('−', () => adjust(-1));
  stepperButtons.push({input, increase, decrease});
  if (label.classList.contains('year-course')) field.classList.add('year-step-field');
  label.before(field);
  buttons.append(increase, decrease);
  field.append(label, buttons, message);
  input.addEventListener('input', () => validateGradeEntry(input), true);
  input.form?.addEventListener('reset', () => resetGradeValidation(input));
  input.addEventListener('keydown', event => {
    if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
    event.preventDefault();
    adjust(event.key === 'ArrowUp' ? 1 : -1);
  });
}

document.querySelectorAll('input[type="number"]').forEach(installGradeStepper);

function translateGradeSteppers() {
  for (let index = stepperButtons.length - 1; index >= 0; index--) {
    const {input, increase, decrease} = stepperButtons[index];
    if (!input.isConnected) {
      gradeMessages.delete(input);
      stepperButtons.splice(index, 1);
      continue;
    }
    increase.setAttribute('aria-label', t(85));
    decrease.setAttribute('aria-label', t(86));
  }
  for (const [input, message] of gradeMessages) {
    if (!message.hidden) validateGradeEntry(input);
  }
}
;

/* Page navigation */
(() => {
  const pages = [...document.querySelectorAll('[data-app-page]')];
  const links = [...document.querySelectorAll('[data-page-link]')];
  const titles = {
    home: 'home-title',
    gradebook: 'gradebook-page-title',
    planner: 'planner-page-title',
    academics: 'academics-title',
  };

  function activate(page, {focus = false, updateHistory = false} = {}) {

    if (page === 'academics' && document.body.dataset.signedIn === 'false') {
      if (location.hash === '#academics') {
        const previous = document.body.dataset.currentPage || 'home';
        try { history.replaceState(null, '', '#' + previous); } catch { /* The current page still remains visible. */ }
      }
      document.dispatchEvent(new Event('elan:academics-login'));
      if (document.body.dataset.currentPage) return;
      page = 'home';
    }
    const target = pages.find(item => item.dataset.appPage === page) || pages[0];
    if (!target) return;
    pages.forEach(item => { item.hidden = item !== target; });
    links.forEach(link => {
      const active = link.dataset.pageLink === target.dataset.appPage;
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    document.body.dataset.currentPage = target.dataset.appPage;
    const heading = document.getElementById(titles[target.dataset.appPage]);
    if (heading) {
      document.title = target.dataset.appPage === 'home'
        ? 'Élan 20' : `${heading.textContent.trim()} | Élan 20`;
    }
    if (updateHistory && location.hash !== `#${target.dataset.appPage}`) {
      try { history.pushState({page: target.dataset.appPage}, '', `#${target.dataset.appPage}`); }
      catch { location.hash = target.dataset.appPage; }
    }
    if (focus && heading) heading.focus({preventScroll: true});
    window.scrollTo(0, 0);
  }

  function pageFromHash() {
    const value = location.hash.replace(/^#/, '');
    if (value === 'tools') {
      try { history.replaceState({page: 'home'}, '', '#home'); }
      catch { /* The Home view still opens if the URL cannot be updated. */ }
    }
    return pages.some(page => page.dataset.appPage === value) ? value : 'home';
  }

  document.addEventListener('click', event => {
    const link = event.target.closest?.('[data-page-link]');
    if (!link) return;
    event.preventDefault();
    activate(link.dataset.pageLink, {focus: true, updateHistory: true});
  });

  window.addEventListener('popstate', () => activate(pageFromHash()));
  window.addEventListener('hashchange', () => activate(pageFromHash()));
  activate(pageFromHash());
})();
;

/* Page startup and language switches */
function render() {
  document.documentElement.lang = locales[lang];
  for (const element of document.querySelectorAll('[data-t]')) {
    element.textContent = t(element.dataset.t);
  }
  renderAcademics();
  translateYearOne();
  translateMultiYearGpa();
  translateGradeSteppers();
  renderPlanSelects();
  renderPlan();
  updateTheme();

  const code = ['ENG', 'ARM', 'RUS', 'FRA'][lang];
  $('language-code').textContent = code;
  $('language-toggle').setAttribute('aria-label', t(32) + ' · ' + code);
  $('quick-nav').setAttribute('aria-label', t(95));
  $('brand-home').setAttribute('aria-label', `Élan · ${t(96)}`);
  $('language-flag').className = 'flag flag-' + locales[lang];
  locales.forEach((_, index) => $('lang-' + index).setAttribute('aria-pressed', String(index === lang)));
  document.dispatchEvent(new Event('elan:render'));

  const titleIds = {home: 'home-title', gradebook: 'gradebook-page-title', planner: 'planner-page-title', academics: 'academics-title'};
  const currentTitle = document.getElementById(titleIds[document.body.dataset.currentPage]);
  document.title = document.body.dataset.currentPage === 'home'
    ? 'Élan 20' : `${currentTitle?.textContent.trim() || t(60)} | Élan 20`;
}

locales.forEach((_, index) => {
  $('lang-' + index).onclick = () => {
    lang = index;
    set('ufar-lang', lang);
    $('language').open = false;
    render();
    $('language-toggle').focus();
  };
});

$('language').onkeydown = event => {
  if (event.key === 'Escape' && $('language').open) {
    $('language').open = false;
    $('language-toggle').focus();
  }
};

document.addEventListener('click', event => {
  const language = $('language');
  if (language.open && !language.contains(event.target)) language.open = false;
});

document.documentElement.dataset.theme = pref('ufar-theme', 'light');
$('theme').onclick = () => {
  const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  set('ufar-theme', theme);
  updateTheme();
};

render();
;

/* Installation and offline setup */
if (location.protocol === 'https:' && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./service-worker.js').catch(error => console.warn('Offline setup unavailable:', error));
}
if (typeof window !== 'undefined') {
  const button = document.getElementById('get-app');
  const help = document.getElementById('install-help');
  const ios = /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let pending;
  button.hidden = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function showInstallHelp(open) {
    help.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    pending = event;
  });
  window.addEventListener('appinstalled', () => {
    button.hidden = true;
    showInstallHelp(false);
    pending = null;
  });
  button.onclick = async () => {
    if (!help.hidden) {
      showInstallHelp(false);
      return;
    }
    if (pending) {
      const event = pending;
      pending = null;
      try {
        await event.prompt();
        return;
      } catch { /* Continue with the platform fallback. */ }
    }
    help.innerHTML = ios ? "<span data-install-lang=\"hy\">Safari-ում ընտրիր «Կիսվել» → «Ավելացնել գլխավոր էկրանին» → «Ավելացնել»։</span><span data-install-lang=\"en\">In Safari, tap Share → Add to Home Screen → Add.</span><span data-install-lang=\"ru\">В Safari нажмите «Поделиться» → «На экран Домой» → «Добавить».</span><span data-install-lang=\"fr\">Dans Safari, touchez Partager → Sur l’écran d’accueil → Ajouter.</span>" : "<span data-install-lang=\"hy\">Հեռախոսով բացիր Chrome-ի ընտրացանկը և ընտրիր «Տեղադրել հավելվածը»։</span><span data-install-lang=\"en\">On your phone, open the Chrome menu and choose Install app.</span><span data-install-lang=\"ru\">Откройте меню Chrome на телефоне и выберите «Установить приложение».</span><span data-install-lang=\"fr\">Sur votre téléphone, ouvrez le menu Chrome et choisissez Installer l’application.</span>";
    showInstallHelp(true);
  };
}
