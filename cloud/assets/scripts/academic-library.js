// Stable Moodle links. Moodle continues to enforce access to each resource.
const academicMoodleSections = {
  schedule: "/course/section.php?id=2572",
  plans: "/course/section.php?id=2449",
  weights: "/mod/folder/view.php?id=25233",
  rules: "/course/section.php?id=2121",
  practice: "/course/section.php?id=2949",
};

const academicMoodleWeeks = {
  "01.09.2026-05.09.2026": 24931,
  "07.09.2026-12.09.2026": 24974,
  "14.09.2026-19.09.2026": 25005,
  "21.09.2026-26.09.2026": 25057,
  "28.09.2026-03.10.2026": 25117,
  "05.10.2026-10.10.2026": 25172,
  "12.10.2026-17.10.2026": 25235,
  "19.10.2026-24.10.2026": 25284,
  "26.10.2026-31.10.2026": 25331,
  "02.11.2026-07.11.2026": 25399,
  "09.11.2026-14.11.2026": 25448,
  "16.11.2026-21.11.2026": 25505,
  "23.11.2026-28.11.2026": 25582,
  "30.11.2026-05.12.2026": 25746,
  "07.12.2026-12.12.2026": 25915,
};

const academicPracticeSubjects = {
  algorithms: ["Algorithms", "Ալգորիթմներ", "Алгоритмы", "Algorithmique"],
  english: ["English", "Անգլերեն", "Английский", "Anglais"],
  spanish: ["Spanish", "Իսպաներեն", "Испанский", "Espagnol"],
  german: ["German", "Գերմաներեն", "Немецкий", "Allemand"],
  armenian: ["Armenian", "Հայերեն", "Армянский", "Arménien"],
  russian: ["Russian", "Ռուսերեն", "Русский", "Russe"],
  logic: ["Logic", "Տրամաբանություն", "Логика", "Logique"],
  civilDefence: ["Civil defence", "Քաղաքացիական պաշտպանություն", "Гражданская оборона", "Protection civile"],
  cambridge: ["Cambridge B2", "Cambridge B2", "Cambridge B2", "Cambridge B2"],
  calculus: ["Calculus", "Մաթեմատիկական անալիզ", "Математический анализ", "Analyse mathématique"],
  analyticGeometry: ["Analytic geometry", "Անալիտիկ երկրաչափություն", "Аналитическая геометрия", "Géométrie analytique"],
  probability: ["Probability", "Հավանականությունների տեսություն", "Теория вероятностей", "Probabilités"],
  descriptiveStatistics: ["Descriptive statistics", "Նկարագրական վիճակագրություն", "Описательная статистика", "Statistique descriptive"],
  discreteMath: ["Discrete mathematics", "Դիսկրետ մաթեմատիկա", "Дискретная математика", "Mathématiques discrètes"],
};

