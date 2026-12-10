(async () => {
  const scripts = ['student-account.js', 'academic-library.js', 'gradebook.js', 'exam-planner.js', 'site.js'];
  const notice = document.getElementById('cloud-notice');
  const messages = [
    ['Connecting…', 'Cloud unavailable. The guest calculator is available. Reload to retry.', 'Élan could not load. Reload to retry.'],
    ['Միանում է…', 'Ամպային կապ չկա։ Հասանելի է հյուրի հաշվիչը։ Կրկին միանալու համար թարմացրու էջը։', 'Élan-ը չբացվեց։ Թարմացրու էջը և կրկին փորձիր։'],
    ['Подключение…', 'Облачный сервис недоступен. Доступен гостевой калькулятор. Обновите страницу.', 'Не удалось загрузить Élan. Обновите страницу.'],
    ['Connexion…', 'Service cloud indisponible. La calculatrice reste accessible en mode invité. Actualisez la page.', 'Élan n’a pas pu se charger. Actualisez la page.'],
  ];
  let locale = 1;
  try { locale = Number(localStorage.getItem('ufar-lang') ?? 1); } catch { /* Use Armenian. */ }
  function showNotice(index) {
    notice.textContent = (messages[locale] ?? messages[1])[index];
    notice.hidden = false;
  }

  // The browser can offer installation before the cloud account is ready.
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    window.elanInstallPrompt = event;
  });

  function load(path, timeout = 10000) {
    return new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'assets/scripts/' + path;
      const timer = setTimeout(() => {
        script.remove();
        reject(new Error(`Loading ${path} timed out`));
      }, timeout);
      script.onload = () => { clearTimeout(timer); resolve(); };
      script.onerror = () => { clearTimeout(timer); reject(new Error(`Could not load ${path}`)); };
      document.head.append(script);
    });
  }

  async function connect() {
    try {
      await load('cloud-client.bundle.js', 5000);
      await window.ElanCloud.initialize();
      notice.hidden = true;
    } catch {
      showNotice(1);
    }
  }

  showNotice(0);
  try {
    await Promise.all([load('catalogs.js'), connect()]);
    for (const script of scripts) await load(script);
  } catch {
    showNotice(2);
  }
})();
