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
  function message(text='',err=false){feedback=text;failure=err;paintFeedback();}
  function paintFeedback(){for(const [id,show] of [['auth-error',failure],['auth-status',!failure]]){const e=$(id);e.hidden=!feedback||!show;e.textContent=show?feedback:'';}}
  function selectOptions(select,options){const previous=select.value;select.replaceChildren(new Option('—',''),...options);select.value=previous;}
  function passwordGuide(input){
    const list=$(input.id+'-help');if(!list)return;
    list.hidden=!input.value;const checks={upper:/\p{Lu}/u.test(input.value),length:Array.from(input.value).length>=8,digit:/\p{Nd}/u.test(input.value)};
    for(const item of list.querySelectorAll('[data-password-rule]')){const ok=checks[item.dataset.passwordRule];item.dataset.met=String(ok);item.querySelector('.password-rule-mark').textContent=ok?'✓':'○';item.querySelector('.password-rule-state').textContent=' '+t(ok?270:271);}
  }
  function renderAuth(){
    for(const v of views)$('auth-'+v).hidden=v!==view;
    const title=$('auth-title');title.removeAttribute('data-t');
    title.textContent=view==='setup'?tr('Complete your profile','Լրացրու պրոֆիլը','Заполните профиль','Complétez votre profil'):view==='recovery'?tr('Verify email','Հաստատիր էլ․ հասցեն','Подтвердите почту','Vérifiez votre e-mail'):t({login:224,register:230,reset:235,profile:278}[view]);
    const intro=$('auth-intro');intro.removeAttribute('data-t');intro.hidden=view==='profile';
    intro.textContent=view==='recovery'?tr('Enter the code sent to your email.','Մուտքագրիր էլ․ փոստին ուղարկված կոդը։','Введите код из письма.','Saisissez le code reçu par e-mail.'):view==='setup'?tr('Choose your academic program and year.','Ընտրիր կրթական ծրագիրն ու կուրսը։','Выберите программу и курс.','Choisissez le programme et l’année.'):view==='reset'?tr('Request a code, then enter a new password.','Ստացիր կոդ և մուտքագրիր նոր գաղտնաբառ։','Запросите код и введите новый пароль.','Demandez un code puis saisissez un nouveau mot de passe.'):view==='login'&&returning?t(273):t(view==='register'?231:225);
    loginLabel.textContent=t(226);
    hint.textContent=tr('Independent Elan account. Use a unique password, never your Moodle password.','Élan-ի անկախ հաշիվ։ Օգտագործիր առանձին գաղտնաբառ, ոչ Moodle-ի գաղտնաբառը։','Отдельная учётная запись Élan. Не используйте пароль Moodle.','Compte Élan indépendant. N’utilisez pas votre mot de passe Moodle.');
    const fac=()=>gradebookFacultyCatalog.map(f=>new Option(f.names[lang],f.id));
    const years=()=>gradebookAcademicYears.map(y=>new Option(t(97+y),String(y)));
    if(view==='register'){selectOptions($('register-faculty'),fac());selectOptions($('register-year'),years());}
    if(view==='setup'){setupName.label.textContent=t(275);setupFaculty.label.textContent=t(131);setupYear.label.textContent=t(97);selectOptions(setupFaculty.input,fac());selectOptions(setupYear.input,years());setupSubmit.textContent=tr('Save profile','Պահպանել պրոֆիլը','Сохранить профиль','Enregistrer le profil');setupExit.textContent=t(241);}
    resetSend.textContent=tr('Send email code','Ուղարկել կոդը','Отправить код','Envoyer le code');
    resend.textContent=tr('Resend code','Կրկին ուղարկել','Отправить снова','Renvoyer le code');
    $('recovery-next-label').textContent=tr('Verify email','Հաստատել','Подтвердить','Vérifier');
    for(const input of [$('register-password'),$('reset-password')])passwordGuide(input);
    if(view==='profile'){importButton.textContent=tr('Import grades','Ներմուծել գնահատականները','Импорт оценок','Importer les notes');exportButton.textContent=tr('Export grades','Արտահանել գնահատականները','Экспорт оценок','Exporter les notes');renderStudentProfile();}
    paintFeedback();
  }
  function switchView(next){if(busy)return;feedback='';failure=false;for(const i of dialog.querySelectorAll('input[type=password]'))i.value='';view=next==='login'&&account?(hasProfile?'profile':'setup'):next;if(view==='reset'&&account)$('reset-email').value=account.email;renderAuth();}
  function open(){if(!dialog.open)dialog.showModal();renderAuth();$('auth-title').focus();}
  opener.addEventListener('click',open);
  $('account-close').addEventListener('click',()=>{if(!busy)dialog.close();});
  dialog.addEventListener('cancel',e=>{if(busy)e.preventDefault();});
  dialog.addEventListener('close',()=>{returning=false;for(const i of dialog.querySelectorAll('input[type=password]'))i.value='';recovery.value='';view=hasProfile?'profile':account?'setup':'login';feedback='';opener.focus();});
  document.addEventListener('elan:academics-login',()=>{if(!hasProfile){returning=true;open();}});
  dialog.querySelectorAll('[data-auth-view]').forEach(b=>b.addEventListener('click',()=>switchView(b.dataset.authView)));
  const toggle=dialog.querySelector('[data-password-toggle]');
  toggle.addEventListener('click',()=>{const input=$('login-password');input.type=input.type==='password'?'text':'password';toggle.setAttribute('aria-pressed',String(input.type==='text'));});
  for(const input of [$('register-password'),$('reset-password')])input.addEventListener('input',()=>passwordGuide(input));
  async function run(action){
    if(busy)return;if(!authReady){message(general(),true);return;}
    busy=true;message();dialog.setAttribute('aria-busy','true');
    const buttons=[...dialog.querySelectorAll('button')];for(const b of buttons)b.disabled=true;
    try{await action();}catch{message(general(),true);}
    finally{busy=false;dialog.removeAttribute('aria-busy');for(const b of buttons)b.disabled=false;}
  }
  function reload(){if(returning)location.hash='#academics';location.reload();}
  function validPassword(password){return password.length>=8&&password.length<=128&&/\p{Lu}/u.test(password)&&/\p{Nd}/u.test(password);}
  async function signOut(){await run(async()=>{if(cloud.unsaved&&!(await cloud.flush()))throw Error('unsaved');cloud.unwrap(await cloud.auth.signOut());if(location.hash==='#academics')location.hash='#home';location.reload();});}
  $('sign-out').addEventListener('click',signOut);
  const transfer=node('div','','account-actions');
  const importInput=document.createElement('input');importInput.type='file';importInput.accept='.json,application/json';importInput.hidden=true;
  const importButton=button('',()=>importInput.click());
  const exportButton=button('',()=>{const url=URL.createObjectURL(new Blob([JSON.stringify(cloud.exportState(),null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='elan-academic-state.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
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
  onForm('auth-login',async fields=>{
    const email=fields.username.trim().toLowerCase();
    const result=await cloud.auth.signIn.email({email,password:fields.password});
    $('login-password').value='';
    if(result.error){
      if(['EMAIL_NOT_VERIFIED','EMAIL_VERIFICATION_REQUIRED'].includes(result.error.code)){verifyEmail=email;pendingProfile=null;view='recovery';renderAuth();message(sent());return;}
      throw Error('auth');
    }
    reload();
  });
  onForm('auth-register',async f=>{
    if(!validPassword(f.password)||f.password!==f.confirm)throw Error('password');
    if(!gradebookFacultyCatalog.some(x=>x.id===f.faculty)||!gradebookAcademicYears.includes(Number(f.year)))throw Error('profile');
    const email=f.username.trim().toLowerCase();
    cloud.unwrap(await cloud.auth.signUp.email({email,password:f.password,name:f.displayName.trim()}));
    $('register-password').value='';$('register-confirm').value='';
    verifyEmail=email;pendingProfile={name:f.displayName.trim(),faculty:f.faculty,year:Number(f.year)};
    view='recovery';renderAuth();message(sent());
  });
  verifyButton.addEventListener('click',()=>run(async()=>{
    cloud.unwrap(await cloud.auth.emailOtp.verifyEmail({email:verifyEmail,otp:recovery.value.trim()}));
    recovery.value='';
    if(pendingProfile){try{await cloud.saveProfile(pendingProfile.name,pendingProfile.faculty,pendingProfile.year);}catch{/* The signed-in setup screen will ask again. */}}
    pendingProfile=null;reload();
  }));
  onForm('auth-reset',async f=>{
    if(!validPassword(f.password)||f.password!==f.confirm)throw Error('password');
    cloud.unwrap(await cloud.auth.emailOtp.resetPassword({email:f.username.trim().toLowerCase(),otp:f.recovery.trim(),password:f.password}));
    if(account){cloud.unwrap(await cloud.auth.signOut());reload();return;}
    view='login';$('reset-password').value='';$('reset-confirm').value='';renderAuth();message(tr('Password changed. Sign in.','Գաղտնաբառը փոխված է։ Մուտք գործիր։','Пароль изменён. Войдите.','Mot de passe modifié. Connectez-vous.'));
  });
  setup.addEventListener('submit',e=>{e.preventDefault();if(!setup.reportValidity())return;run(async()=>{await cloud.saveProfile(setupName.input.value.trim(),setupFaculty.input.value,Number(setupYear.input.value));reload();});});
  function cloudStatus(){
    if(!authReady){notice.hidden=false;notice.textContent=tr('Cloud unavailable. Guest calculator only.','Ամպային ծառայությունն անհասանելի է։ Հասանելի է հյուրի հաշվիչը։','Облачный сервис недоступен. Только гостевой режим.','Service cloud indisponible. Mode invité uniquement.');return;}
    if(!hasProfile){notice.hidden=true;return;}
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