const academicPracticeSources = [
  ["algorithms", ["Midterm sample", "Միջանկյալ քննության նմուշ", "Образец промежуточного экзамена", "Exemple de contrôle intermédiaire"], "resource", 23312, "informatics"],
  ["algorithms", ["Sample exam questions", "Հարցատոմսերի նմուշներ", "Образцы экзаменационных билетов", "Exemples de sujets d’examen"], "folder", 25953, "informatics"],
  ["english", ["Oral exam sample", "Բանավոր քննության նմուշ", "Образец устного экзамена", "Exemple d’épreuve orale"], "resource", 7815],
  ["english", ["First-year retake sample", "Առաջին կուրսի վերահանձնման նմուշ", "Образец пересдачи для первого курса", "Exemple de rattrapage de première année"], "resource", 19794, "all", "1"],
  ["english", ["Sample exam tests", "Քննության փորձնական թեստեր", "Пробные экзаменационные тесты", "Tests d’entraînement à l’examen"], "folder", 23770],
  ["spanish", ["A1 oral exam sample", "A1 բանավոր քննության նմուշ", "Образец устного экзамена A1", "Exemple d’épreuve orale A1"], "resource", 8495],
  ["spanish", ["Sample tests", "Փորձնական թեստեր", "Пробные тесты", "Tests d’entraînement"], "folder", 18463],
  ["german", ["Oral exam information and samples", "Բանավոր քննության ձևաչափ և նմուշներ", "Описание и образцы устного экзамена", "Informations et exemples pour l’oral"], "resource", 8765],
  ["armenian", ["Sample questionnaire", "Հարցաշարի նմուշ", "Образец перечня экзаменационных вопросов", "Exemple de questionnaire"], "folder", 19110],
  ["russian", ["Sample material", "Փորձնական նյութ", "Образец материала", "Exemple de support"], "resource", 17777],
  ["logic", ["Model exam · 2025–26", "Քննության նմուշ · 2025–26", "Образец экзамена · 2025–26", "Exemple d’examen · 2025–26"], "resource", 23248],
  ["civilDefence", ["Exam format and sample", "Քննության ձևաչափ և նմուշ", "Формат и образец экзамена", "Format et exemple d’examen"], "resource", 11711],
  ["cambridge", ["Reading and Use of English · Parts 1–7", "Ընթերցանություն և անգլերենի կիրառում · մասեր 1–7", "Чтение и употребление английского · части 1–7", "Compréhension écrite et usage de l’anglais · parties 1 à 7"], "section", 2949],
  ["cambridge", ["Classroom practice", "Դասարանում կատարվող վարժություններ", "Упражнения для занятий", "Exercices en classe"], "resource", 16637],
  ["cambridge", ["Speaking practice", "Խոսքի վարժություններ", "Упражнения для устной части", "Entraînement à l’oral"], "resource", 16639],
  ["cambridge", ["Essay writing", "Էսսե գրելու վարժություններ", "Написание эссе", "Rédaction d’essais"], "folder", 16640],
  ["cambridge", ["Email, letter and article writing", "Էլ․ նամակի, նամակի և հոդվածի կազմում", "Написание электронных писем, обычных писем и статей", "Rédaction d’e-mails, de lettres et d’articles"], "folder", 16641],
  ["cambridge", ["Report and review writing", "Հաշվետվության և գրախոսության կազմում", "Написание отчёта и рецензии", "Rédaction de rapports et de critiques"], "resource", 16642],
  ["calculus", ["Exercises", "Վարժություններ", "Упражнения", "Exercices"], "folder", 17286, "informatics"],
  ["analyticGeometry", ["Exercises", "Վարժություններ", "Упражнения", "Exercices"], "folder", 12210, "informatics"],
  ["probability", ["Exercises", "Վարժություններ", "Упражнения", "Exercices"], "folder", 20425, "informatics"],
  ["descriptiveStatistics", ["Exercises", "Վարժություններ", "Упражнения", "Exercices"], "resource", 12208, "informatics"],
  ["discreteMath", ["Homework exercises", "Տնային վարժություններ", "Упражнения для домашних заданий", "Exercices à la maison"], "folder", 13379, "informatics"],
].map(([subject, label, type, id, faculty = "all", year = faculty === "informatics" ? "1" : ""]) => ({
  subject: academicPracticeSubjects[subject],
  label,
  path: type === "section" ? academicMoodleSections.practice : `/mod/${type}/view.php?id=${id}`,
  faculty,
  year,
}));

