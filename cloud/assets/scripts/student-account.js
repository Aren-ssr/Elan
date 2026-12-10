/* Shared browser utilities */
const locales = ['en', 'hy', 'ru', 'fr'];
const $ = id => document.getElementById(id);

let studentStorageId = '';

function studentStorageKey(key) {
  if (key === 'ufar-lang' || key === 'ufar-theme') return key;
  return 'elan-guest-v2:' + key;
}

function pref(key, fallback) {
  const cloud=window.ElanCloud;
  if(cloud?.ready && cloud.account?.academicProfile && cloud.keys.has(key)) return cloud.get(key,fallback);
  try { return localStorage.getItem(studentStorageKey(key)) || fallback; }
  catch { return fallback; }
}

function set(key, value) {
  const cloud=window.ElanCloud;
  if(cloud?.ready && cloud.account?.academicProfile && cloud.keys.has(key)) {cloud.set(key,value);return;}
  try { localStorage.setItem(studentStorageKey(key),value); }
  catch { /* Guest calculator remains usable. */ }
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

/* Cloud accounts: credentials are handled by the official Neon Auth SDK. */
(() => {
  const cloud=window.ElanCloud;
  const account=cloud?.ready ? cloud.account : null;
  const hasProfile=Boolean(account?.academicProfile);
  globalThis.studentAcademicProfile=account?.academicProfile;
  const opener=$('account-open'), dialog=$('auth-view'), notice=$('cloud-notice');
  const views=['login','register','reset','recovery','profile','setup'];
  const tr=(en,hy,ru,fr)=>[en,hy,ru,fr][lang]||en;
  let view=hasProfile?'profile':account?'setup':'login', busy=false, returning=false;
  let verifyEmail='', pendingProfile=null, feedback='', failure=false;
  const authReady=Boolean(cloud?.ready);
  opener.dataset.signedIn=String(hasProfile);
  document.body.dataset.signedIn=String(hasProfile);
  $('account-email').textContent=account?.email||'';
  $('account-name').textContent=account?.name||'';
  $('account-name').hidden=!account?.name;
  const hint=dialog.querySelector('.auth-hint');hint.removeAttribute('data-t');
  const loginLabel=dialog.querySelector('label[for="login-email"]');
  loginLabel.removeAttribute('data-t');$('login-email').type='email';
  $('login-email').autocomplete='email';
  const loginPassword=$('login-password'), toggle=dialog.querySelector('[data-password-toggle]');
  const recovery=$('recovery-code');recovery.readOnly=false;recovery.maxLength=12;recovery.autocomplete='one-time-code';recovery.inputMode='numeric';
  $('copy-recovery').hidden=true;
  const verifyButton=$('auth-recovery').querySelector('[data-auth-view]');
  verifyButton.removeAttribute('data-auth-view');
  $('recovery-next-label').removeAttribute('data-t');
  const resend=button('',()=>run(async()=>{cloud.unwrap(await cloud.auth.emailOtp.sendVerificationOtp({email:verifyEmail,type:'email-verification'}));message(sent());}));
  $('auth-recovery').append(resend);
  const resetSend=button('',()=>run(async()=>{
    const email=$('reset-email').value.trim();
    if(!$('reset-email').checkValidity())throw Error('email');
    cloud.unwrap(await cloud.auth.emailOtp.requestPasswordReset({email}));
    message(sent());
  }));
  $('reset-email').after(resetSend);
  $('reset-code').placeholder='123456';$('reset-code').autocomplete='one-time-code';$('reset-code').inputMode='numeric';
  const setup=document.createElement('form');setup.id='auth-setup';setup.className='auth-form';
  setup.hidden=true;
  const makeField=(id,tag)=>{const label=node('label','');label.htmlFor=id;const input=document.createElement(tag);input.id=id;input.required=true;setup.append(label,input);return {label,input};};
  const setupName=makeField('setup-name','input');setupName.input.maxLength=80;setupName.input.value=account?.name||'';
  const setupFaculty=makeField('setup-faculty','select'), setupYear=makeField('setup-year','select');
  const setupSubmit=node('button','','auth-primary');setupSubmit.type='submit';setup.append(setupSubmit);
  const setupExit=button('',()=>signOut());setup.append(setupExit);
  $('auth-profile').after(setup);
  const sent=()=>tr('If eligible, a code was sent. Check your email.','Եթե հասցեն վավեր է, կոդն ուղարկվել է։ Ստուգիր էլ․ փոստը։','Если адрес действителен, код отправлен. Проверьте почту.','Si éligible, un code a été envoyé. Vérifiez vos e-mails.');
  const general=()=>tr('Request failed. Check your details, connection and browser cookie settings.','Հարցումը չհաջողվեց։ Ստուգիր տվյալները, ինտերնետը և բրաուզերի cookie-ների կարգավորումները։','Ошибка запроса. Проверьте данные, сеть и настройки cookie.','Échec de la requête. Vérifiez les données, la connexion et les cookies.');
  const pending=()=>tr('Please wait…','Սպասիր…','Подождите…','Patientez…');
  const unavailable=()=>tr('Cloud service is unavailable. Reload to try again.','Ամպային ծառայությունն անհասանելի է։ Թարմացրու էջը և նորից փորձիր։','Облачный сервис недоступен. Обновите страницу и попробуйте снова.','Le service cloud est indisponible. Actualisez la page et réessayez.');
  function authError(error){
    switch(error?.code || error?.message){
      case 'INVALID_EMAIL_OR_PASSWORD':
      case 'INVALID_PASSWORD':
      case 'USER_NOT_FOUND':
      case 'ACCOUNT_NOT_FOUND':
        return tr('Check your email and password, or reset your password.','Ստուգիր էլ․ հասցեն ու գաղտնաբառը կամ վերականգնիր գաղտնաբառդ։','Проверьте почту и пароль или сбросьте пароль.','Vérifiez l’adresse e-mail et le mot de passe ou réinitialisez le mot de passe.');
      case 'USER_ALREADY_EXISTS':
      case 'USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL':
        return tr('Try signing in or use a different email address.','Փորձիր մուտք գործել կամ օգտագործիր այլ էլ․ հասցե։','Попробуйте войти или используйте другой адрес.','Essayez de vous connecter ou utilisez une autre adresse e-mail.');
      case 'password-requirements':
      case 'PASSWORD_TOO_SHORT':
      case 'PASSWORD_TOO_LONG':
        return tr('Use 8–128 characters with a capital letter and a number.','Օգտագործիր 8–128 նիշ՝ առնվազն մեկ մեծատառով ու մեկ թվով։','Используйте 8–128 символов, заглавную букву и цифру.','Utilisez 8 à 128 caractères, une majuscule et un chiffre.');
      case 'password-mismatch':
        return tr('The passwords differ. Enter the same password twice.','Գաղտնաբառերը տարբեր են։ Մուտքագրիր նույն գաղտնաբառը երկու անգամ։','Пароли различаются. Введите один и тот же пароль дважды.','Les mots de passe diffèrent. Saisissez le même mot de passe deux fois.');
      case 'INVALID_EMAIL':
      case 'email':
        return tr('Enter a valid email address.','Մուտքագրիր վավեր էլ․ հասցե։','Введите действующий адрес электронной почты.','Saisissez une adresse e-mail valide.');
      case 'profile':
        return tr('Enter your name, faculty and year.','Լրացրու անունդ, ֆակուլտետդ և կուրսդ։','Укажите имя, факультет и курс.','Indiquez votre nom, votre faculté et votre année.');
      case 'missing-code':
        return tr('Enter the code from your email.','Մուտքագրիր էլ․ փոստով ստացած կոդը։','Введите код из письма.','Saisissez le code reçu par e-mail.');
      case 'unsaved':
        return tr('Changes are still waiting to save. Export your grades before leaving.','Փոփոխությունները դեռ չեն պահպանվել։ Էջը փակելուց առաջ արտահանիր գնահատականները։','Изменения ещё не сохранены. Экспортируйте оценки перед выходом.','Les modifications sont en attente. Exportez vos notes avant de quitter.');
      case 'INVALID_OTP':
      case 'OTP_EXPIRED':
      case 'OTP_NOT_FOUND':
      case 'TOO_MANY_ATTEMPTS':
        return tr('Check the code or request a new one.','Ստուգիր կոդը կամ պահանջիր նորը։','Проверьте код или запросите новый.','Vérifiez le code ou demandez-en un nouveau.');
      default:
        return general();
    }
  }
  function message(text='',err=false){feedback=text;failure=err;paintFeedback();}
  function paintFeedback(){for(const [id,show] of [['auth-error',failure],['auth-status',!failure]]){const e=$(id);e.hidden=!feedback||!show;e.textContent=show?feedback:'';}}
  function selectOptions(select,options){const previous=select.value;select.replaceChildren(new Option('—',''),...options);select.value=previous;}
  function passwordGuide(input){
    const list=$(input.id+'-help');if(!list)return;
    list.hidden=!input.value;const checks={upper:/\p{Lu}/u.test(input.value),length:Array.from(input.value).length>=8,digit:/\p{Nd}/u.test(input.value)};
    for(const item of list.querySelectorAll('[data-password-rule]')){const ok=checks[item.dataset.passwordRule];item.dataset.met=String(ok);item.querySelector('.password-rule-mark').textContent=ok?'✓':'○';item.querySelector('.password-rule-state').textContent=' '+t(ok?270:271);}
  }
  function renderAuth(){
    dialog.dataset.view=view;
    for(const v of views)$('auth-'+v).hidden=v!==view;
    const title=$('auth-title');title.removeAttribute('data-t');
    title.textContent=view==='setup'?tr('Complete your profile','Լրացրու պրոֆիլը','Заполните профиль','Complétez votre profil'):view==='recovery'?tr('Verify email','Հաստատիր էլ․ հասցեն','Подтвердите почту','Vérifiez votre e-mail'):t({login:224,register:230,reset:235,profile:278}[view]);
    const intro=$('auth-intro');intro.removeAttribute('data-t');intro.hidden=view==='profile';
    intro.textContent=view==='recovery'?tr('Enter the code from your email or request one below.','Մուտքագրիր էլ․ փոստով ստացած կոդը կամ պահանջիր նոր կոդ։','Введите код из письма или запросите его ниже.','Saisissez le code reçu par e-mail ou demandez-en un ci-dessous.'):view==='setup'?tr('Choose your academic program and year.','Ընտրիր կրթական ծրագիրն ու կուրսը։','Выберите программу и курс.','Choisissez le programme et l’année.'):view==='reset'?tr('Request a code, then enter a new password.','Ստացիր կոդ և մուտքագրիր նոր գաղտնաբառ։','Запросите код и введите новый пароль.','Demandez un code puis saisissez un nouveau mot de passe.'):view==='login'&&returning?t(273):t(view==='register'?231:225);
    loginLabel.textContent=t(226);
    hint.textContent=tr('Independent Elan account. Use a unique password, never your Moodle password.','Élan-ի անկախ հաշիվ։ Օգտագործիր առանձին գաղտնաբառ, ոչ Moodle-ի գաղտնաբառը։','Отдельная учётная запись Élan. Не используйте пароль Moodle.','Compte Élan indépendant. N’utilisez pas votre mot de passe Moodle.');
    const fac=()=>gradebookFacultyCatalog.map(f=>new Option(f.names[lang],f.id));
    const years=()=>gradebookAcademicYears.map(y=>new Option(t(97+y),String(y)));
    if(view==='register'){selectOptions($('register-faculty'),fac());selectOptions($('register-year'),years());}
    if(view==='setup'){setupName.label.textContent=t(275);setupFaculty.label.textContent=t(131);setupYear.label.textContent=t(97);selectOptions(setupFaculty.input,fac());selectOptions(setupYear.input,years());setupSubmit.textContent=tr('Save profile','Պահպանել պրոֆիլը','Сохранить профиль','Enregistrer le profil');setupExit.textContent=t(241);}
    resetSend.textContent=tr('Send email code','Ուղարկել կոդը','Отправить код','Envoyer le code');
    resend.textContent=tr('Send verification code','Ուղարկել հաստատման կոդը','Отправить код подтверждения','Envoyer le code de vérification');
    $('recovery-next-label').textContent=tr('Verify email','Հաստատել','Подтвердить','Vérifier');
    updatePasswordToggle(loginPassword.type==='text');
    for(const input of [$('register-password'),$('reset-password')])passwordGuide(input);
    if(view==='profile'){importButton.textContent=tr('Import grades','Ներմուծել գնահատականները','Импорт оценок','Importer les notes');exportButton.textContent=exportLabel();renderStudentProfile();}
    paintFeedback();
  }
  function updatePasswordToggle(visible){
    loginPassword.type=visible?'text':'password';
    toggle.setAttribute('aria-pressed', String(visible));
    toggle.setAttribute('aria-label', visible?tr('Hide password','Թաքցնել գաղտնաբառը','Скрыть пароль','Masquer le mot de passe'):tr('Show password','Ցույց տալ գաղտնաբառը','Показать пароль','Afficher le mot de passe'));
    toggle.querySelector('.auth-eye-slash')?.toggleAttribute('hidden', !visible);
  }
  function clearPasswords(){
    updatePasswordToggle(false);
    for(const input of dialog.querySelectorAll('input[name="password"],input[name="confirm"]'))input.value='';
  }
  function switchView(next){if(busy)return;feedback='';failure=false;clearPasswords();view=next==='login'&&account?(hasProfile?'profile':'setup'):next;if(view==='reset'&&account)$('reset-email').value=account.email;renderAuth();$('auth-title').focus();}
  function open(){if(!dialog.open)dialog.showModal();renderAuth();$('auth-title').focus();}
  opener.addEventListener('click',open);
  $('account-close').addEventListener('click',()=>{if(!busy)dialog.close();});
  dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
  dialog.addEventListener('close',()=>{returning=false;clearPasswords();recovery.value='';view=hasProfile?'profile':account?'setup':'login';feedback='';opener.focus();});
  document.addEventListener('elan:academics-login',()=>{if(!hasProfile){returning=true;open();}});
  dialog.querySelectorAll('[data-auth-view]').forEach(b=>b.addEventListener('click',()=>switchView(b.dataset.authView)));
  toggle.addEventListener('click',()=>updatePasswordToggle(loginPassword.type==='password'));
  for(const input of [$('register-password'),$('reset-password')])input.addEventListener('input',()=>passwordGuide(input));
  async function run(action){
    if(busy)return;if(!authReady){message(unavailable(),true);return;}
    busy=true;
    const currentPanel=$('auth-'+view), progress=pending();
    currentPanel.setAttribute('aria-busy','true');
    message(progress);
    const buttons=[...dialog.querySelectorAll('button')].filter(button=>!button.disabled);
    for(const button of buttons)button.disabled=true;
    try{await action();}catch(error){message(authError(error),true);}
    finally{
      busy=false;
      currentPanel.removeAttribute('aria-busy');
      for(const button of buttons)button.disabled=false;
      if(feedback===progress)message();
    }
  }
  function reload(){if(returning)location.hash='#academics';location.reload();}
  function requireMatchingPassword(password,confirm){
    if(Array.from(password).length<8||password.length>128||!/\p{Lu}/u.test(password)||!/\p{Nd}/u.test(password))throw Error('password-requirements');
    if(password!==confirm)throw Error('password-mismatch');
  }
  async function signOut(){await run(async()=>{if(cloud.unsaved&&!(await cloud.flush()))throw Error('unsaved');cloud.unwrap(await cloud.auth.signOut());if(location.hash==='#academics')location.hash='#home';location.reload();});}
  $('sign-out').addEventListener('click',signOut);
  const transfer=node('div','','account-actions');
  const importInput=document.createElement('input');importInput.type='file';importInput.accept='.json,application/json';importInput.hidden=true;
  const importButton=button('',()=>importInput.click());
  const exportLabel=()=>tr('Export grades','Արտահանել գնահատականները','Экспорт оценок','Exporter les notes');
  const exportButton=button('',exportGrades);
  function exportGrades(){
    const file=new Blob([JSON.stringify(cloud.exportState(),null,2)],{type:'application/json'});
    const url=URL.createObjectURL(file);
    const link=document.createElement('a');
    link.href=url;link.download='elan-academic-state.json';link.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
  transfer.append(importButton,exportButton,importInput);$('auth-profile').append(transfer);
  importInput.addEventListener('change',()=>run(async()=>{
    const file=importInput.files[0];importInput.value='';if(!file||file.size>1000000)throw Error('import');
    const data=JSON.parse(await file.text());
    if(!confirm(tr('Import missing academic data into this account? Existing cloud entries will not be replaced.','Ներմուծե՞լ բացակայող տվյալները այս հաշիվ։ Ամպում առկա տվյալները չեն փոխարինվի։','Импортировать отсутствующие данные? Существующие записи не заменяются.','Importer les données manquantes ? Les données existantes seront conservées.')))return;
    const count=cloud.importLegacy(data);
    if(count&&!(await cloud.flush()))throw Error('unsaved');
    if(count)reload();else message(tr('No missing data to import.','Ներմուծման ենթակա բացակայող տվյալներ չկան։','Нет недостающих данных.','Aucune donnée manquante.'));
  }));
  function onForm(id,action){const f=$(id);f.addEventListener('submit',e=>{e.preventDefault();if(!f.reportValidity())return;run(()=>action(Object.fromEntries(new FormData(f))));});}
  function showVerification(email,profile=null){
    verifyEmail=email;
    pendingProfile=profile;
    recovery.value='';
    view='recovery';
    renderAuth();
    recovery.focus();
  }
  async function savePendingProfile(){
    if(!pendingProfile)return;
    try{await cloud.saveProfile(pendingProfile.name,pendingProfile.faculty,pendingProfile.year);}
    catch{/* The signed-in setup screen will offer another attempt. */}
    pendingProfile=null;
  }
  onForm('auth-login',async fields=>{
    const email=fields.username.trim().toLowerCase();
    const result=await cloud.auth.signIn.email({email,password:fields.password});
    clearPasswords();
    if(['EMAIL_NOT_VERIFIED','EMAIL_VERIFICATION_REQUIRED'].includes(result.error?.code)||result.data?.user?.emailVerified===false){
      showVerification(email, email===verifyEmail?pendingProfile:null);
      return;
    }
    cloud.unwrap(result);
    if(email===verifyEmail)await savePendingProfile();
    reload();
  });
  onForm('auth-register',async f=>{
    requireMatchingPassword(f.password,f.confirm);
    const profile={name:f.displayName.trim(),faculty:f.faculty,year:Number(f.year)};
    if(!profile.name||!gradebookFacultyCatalog.some(x=>x.id===profile.faculty)||!gradebookAcademicYears.includes(profile.year))throw Error('profile');
    const email=f.username.trim().toLowerCase();
    cloud.unwrap(await cloud.auth.signUp.email({email,password:f.password,name:profile.name}));
    clearPasswords();
    showVerification(email,profile);
  });
  recovery.addEventListener('keydown',event=>{
    if(event.key==='Enter'){event.preventDefault();verifyButton.click();}
  });
  verifyButton.addEventListener('click',()=>run(async()=>{
    const otp=recovery.value.trim();
    if(!otp)throw Error('missing-code');
    cloud.unwrap(await cloud.auth.emailOtp.verifyEmail({email:verifyEmail,otp}));
    recovery.value='';
    const session=await cloud.auth.getSession().catch(()=>null);
    if(session?.data?.user?.emailVerified&&session.data.user.email?.toLowerCase()===verifyEmail){
      await savePendingProfile();
      reload();
      return;
    }
    view='login';
    $('login-email').value=verifyEmail;
    renderAuth();
    message(tr('Email verified. Sign in with your password.','Էլ․ հասցեն հաստատվեց։ Մուտք գործիր գաղտնաբառով։','Почта подтверждена. Войдите с паролем.','Adresse e-mail vérifiée. Connectez-vous avec votre mot de passe.'));
    loginPassword.focus();
  }));
  onForm('auth-reset',async f=>{
    requireMatchingPassword(f.password,f.confirm);
    cloud.unwrap(await cloud.auth.emailOtp.resetPassword({email:f.username.trim().toLowerCase(),otp:f.recovery.trim(),password:f.password}));
    if(account){cloud.unwrap(await cloud.auth.signOut());reload();return;}
    view='login';$('reset-password').value='';$('reset-confirm').value='';renderAuth();message(tr('Password changed. Sign in.','Գաղտնաբառը փոխված է։ Մուտք գործիր։','Пароль изменён. Войдите.','Mot de passe modifié. Connectez-vous.'));
  });
  setup.addEventListener('submit',e=>{e.preventDefault();if(!setup.reportValidity())return;run(async()=>{await cloud.saveProfile(setupName.input.value.trim(),setupFaculty.input.value,Number(setupYear.input.value));reload();});});
  function cloudStatus(){
    if(!authReady){notice.hidden=false;notice.textContent=tr('Cloud unavailable. Guest calculator only.','Ամպային ծառայությունն անհասանելի է։ Հասանելի է հյուրի հաշվիչը։','Облачный сервис недоступен. Только гостевой режим.','Service cloud indisponible. Mode invité uniquement.');return;}
    if(!hasProfile){notice.hidden=true;return;}
    if(cloud.hasConflicts){
      notice.hidden=false;
      notice.textContent=tr('These grades changed on another device. Export your current edits, then reload to see the cloud version.','Այս գնահատականները փոխվել են մեկ այլ սարքից։ Արտահանիր քո փոփոխությունները, ապա թարմացրու էջը՝ ամպում եղած տարբերակը տեսնելու համար։','Оценки изменены на другом устройстве. Экспортируйте свои изменения и обновите страницу.','Les notes ont changé sur un autre appareil. Exportez vos modifications, puis actualisez la page pour voir la version en ligne.');
      notice.append(' ',button(exportLabel(),exportGrades));
      return;
    }
    notice.hidden=false;notice.textContent=cloud.status==='error'?tr('Not saved. Keep this tab open and retry.','Չի պահպանվել։ Մի փակիր էջը և կրկին փորձիր։','Не сохранено. Не закрывайте вкладку, повторите попытку.','Non enregistré. Gardez cet onglet ouvert et réessayez.'):cloud.status==='pending'?tr('Saving…','Պահպանվում է…','Сохранение…','Enregistrement…'):tr('Cloud saved','Պահպանված է ամպում','Сохранено в облаке','Enregistré dans le cloud');
    if(cloud.status==='error'){notice.append(' ',button(tr('Retry','Կրկնել','Повторить','Réessayer'),()=>cloud.flush()));}
  }
  document.addEventListener('elan:cloud-status',cloudStatus);
  document.addEventListener('elan:render',()=>{renderAuth();cloudStatus();if(account&&!hasProfile&&!dialog.open)open();});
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


})();