/* Academic desk and Moodle PDF viewer */
const academicText = {
  title: ['Academic desk','Ուսումնական մաս','Учебный раздел','Scolarité'],
  intro: ["Timetables, study plans, assessment weights and exam materials.", "Դասացուցակներ, ուսումնական պլաններ, գնահատման կշիռներ և քննական նյութեր։", "Расписание, учебные планы, вес оценок и материалы к экзаменам.", "Emplois du temps, maquettes, coefficients et documents de préparation aux examens."],
  schedule:['Timetable','Դասացուցակ','Расписание','Emploi du temps'],
  plans:['Study plans','Ուսումնական պլաններ','Учебные планы','Maquettes'],
  weights:['Assessment weights','Գնահատման կշիռներ','Веса оценок','Coefficients'],
  rules: ["Exam rules", "Քննությունների անցկացման կարգ", "Правила проведения экзаменов", "Règlement des examens"],
  practice: ["Exam practice", "Քննությունների նախապատրաստում", "Подготовка к экзаменам", "Préparation aux examens"],
  other:['Other PDFs','Այլ PDF-ներ','Другие PDF','Autres PDF'],
  faculty:['Faculty','Ֆակուլտետ','Факультет','Faculté'],
  year:['Year','Կուրս','Курс','Année'],
  week:['Week','Շաբաթ','Неделя','Semaine'],
  undated:['Week unspecified','Շաբաթը նշված չէ','Неделя не указана','Semaine non précisée'],
  search:['Find a document','Փնտրել փաստաթուղթ','Найти документ','Rechercher un document'],
  searchHint: ['Title, subject or filename','Վերնագիր, առարկա կամ ֆայլի անուն','Название, предмет или имя файла','Titre, matière ou nom de fichier'],
  clearSearch: ['Clear search','Մաքրել որոնումը','Очистить поиск','Effacer la recherche'],
  all: ["All", "Բոլորը", "Все", "Sans filtre"],
  common: ["Shared document", "Ընդհանուր փաստաթուղթ", "Общий документ", "Document commun"],
  empty:['No matching documents. Try another search or change the filters.','Փաստաթուղթ չի գտնվել։ Փորձիր այլ բառ կամ փոխիր զտիչները։','Документы не найдены. Измените запрос или фильтры.','Aucun document trouvé. Modifiez la recherche ou les filtres.'],
  open:['View PDF','Դիտել PDF-ը','Открыть PDF','Voir le PDF'],
  download:['Download','Ներբեռնել','Скачать','Télécharger'],
  openTab: ["Open PDF in a new tab", "Բացել PDF-ը նոր ներդիրում", "Открыть PDF в новой вкладке", "Ouvrir le PDF dans un nouvel onglet"],
  close:['Close','Փակել','Закрыть','Fermer'],
  source:['Open Moodle ↗','Բացել Moodle-ը ↗','Открыть Moodle ↗','Ouvrir Moodle ↗'],
  practiceSource:['Open in Moodle ↗','Բացել Moodle-ում ↗','Открыть в Moodle ↗','Ouvrir dans Moodle ↗'],
  asof: ["Index as of 8 Dec 2026", "Ցանկը՝ 08.12.2026-ի դրությամբ", "Список на 08.12.2026", "Index au 08/12/2026"],
  practiceAsOf:['Links checked on 10 Dec 2026','Հղումները ստուգվել են 10.12.2026-ին','Ссылки проверены 10.12.2026','Liens vérifiés le 10/12/2026'],
  note:['Schedules can change. Check Moodle for updates. Plans keep their original programme and year labels.','Դասացուցակը կարող է փոխվել։ Թարմացումները ստուգիր Moodle-ում։ Պլաններում պահպանված են բնօրինակ ծրագրերի ու տարիների նշումները։','Расписание может меняться. Проверяйте обновления в Moodle. В планах сохранены исходные названия программ и годов.','Les horaires peuvent changer. Consultez Moodle pour les mises à jour. Les maquettes conservent les programmes et années d’origine.'],
  corrected:['Corrected version','Ուղղված տարբերակ','Исправленная версия','Version corrigée'],
  count: ["Documents found", "Գտնված փաստաթղթեր", "Найдено документов", "Documents trouvés"],
  verified:['Weights checked against Moodle','Կշիռները ստուգված են Moodle-ի ֆայլով','Веса сверены с файлом Moodle','Coefficients vérifiés dans Moodle'],
  example:['Editable example weights','Կշիռների կարգավորվող օրինակ','Пример весов, можно изменить','Exemple de coefficients modifiables'],
  assessment:['Assessment','Գնահատում','Оценивание','Évaluation'],
  weightsDetail:['View assessment source','Դիտել կշիռների աղբյուրը','Источник весов оценок','Source des coefficients'],
  import: ["Open your Moodle folder", "Բացել Moodle-ի պանակը", "Открыть папку Moodle", "Ouvrir le dossier Moodle"],
  importHelp:['Choose the extracted Moodle folder. PDFs are available in this tab until you reload.','Ընտրիր ZIP-ից հանած Moodle պանակը։ PDF-ները հասանելի կլինեն այս ներդիրում մինչև էջը թարմացնես։','Выберите распакованную папку Moodle. PDF доступны в этой вкладке до обновления страницы.','Choisissez le dossier Moodle décompressé. Les PDF restent accessibles dans cet onglet jusqu’au rechargement.'],
  imported: ["Available PDFs", "Հասանելի PDF ֆայլեր", "Доступно PDF-файлов", "PDF disponibles"],
};
let academicCategory='schedule';
const academicLabel = key => academicText[key][lang];
const importedAcademicUrls = new Map();
const importedAcademicDocuments = [];
const academicMoodleOrigin = 'https://moodle.ufar.am';
const academicMoodleUrl = academicMoodleOrigin+'/course/view.php?id=167';
const academicPracticeDocuments = academicPracticeSources.map(source=>({
  ...source,category:'practice',week:'',
}));
const academicFolderCategories = new Map([
  ['01_curricula','plans'],
  ['02_exam_rules','rules'],
  ['03_assessment_weights','weights'],
  ['04_timetables','schedule'],
  ['05_exam_practice','practice'],
]);
function availableAcademicUrl(path){
  return importedAcademicUrls.get(decodeURIComponent(path)) || (bundledAcademicFiles ? path : '');
}
function academicSourceUrl(path){
  const doc=academicDocuments.find(item=>item.url===path);
  return availableAcademicUrl(path) || academicContextUrl(doc?.category,doc?.week);
}
function academicContextUrl(category,week){
  const weekId=category==='schedule' && academicMoodleWeeks[week];
  if(weekId) return `${academicMoodleOrigin}/mod/folder/view.php?id=${weekId}`;
  const path=academicMoodleSections[category];
  return path ? academicMoodleOrigin+path : academicMoodleUrl;
}
function academicMoodleAnchor(url,label){
  const link=node('a',academicLabel(label));
  link.href=url;
  link.target='_blank';
  link.rel='noopener';
  return link;
}
function importAcademicFolder(files){
  if(!files.length) return;
  for(const url of importedAcademicUrls.values()) URL.revokeObjectURL(url);
  importedAcademicUrls.clear();
  importedAcademicDocuments.length=0;
  const indexed = new Map(academicDocuments.map(doc=>[
    decodeURIComponent(doc.url).normalize('NFC').toLowerCase(),doc,
  ]));
  for(const file of files){
    if(!/\.pdf$/i.test(file.name)) continue;
    const path = (file.webkitRelativePath || file.name).split('/');
    const folders = path.slice(0,-1);
    const categoryIndex = folders.findIndex(folder=>academicFolderCategories.has(folder.toLowerCase()));
    const canonicalPath = categoryIndex<0 ? '' : path.slice(categoryIndex).join('/');
    const category = canonicalPath ? academicFolderCategories.get(folders[categoryIndex].toLowerCase()) : 'other';
    const known = indexed.get(`moodle-files/${canonicalPath}`.normalize('NFC').toLowerCase());
    let documentUrl = known && decodeURIComponent(known.url);
    if(!documentUrl || importedAcademicUrls.has(documentUrl)){
      const url = 'local-moodle/'+path.map(encodeURIComponent).join('/');
      const dateFolder = category==='schedule' && folders.slice(categoryIndex+1)
        .find(folder=>/^\d{2}\.\d{2}\.\d{4}-\d{2}\.\d{2}\.\d{4}$/.test(folder));
      importedAcademicDocuments.push({url,name:file.name.slice(0,-4),category,week:dateFolder||''});
      documentUrl=decodeURIComponent(url);
    }
    importedAcademicUrls.set(documentUrl,URL.createObjectURL(file.slice(0,file.size,'application/pdf')));
  }
  $('academic-week').value='';
  render();
}
function academicOption(select,value,label) { const opt=document.createElement('option'); opt.value=value; opt.textContent=label; select.append(opt); }
function renderAcademics() {
  document.querySelectorAll('[data-academic]').forEach(el=>{el.textContent=academicLabel(el.dataset.academic);});
  $('academic-search').placeholder=academicLabel('searchHint');
  const faculty=$('academic-faculty'), year=$('academic-year'), week=$('academic-week');
  const selected=[faculty.value,year.value,week.value];
  faculty.replaceChildren(); year.replaceChildren(); week.replaceChildren();
  academicOption(faculty,'all',academicLabel('all'));
  gradebookFacultyCatalog.forEach(item=>academicOption(faculty,item.id,item.names[lang]));
  academicOption(year,'',academicLabel('all'));
  for(let i=1;i<=6;i++) academicOption(year,String(i),i<=4?String(i):'M'+(i-4));
  const documents=academicDocuments.concat(importedAcademicDocuments);
  const weeks=[...new Set(documents.map(d=>d.week).filter(Boolean))].sort((a,b)=>{
    const key=v=>v.slice(6,10)+v.slice(3,5)+v.slice(0,2);return key(b).localeCompare(key(a));
  });
  weeks.forEach(w=>academicOption(week,w,w));
  const hasUndated=documents.some(doc=>doc.category==='schedule'&&!doc.week);
  if(hasUndated) academicOption(week,'undated',academicLabel('undated'));
  faculty.value=selected[0]||'all';year.value=selected[1];
  week.value=selected[2];
  if(!week.value) week.value=weeks[0] || (hasUndated ? 'undated' : '');
  const categories=['schedule','plans','weights','rules','practice'];
  if(importedAcademicDocuments.some(doc=>doc.category==='other')) categories.push('other');
  if(!categories.includes(academicCategory)) academicCategory='schedule';
  $('academic-tabs').replaceChildren();
  for(const kind of categories) {
    const control=document.createElement('button'); control.type='button';control.textContent=academicLabel(kind);
    control.setAttribute('aria-pressed',String(academicCategory===kind));
    control.onclick=()=>{academicCategory=kind; renderAcademics();};$('academic-tabs').append(control);
  }
  $('academic-tabs').setAttribute('aria-label',academicLabel('title'));
  faculty.parentElement.hidden=academicCategory==='other';
  $('academic-year-label').hidden=!['schedule','weights','practice'].includes(academicCategory);
  $('academic-week-label').hidden=academicCategory!=='schedule';
  $('academic-import').hidden=bundledAcademicFiles;
  $('academic-import-count').textContent=bundledAcademicFiles ? '' : `${academicLabel('imported')} · ${importedAcademicUrls.size}`;
  renderAcademicResults();
}
function academicSearchText(text) {
  return text.normalize('NFD').toLowerCase()
    .replace(/(\p{Script=Latin})\p{M}+/gu, '$1')
    .normalize('NFC').replace(/[^\p{L}\p{N}\p{M}]+/gu, ' ').trim();
}
function renderAcademicResults() {
  const faculty=$('academic-faculty').value, year=$('academic-year').value;
  const week=$('academic-week').value;
  const terms=academicSearchText($('academic-search').value).split(' ').filter(Boolean);
  const source=document.querySelector('.academic-source');
  if(source) source.href=academicContextUrl(academicCategory,week);
  document.querySelector('[data-academic="asof"]').textContent=academicLabel(academicCategory==='practice'?'practiceAsOf':'asof');
  const docs=academicDocuments.concat(importedAcademicDocuments,academicPracticeDocuments).filter(d=>d.category===academicCategory
    && (d.category==='other'||faculty==='all'||d.faculty==='all'||d.faculty===faculty)
    && (!['schedule','weights','practice'].includes(academicCategory)||!year||d.year===''||d.year===year)
    && (academicCategory!=='schedule'||(d.week||'undated')===week)
    && (!terms.length || matchesSearch(d)));
  function matchesSearch(doc) {
    const facultyNames=gradebookFacultyCatalog.find(item=>item.id===doc.faculty)?.names || [];
    const fields=[doc.name, doc.week, ...(doc.label || []), ...(doc.subject || []), ...facultyNames];
    const searchable=academicSearchText(fields.join(' '));
    return terms.every(term=>searchable.includes(term));
  }
  const results=$('academic-results');results.replaceChildren();
  $('academic-count').textContent=academicLabel('count')+' · '+docs.length;
  if(!docs.length) {
    const empty=node('div','','academic-empty');
    empty.append(node('p',academicLabel('empty')));
    const search=$('academic-search');
    if(search.value) {
      const clear=node('button',academicLabel('clearSearch'),'secondary');
      clear.type='button';
      clear.onclick=()=>{search.value='';renderAcademicResults();search.focus();};
      empty.append(clear);
    }
    results.append(empty);
  }
  for(const doc of docs) {
    const card=node('article','','academic-card');
    const meta=node('div','','academic-card-meta');
    meta.append(node('span',doc.path?'Moodle':'PDF'),node('span',doc.corrected?academicLabel('corrected'):doc.year?(Number(doc.year)>4?'M'+(Number(doc.year)-4):(strings[97+Number(doc.year)]?.[lang] || academicLabel('year')+' '+doc.year)):academicLabel(doc.category)));
    const faculty=gradebookFacultyCatalog.find(f=>f.id===doc.faculty);
    const timetableTitle=doc.category==='schedule'
      ? faculty?.names[lang] || (doc.faculty==='all' ? academicLabel('common') : '')
      : '';
    card.append(meta,node('h2',timetableTitle||doc.label?.[lang]||doc.name.replaceAll('_',' ')));
    const description=doc.category==='schedule'
      ? doc.week || academicLabel('undated')
      : doc.subject?.[lang] || faculty?.names[lang] || (doc.faculty==='all' ? 'UFAR' : '');
    if(description) card.append(node('p',description,'academic-card-description'));
    if(timetableTitle) card.append(node('small',doc.name,'academic-filename'));
    const actions=node('div','','academic-card-actions');
    const url=doc.url && availableAcademicUrl(doc.url);
    if(doc.path){
      actions.append(academicMoodleAnchor(academicMoodleOrigin+doc.path,'practiceSource'));
    } else if(url){
      const open=document.createElement('button');open.type='button';open.textContent=academicLabel('open');open.onclick=()=>openAcademicDocument(doc);
      const download=document.createElement('a');download.href=url;download.download=doc.name+'.pdf';download.textContent=academicLabel('download');
      actions.append(open,download);
    } else {
      actions.append(academicMoodleAnchor(academicContextUrl(doc.category,doc.week),'source'));
    }
    card.append(actions);results.append(card);
  }
}
function openAcademicDocument(doc) {
  if (document.body?.dataset.signedIn === 'false') {
    document.dispatchEvent(new Event('elan:academics-login'));
    return;
  }
  $('academic-viewer-title').textContent=doc.name.replaceAll('_',' ');
  const url=availableAcademicUrl(doc.url);
  if(!url)return;
  $('academic-frame').title=doc.name;$('academic-frame').src=url;
  $('academic-direct').href=url;$('academic-viewer').showModal();
}
for(const id of ['academic-faculty','academic-year','academic-week']) $(id).addEventListener('change',renderAcademicResults);
$('academic-search').addEventListener('input',renderAcademicResults);
$('academic-folder').addEventListener('change',event=>{
  importAcademicFolder(event.target.files);
  event.target.value='';
});
$('academic-close').onclick=()=>{$('academic-viewer').close();};
$('academic-viewer').addEventListener('close',()=>{$('academic-frame').removeAttribute('src');});
