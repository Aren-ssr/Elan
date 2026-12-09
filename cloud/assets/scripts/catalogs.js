/* Interface languages */
const strings = {"0": ["Student toolkit", "Ուսանողի գործիքներ", "Инструменты студента", "Outils étudiants"], "1": ["Grade calculator", "Գնահատականների հաշվիչ", "Калькулятор оценок", "Calculateur de notes"], "2": ["Know your grades. Plan your success.", "Իմացիր արդյունքներդ, պլանավորիր հաջողությունդ։", "Узнай свои оценки. Планируй успех.", "Comprenez vos notes. Planifiez votre réussite."], "3": ["Simple average", "Սովորական միջին", "Средний балл", "Moyenne simple"], "4": ["Weighted average", "Կշռված միջին", "Взвешенный балл", "Moyenne pondérée"], "5": ["Assessments", "Գնահատականներ", "Оценки", "Évaluations"], "6": ["Add assessment", "Ավելացնել գնահատական", "Добавить оценку", "Ajouter une note"], "7": ["Subject", "Առարկա", "Предмет", "Matière"], "8": ["Grade / 20", "Գնահատական / 20", "Оценка / 20", "Note / 20"], "9": ["Coefficient", "Գործակից", "Коэффициент", "Coefficient"], "10": ["Add grade", "Ավելացնել", "Добавить", "Ajouter"], "11": ["Your grades", "Քո գնահատականները", "Ваши оценки", "Vos notes"], "12": ["No grades yet", "Դեռ գնահատականներ չկան", "Пока нет оценок", "Aucune note"], "13": ["Edit", "Խմբագրել", "Изменить", "Modifier"], "14": ["Delete", "Հեռացնել", "Удалить", "Supprimer"], "15": ["Final exam planner", "Վերջնական քննության հաշվիչ", "Планирование экзамена", "Préparation de l’examen final"], "16": ["Exam weight (%)", "Քննության կշիռ (%)", "Вес экзамена (%)", "Poids de l’examen (%)"], "17": ["Target grade", "Նպատակային գնահատական", "Целевая оценка", "Note visée"], "18": ["Required exam grade", "Անհրաժեշտ գնահատական", "Необходимая оценка", "Note nécessaire"], "19": ["Pass threshold", "Անցողիկ շեմ", "Проходной балл", "Seuil de réussite"], "20": ["Current status", "Ընթացիկ արդյունք", "Текущий результат", "Résultat actuel"], "21": ["Passing", "Շեմը հաղթահարված է", "Порог достигнут", "Seuil atteint"], "22": ["Below threshold", "Շեմից ցածր", "Ниже порога", "Sous le seuil"], "23": ["Unreachable target", "Անհասանելի նպատակ", "Цель недостижима", "Objectif inaccessible"], "24": ["Target secured even with zero", "Նպատակը հասանելի է նույնիսկ 0-ով", "Цель достигнута даже при нуле", "Objectif assuré même avec zéro"], "25": ["Enter valid values", "Մուտքագրիր ճիշտ արժեքներ", "Введите допустимые значения", "Saisissez des valeurs valides"], "26": ["Grade overview", "Գնահատականների պատկեր", "Обзор оценок", "Aperçu des notes"], "27": ["Save changes", "Պահպանել փոփոխությունները", "Сохранить изменения", "Enregistrer"], "28": ["Cancel", "Չեղարկել", "Отмена", "Annuler"], "29": ["Export CSV", "Արտահանել CSV", "Экспорт CSV", "Exporter CSV"], "30": ["Independent student project · Results are estimates.", "Անկախ ուսանողական նախագիծ․ արդյունքները գնահատողական են։", "Независимый студенческий проект · результаты предварительные.", "Projet étudiant indépendant · résultats indicatifs."], "31": ["Theme", "Թեմա", "Тема", "Thème"], "32": ["Language", "Լեզու", "Язык", "Langue"], "33": ["Final project 2026", "Ավարտական նախագիծ 2026", "Итоговый проект 2026", "Projet final 2026"], "34": ["Data stays in this browser.", "Տվյալները պահվում են այս բրաուզերում։", "Данные хранятся в браузере.", "Les données restent dans ce navigateur."]};

Object.assign(strings, {"2": ["Track your grades and see what you need on the final exam.", "Հետևիր գնահատականներիդ ու հաշվիր, թե որքան է պետք վերջնական քննությունից։", "Следите за оценками и рассчитайте, какой балл нужен на экзамене.", "Suivez vos notes et calculez la note à obtenir à l’examen."], "35": ["Goal", "Նպատակ", "Цель", "Objectif"], "36": ["Aim for 20/20", "Նպատակ դնել 20/20", "Цель 20/20", "Viser 20/20"], "37": ["Best possible final grade", "Առավելագույն հնարավոր վերջնական գնահատական", "Максимальный итоговый балл", "Meilleure note finale possible"], "38": ["Credit-weighted GPA", "Կրեդիտներով կշռված ՄՈԳ", "Средний балл по кредитам", "Moyenne pondérée par crédits"], "40": ["Year or semester (optional)", "Կուրս կամ կիսամյակ (ըստ ցանկության)", "Курс или семестр (необязательно)", "Année ou semestre (facultatif)"], "41": ["Credits", "Կրեդիտներ", "Кредиты", "Crédits"], "42": ["Add course", "Ավելացնել առարկա", "Добавить предмет", "Ajouter une matière"], "43": ["All periods", "Բոլոր ժամանակահատվածները", "Все периоды", "Toutes les périodes"], "44": ["Show results for", "Ցույց տալ արդյունքները ըստ", "Показать результаты за", "Afficher les résultats pour"], "45": ["No courses to show", "Ցուցադրվող առարկաներ չկան", "Нет предметов для показа", "Aucune matière à afficher"], "46": ["Estimated average", "Հաշվարկային միջին", "Расчётный средний балл", "Moyenne estimée"], "47": ["Uses the weighted average of the grades you entered.", "Հիմք է ընդունվում մուտքագրած գնահատականների կշռված միջինը։", "Используется взвешенный средний балл введённых оценок.", "Utilise la moyenne pondérée des notes saisies."], "48": ["Theme: dark", "Թեմա՝ մուգ", "Тема: тёмная", "Thème sombre"], "49": ["Academic-year GPA", "Կուրսային ՄՈԳ", "Средний балл за курс", "Moyenne annuelle"], "50": ["Block pass mark: 10/20", "Բլոկի շեմը՝ 10/20", "Порог блока: 10/20", "Seuil du bloc : 10/20"], "51": ["Annual average", "Տարեկան ՄՈԳ", "Средний балл за год", "Moyenne annuelle"], "52": ["Block", "Բլոկ", "Блок", "Bloc"], "53": ["Semester average", "Կիսամյակային ՄՈԳ", "Средний балл за семестр", "Moyenne semestrielle"], "54": ["Passed", "Ամփոփել է", "Зачтён", "Validé"], "55": ["Below 10 · Resit", "Չի ամփոփել · Լիկվիդ", "Ниже 10 · Пересдача", "Sous 10 · Rattrapage"], "56": ["Grades pending", "Գնահատականները լրացված չեն", "Ожидаются оценки", "Notes à compléter"], "57": ["Grade dashboard", "Գնահատականների վահանակ", "Панель оценок", "Tableau des notes"], "58": ["Source: supplied Year 1 workbook. A1 and A2 each have 30 ECTS.", "Տվյալները՝ ուղարկած առաջին կուրսի աղյուսակից։ A1 և A2 կիսամյակները 30-ական ECTS են։", "Источник: предоставленная таблица 1-го курса. В A1 и A2 по 30 ECTS.", "Source : tableau fourni pour la 1re année. A1 et A2 comptent chacun 30 ECTS."], "59": ["Minimum to pass", "Ամփոփելու համար նվազագույնը", "Минимум для зачёта", "Minimum pour valider"], "83": ["Target per remaining course", "Թիրախ՝ մնացածից յուրաքանչյուրը", "Цель по каждому оставшемуся предмету", "Objectif par matière restante"], "85": ["Increase by 0.5", "Ավելացնել 0,5-ով", "Прибавить 0,5", "Augmenter de 0,5"], "86": ["Decrease by 0.5", "Պակասեցնել 0,5-ով", "Убавить 0,5", "Diminuer de 0,5"], "87": ["Enter a whole or half-point grade from 0 to 20.", "Գրիր 0–20 ամբողջ կամ կես միավորով։", "Введите целую оценку или оценку с половиной от 0 до 20.", "Saisissez une note entière ou au demi-point de 0 à 20."], "88": ["Try", "Փորձիր՝", "Попробуйте", "Essayez"], "89": ["Previous entry", "Նախկին գրառում", "Прежняя запись", "Ancienne saisie"], "92": ["Use a whole or half number within the allowed range.", "Գրիր միջակայքի ամբողջ կամ կես թիվ։", "Введите целое число или число с половиной в допустимом диапазоне.", "Saisissez un nombre entier ou au demi-point dans l’intervalle."], "60": ["Grades and GPA", "Գնահատականներ և ՄՈԳ", "Оценки и средний балл", "Notes et moyennes"], "61": ["Choose a semester and a course, then enter each assessment and its share of the final grade.", "Ընտրիր կիսամյակն ու առարկան, ապա ավելացրու գնահատականը և նշիր, թե վերջնականի քանի տոկոսն է այն կազմում։", "Выберите семестр и предмет, затем добавьте оценку и её долю в итоговой оценке.", "Choisissez un semestre et une matière, puis ajoutez la note et sa part dans la note finale."], "62": ["Semester", "Կիսամյակ", "Семестр", "Semestre"], "63": ["Weight", "Կշիռ", "Вес", "Poids"], "64": ["Points earned", "Հավաքած միավորներ", "Набранные баллы", "Points acquis"], "65": ["Weight entered", "Լրացված կշիռ", "Учтённый вес", "Part renseignée"], "66": ["Remaining weight", "Մնացած կշիռ", "Оставшийся вес", "Part restante"], "67": ["Name (optional)", "Անուն (ըստ ցանկության)", "Название (необязательно)", "Nom (facultatif)"], "68": ["Total weight can’t exceed 100%.", "Գնահատականների ընդհանուր կշիռը չի կարող անցնել 100%-ը։", "Общий вес не может превышать 100%.", "Le poids total ne peut pas dépasser 100 %."], "69": ["Save final grade to GPA", "Վերջնականը կիրառել ՄՈԳ-ում", "Сохранить итоговую оценку", "Reporter la note finale dans la moyenne"], "70": ["Final grade saved to GPA", "Վերջնական գնահատականը կիրառվել է ՄՈԳ-ում։", "Итоговая оценка учтена в среднем балле.", "Note finale reportée dans la moyenne."], "71": ["Other grade tools", "Գնահատականների այլ գործիքներ", "Другие инструменты", "Autres outils"], "72": ["Choose a course", "Ընտրիր առարկան", "Выберите предмет", "Choisissez une matière"], "73": ["Select a weight", "Ընտրիր տոկոսը", "Выберите вес", "Choisissez le poids"], "74": ["Assessment", "Աշխատանք", "Работа", "Évaluation"], "75": ["Final exam grade", "Վերջնական քննության գնահատական", "Оценка за итоговый экзамен", "Note à l’examen final"], "76": ["Add final exam", "Ավելացնել քննությունը", "Добавить экзамен", "Ajouter l’examen"], "77": ["Final exam uses the remaining weight.", "Քննության գնահատականը հաշվարկվում է մնացած տոկոսով։", "Экзамен учитывается с оставшимся весом.", "L’examen utilise la part restante."], "78": ["Final grade", "Վերջնական գնահատական", "Итоговая оценка", "Note finale"], "79": ["Saved in GPA", "ՄՈԳ-ում գրանցված", "Учтено в среднем балле", "Enregistrée dans la moyenne"], "80": ["Save this new final grade in place of the grade already in GPA?", "Փոխարինե՞լ ՄՈԳ-ում գրանցված գնահատականը նորով։", "Заменить сохранённую итоговую оценку?", "Remplacer la note finale déjà enregistrée ?"], "81": ["Choose semester", "Ընտրիր կիսամյակը", "Выберите семестр", "Choisir le semestre"], "82": ["Year 1 · A1 & A2", "Առաջին կուրս · A1 և A2", "1-й курс · A1 и A2", "1re année · A1 et A2"]});

Object.assign(strings, {
  "93": ["Skip to content", "Անցնել բովանդակությանը", "Перейти к содержимому", "Aller au contenu"],
  "95": ["Quick navigation", "Արագ նավիգացիա", "Быстрая навигация", "Navigation rapide"],
  "96": ["Go to the grade calculator", "Անցնել գնահատականների հաշվիչին", "Перейти к калькулятору оценок", "Aller au calculateur de notes"]
});


Object.assign(strings, {
  "97": ["Academic year", "Կուրս", "Курс", "Année d’études"],
  "98": ["Year 1", "1-ին կուրս", "1-й курс", "1re année"],
  "99": ["Year 2", "2-րդ կուրս", "2-й курс", "2e année"],
  "100": ["Year 3", "3-րդ կուրս", "3-й курс", "3e année"],
  "101": ["Year 4", "4-րդ կուրս", "4-й курс", "4e année"],
  "102": ["Year 5", "5-րդ կուրս", "5-й курс", "5e année"],
  "103": ["Year 6", "6-րդ կուրս", "6-й курс", "6e année"],
  "104": ["For years 2–6, add the subjects and ECTS credits from your own study plan. The app does not assume or invent course lists. Only grades you enter are included in the estimate.", "2–6-րդ կուրսերի համար ավելացրու քո ուսումնական պլանի առարկաներն ու ECTS կրեդիտները։ Հավելվածը չի հորինում առարկաների ցանկեր․ հաշվարկում ներառվում են միայն քո լրացրած գնահատականները։", "Для 2–6-го курсов добавьте предметы и кредиты ECTS из своего учебного плана. Приложение не придумывает список предметов; в расчёт входят только введённые оценки.", "Pour les années 2 à 6, ajoutez les matières et crédits ECTS de votre programme. L’application n’invente pas de liste de cours ; seules les notes saisies sont prises en compte."],
  "105": ["Semester 1 average", "1-ին կիսամյակի ՄՈԳ", "Средний балл за 1-й семестр", "Moyenne du semestre 1"],
  "106": ["Semester 2 average", "2-րդ կիսամյակի ՄՈԳ", "Средний балл за 2-րդ семестр", "Moyenne du semestre 2"],
  "107": ["Semester 1", "1-ին կիսամյակ", "1-й семестр", "Semestre 1"],
  "108": ["Semester 2", "2-րդ կիսամյակ", "2-й семестр", "Semestre 2"],
  "110": ["Courses entered for this year", "Այս կուրսի ավելացված առարկաները", "Добавленные предметы этого курса", "Matières ajoutées pour cette année"],
  "111": ["The averages are weighted by ECTS credits and use only the courses entered above.", "Միջինները հաշվարկվում են ECTS կրեդիտներով կշռված՝ հաշվի առնելով միայն վերևում ավելացված առարկաները։", "Средние значения взвешены по кредитам ECTS и учитывают только добавленные выше предметы.", "Les moyennes sont pondérées par les crédits ECTS et ne tiennent compte que des matières ajoutées ci-dessus."],
  "112": ["Enter a subject, semester, grade from 0 to 20, and ECTS credits.", "Լրացրու առարկան, կիսամյակը, 0–20 գնահատականը և ECTS կրեդիտները։", "Укажите предмет, семестр, оценку от 0 до 20 и кредиты ECTS.", "Saisissez la matière, le semestre, une note de 0 à 20 et les crédits ECTS."],
  "113": ["No courses have been added for this year yet.", "Այս կուրսի համար դեռ առարկաներ չկան։", "Для этого курса пока не добавлены предметы.", "Aucune matière n’a encore été ajoutée pour cette année."],
  "114": ["Save course", "Պահպանել առարկան", "Сохранить предмет", "Enregistrer la matière"]
});

Object.assign(strings, {
  "115": ["Six-year gradebook", "Վեց կուրսի գնահատականների մատյան", "Журнал оценок на шесть курсов", "Carnet de notes sur six années"],
  "116": ["Choose a year, add one or more blocks (semesters or modules), then add subjects to each block.", "Ընտրիր կուրսը, ավելացրու մեկ կամ մի քանի բլոկ (կիսամյակ կամ մոդուլ), ապա յուրաքանչյուր բլոկում ավելացրու առարկաներ։", "Выберите курс, добавьте один или несколько блоков (семестров или модулей), а затем предметы в каждый блок.", "Choisissez une année, ajoutez un ou plusieurs blocs (semestres ou modules), puis des matières dans chaque bloc."],
  "117": ["Overall weighted average", "Ընդհանուր կշռված միջին", "Общий взвешенный средний результат", "Moyenne pondérée générale"],
  "118": ["You can create or delete blocks at any time. Each block has its own weighted average.", "Կարող ես ցանկացած պահի ստեղծել կամ ջնջել բլոկներ։ Յուրաքանչյուր բլոկ ունի իր կշռված միջինը։", "Вы можете в любой момент создавать и удалять блоки. У каждого блока есть собственный взвешенный средний результат.", "Vous pouvez créer ou supprimer des blocs à tout moment. Chaque bloc possède sa propre moyenne pondérée."],
  "119": ["Year weighted average", "Կուրսի կշռված միջին", "Взвешенный средний результат за курс", "Moyenne pondérée de l’année"],
  "120": ["+ Add block", "+ Ավելացնել բլոկ", "+ Добавить блок", "+ Ajouter un bloc"],
  "121": ["A subject is included when its name, credits (1–10), and exam result (0–100%) are valid. Results update automatically and are saved in this browser.", "Առարկան հաշվարկվում է, երբ անվանումը, կրեդիտները (1–10) և քննության արդյունքը (0–100%) ճիշտ են լրացված։ Արդյունքները թարմացվում են ինքնաբերաբար և պահպանվում այս բրաուզերում։", "Предмет учитывается, если правильно указаны название, кредиты (1–10) и результат экзамена (0–100%). Результаты обновляются автоматически и сохраняются в этом браузере.", "Une matière est prise en compte lorsque son nom, ses crédits (1–10) et son résultat d’examen (0–100 %) sont valides. Les résultats sont mis à jour automatiquement et enregistrés dans ce navigateur."],
  "122": ["Subject name", "Առարկայի անվանում", "Название предмета", "Nom de la matière"],
  "123": ["Exam result (%)", "Քննության արդյունք (%)", "Результат экзамена (%)", "Résultat d’examen (%)"],
  "124": ["Complete all fields. Credits must be a whole number from 1 to 10 and the exam result must be from 0 to 100%.", "Լրացրու բոլոր դաշտերը։ Կրեդիտները պետք է լինեն 1–10 ամբողջ թիվ, իսկ քննության արդյունքը՝ 0–100%։", "Заполните все поля. Количество кредитов должно быть целым числом от 1 до 10, результат экзамена — от 0 до 100%.", "Remplissez tous les champs. Les crédits doivent être un nombre entier de 1 à 10 et le résultat d’examen doit être compris entre 0 et 100 %."],
  "125": ["Block / semester / module", "Բլոկ / կիսամյակ / մոդուլ", "Блок / семестр / модуль", "Bloc / semestre / module"],
  "126": ["Delete block", "Ջնջել բլոկը", "Удалить блок", "Supprimer le bloc"],
  "127": ["Block weighted average", "Բլոկի կշռված միջին", "Взвешенный средний результат блока", "Moyenne pondérée du bloc"],
  "128": ["+ Add subject", "+ Ավելացնել առարկա", "+ Добавить предмет", "+ Ajouter une matière"],
  "129": ["No subjects yet. Add a subject to calculate this block.", "Առարկաներ դեռ չկան։ Բլոկի միջինը հաշվարկելու համար ավելացրու առարկա։", "Пока нет предметов. Добавьте предмет, чтобы рассчитать результат блока.", "Aucune matière pour le moment. Ajoutez une matière pour calculer la moyenne du bloc."],
  "130": ["Incomplete or invalid subjects are not included in averages.", "Թերի կամ սխալ լրացված առարկաները միջինների հաշվարկում չեն ներառվում։", "Незаполненные или некорректные предметы не включаются в расчёт среднего.", "Les matières incomplètes ou invalides ne sont pas prises en compte dans les moyennes."]
});


Object.assign(strings, {
  "131": ["Faculty / programme", "Ֆակուլտետ / կրթական ծրագիր", "Факультет / программа", "Faculté / programme"],
  "132": ["Choose a subject from the list", "Ընտրիր առարկան ցանկից", "Выберите предмет из списка", "Choisir une matière dans la liste"],
  "133": ["No catalogue for this block yet — enter the subject manually", "Այս բլոկի ցանկը դեռ չկա․ առարկան լրացրու ձեռքով", "Для этого блока пока нет списка — введите предмет вручную", "Aucun catalogue pour ce bloc — saisissez la matière manuellement"],
  "134": ["Subject catalogue (choosing a subject fills in its ECTS credits)", "Առարկաների ցանկ (ընտրելիս ECTS կրեդիտները լրացվում են ինքնաշխատ)", "Каталог предметов (при выборе автоматически заполняются ECTS-кредиты)", "Catalogue des matières (les crédits ECTS se remplissent automatiquement)"],
  "135": ["Choose a block / semester / module", "Ընտրիր բլոկը / կիսամյակը / մոդուլը", "Выберите блок / семестр / модуль", "Choisir un bloc / semestre / module"],
  "136": ["", "", "", ""],
  "137": ["Passed · 10/20 or higher", "Անցողիկ է · 10/20 կամ ավելի", "Зачтено · 10/20 или выше", "Validé · 10/20 ou plus"],
  "138": ["Below passing mark · under 10/20", "Չի հաղթահարել շեմը · 10/20-ից ցածր", "Ниже проходного балла · меньше 10/20", "Sous le seuil · moins de 10/20"],
  "139": ["Passing threshold: 10/20, equivalent to 50.00% on this 0–100% scale.", "Անցողիկ շեմը՝ 10/20, որը 0–100% սանդղակով համարժեք է 50.00%-ի։", "Проходной порог: 10/20, что соответствует 50,00% по шкале 0–100%.", "Seuil de réussite : 10/20, soit 50,00 % sur l’échelle 0–100 %."],
  "140": ["No valid result yet", "Վավեր արդյունք դեռ չկա", "Пока нет корректного результата", "Aucun résultat valide pour le moment"],
  "141": ["The preloaded subjects and ECTS follow the published 2026–2027 study plans.", "Նախապես լրացված առարկաներն ու ECTS կրեդիտները վերցված են 2026–2027 թթ. հրապարակված ուսումնական պլաններից։", "Предметы и кредиты ECTS взяты из опубликованных учебных планов на 2026–2027 год.", "Les matières et les crédits ECTS préremplis proviennent des plans d’études publiés pour 2026–2027."],
  "142": ["The 40% / 60% weights are examples. Use the weights in your course syllabus.", "40% / 60% կշիռներն օրինակ են։ Օգտագործիր առարկայի սիլաբուսում նշված կշիռները։", "Веса 40% / 60% приведены для примера. Используйте веса из программы предмета.", "Les pondérations 40 % / 60 % sont des exemples. Utilisez celles de votre syllabus."]
});

Object.assign(strings, {
  "143": ["For elective groups, add only the subject(s) actually assigned to you in your personal study plan — not every alternative shown.", "Կամընտրական խմբերից ավելացրու միայն քո անհատական ուսումնական պլանով իրականում ընտրված առարկան(երը), ոչ թե ցանկի բոլոր տարբերակները։", "В блоках по выбору добавляйте только те предметы, которые действительно назначены вам индивидуальным учебным планом, а не все варианты списка.", "Pour les options, ajoutez uniquement la ou les matières réellement prévues dans votre programme individuel, et non toutes les alternatives proposées."]
});

Object.assign(strings, {
  "144": ["Home", "Գլխավոր", "Главная", "Accueil"],
  "145": ["Gradebook", "Գնահատականներ", "Оценки", "Notes"],
  "146": ["Exam planner", "Քննության պլանավորում", "Планирование экзамена", "Planificateur d’examen"],
  "147": ["Tools", "Գործիքներ", "Инструменты", "Outils"],
  "149": ["Grades, averages and goals", "Գնահատականներ, միջիններ և նպատակներ", "Оценки, средние баллы и цели", "Notes, moyennes et objectifs"],
  "150": ["YOUR OVERVIEW", "ՔՈ ԱՄՓՈՓ ՊԱՏԿԵՐԸ", "ВАШ ОБЗОР", "VOTRE APERÇU"],
  "151": ["Progress dashboard", "Առաջընթացի վահանակ", "Панель прогресса", "Tableau de progression"],
  "152": ["Updates as you enter your subjects and results.", "Թարմացվում է, երբ լրացնում ես առարկաներդ։", "Обновляется по мере ввода предметов и результатов.", "Se met à jour lorsque vous saisissez vos matières et résultats."],
  "153": ["Overall credit-weighted average", "Ընդհանուր կշռված միջին", "Общий средний балл по кредитам", "Moyenne générale pondérée par crédits"],
  "154": ["Subjects entered", "Լրացված առարկաներ", "Добавленные предметы", "Matières saisies"],
  "155": ["valid entries", "վավեր գրառում", "верных записей", "entrées valides"],
  "156": ["Subjects passed", "Անցողիկ առարկաներ", "Зачтённые предметы", "Matières validées"],
  "157": ["10/20 or compensated", "10/20 կամ կոմպենսացված", "10/20 или компенсировано", "10/20 ou compensée"],
  "158": ["GET STARTED", "ՍԿՍԻՐ ԱՅՍՏԵՂԻՑ", "НАЧНИТЕ ЗДЕСЬ", "COMMENCEZ ICI"],
  "159": ["Choose what you want to do", "Ընտրիր ինչ ես ուզում անել", "Выберите действие", "Choisissez une action"],
  "160": ["Years, blocks, subjects and GPA", "Կուրսեր, բլոկներ, առարկաներ և ՄՈԳ", "Курсы, блоки, предметы и средний балл", "Années, blocs, matières et moyenne"],
  "161": ["Calculate the score needed on the final", "Հաշվիր, թե ինչ միավոր է պետք եզրափակչից", "Рассчитайте необходимый балл на экзамене", "Calculez la note nécessaire à l’examen final"],
  "162": ["Averages, credits and charts", "Միջիններ, կրեդիտներ և գրաֆիկներ", "Средние баллы, кредиты и графики", "Moyennes, crédits et graphiques"],
  "163": ["Course results", "Կուրսերի գնահատականներ", "Результаты по курсам", "Résultats par année"],
  "164": ["Manage your subjects and see which ones have passed.", "Կառավարիր առարկաներդ և հետևիր՝ որ առարկաներն են փակված։", "Управляйте предметами и отслеживайте зачтённые дисциплины.", "Gérez vos matières et suivez celles qui sont validées."],
  "165": ["PASS MARK", "ԱՆՑՈՂԻԿ ՇԵՄ", "ПРОХОДНОЙ ПОРОГ", "SEUIL DE RÉUSSITE"],
  "166": ["Final exam score planner", "Քննությունից անհրաժեշտ միավոր", "Расчёт балла на итоговом экзамене", "Calcul de la note à l’examen final"],
  "167": ["Open gradebook", "Բացել գնահատականները", "Открыть оценки", "Ouvrir les notes"],
  "168": ["Calculate exam score", "Հաշվել քննության միավորը", "Рассчитать балл экзамена", "Calculer la note d’examen"],
  "169": ["Use focused tools without crowding your main dashboard.", "Օգտագործիր առանձին գործիքները՝ առանց հիմնական վահանակը ծանրաբեռնելու։", "Используйте отдельные инструменты, не перегружая главную панель.", "Utilisez les outils séparément, sans surcharger le tableau de bord."],
  "170": ["Calculate what you need on the final exam", "Հաշվել՝ քննությունից քանի՞ միավոր է պետք", "Рассчитать необходимый балл на экзамене", "Calculer la note nécessaire à l’examen final"],
  "171": ["Current coursework grade /20", "Ընթացիկ միավոր՝ մինչև քննությունը /20", "Текущий балл до экзамена /20", "Note actuelle avant l’examen /20"],
  "172": ["Final exam weight (%)", "Եզրափակիչ քննության կշիռը (%)", "Вес итогового экзамена (%)", "Pondération de l’examen final (%)"],
  "173": ["Enter the current grade and final exam weight to calculate the score needed for 10/20.", "Մուտքագրիր ընթացիկ միավորն ու քննության կշիռը՝ 10/20 ստանալու համար անհրաժեշտ գնահատականը հաշվելու նպատակով։", "Введите текущий балл и вес экзамена, чтобы узнать, сколько нужно для 10/20.", "Saisissez la note actuelle et le poids de l’examen pour calculer la note nécessaire pour obtenir 10/20."],
  "174": ["Already secured: even 0/20 on the final keeps the course at 10/20 or above.", "Շեմն արդեն ապահովված է․ նույնիսկ քննությունից 0/20 ստանալու դեպքում վերջնականը կլինի առնվազն 10/20։", "Порог уже обеспечен: даже 0/20 на экзамене оставит итог не ниже 10/20.", "Le seuil est déjà assuré : même avec 0/20 à l’examen, la note finale restera au moins à 10/20."],
  "175": ["You need at least", "Պետք է ստանալ առնվազն", "Необходимо получить не менее", "Vous devez obtenir au moins"],
  "176": ["/20 on the final exam to reach 10/20.", "/20 եզրափակիչ քննությունից՝ 10/20 վերջնական արդյունքի հասնելու համար։", "/20 à l’examen final pour atteindre 10/20.", "/20 à l’examen final pour atteindre 10/20."],
  "177": ["Even 20/20 on the final will not be enough. More coursework points or a different assessment weight are needed.", "Նույնիսկ քննությունից 20/20-ը բավարար չէ․ անհրաժեշտ են ավելի բարձր ընթացիկ միավորներ կամ գնահատման այլ կշիռ։", "Даже 20/20 на экзамене недостаточно. Нужны дополнительные баллы за текущую работу или другой вес экзамена.", "Même 20/20 à l’examen ne suffira pas. Il faut davantage de points en contrôle continu ou une autre pondération."],
  "178": ["Individual pass", "Անհատական անցողիկ", "Индивидуально зачтено", "Validée individuellement"],
  "179": ["Compensated by the surplus in this block", "Փակվում է այս բլոկի այլ առարկաների ավելցուկով", "Компенсировано баллами других предметов этого блока", "Compensée par les points excédentaires de ce bloc"],
  "180": ["Still below 10/20", "Դեռ 10/20-ից ցածր է", "Пока ниже 10/20", "Encore sous 10/20"],
  "181": ["To bring this block to 10/20, this subject needs at least", "Այս բլոկը 10/20 հասցնելու համար այս առարկայից պետք է առնվազն", "Чтобы довести блок до 10/20, по этому предмету нужно не менее", "Pour amener ce bloc à 10/20, cette matière doit obtenir au moins"],
  "182": ["/20 if other results stay unchanged.", "/20, եթե մյուս արդյունքները չփոխվեն։", "/20, si les autres résultats restent inchangés.", "/20 si les autres résultats restent inchangés."],
  "183": ["This subject alone cannot bring the block to 10/20. Other subject results must also improve.", "Միայն այս առարկայի գնահատականը բարձրացնելը բավարար չէ․ պետք է բարելավվեն նաև այլ առարկաների արդյունքները։", "Повышения оценки только по этому предмету недостаточно. Нужно улучшить и другие результаты.", "L’amélioration de cette seule matière ne suffit pas. D’autres résultats doivent également progresser."],
  "184": ["Complete all subjects to check whether the block surplus can compensate this result.", "Լրացրու բլոկի բոլոր առարկաները՝ տեսնելու համար՝ արդյոք մյուսների ավելցուկը կարող է փոխհատուցել այս արդյունքը։", "Заполните все предметы, чтобы проверить, может ли запас баллов компенсировать этот результат.", "Complétez toutes les matières pour vérifier si les points excédentaires peuvent compenser ce résultat."],
  "185": ["Compensation is estimated within the same block using its credit-weighted average. Confirm that this rule applies to your official programme.", "Կոմպենսացիան գնահատվում է նույն բլոկի կրեդիտներով կշռված միջինով։ Պաշտոնական կարգի համապատասխանությունը ճշտիր քո կրթական ծրագրում։", "Компенсация оценивается по среднему с учётом кредитов внутри одного блока. Уточните, действует ли это правило в вашей программе.", "La compensation est estimée dans le même bloc selon la moyenne pondérée par crédits. Vérifiez que cette règle s’applique à votre programme officiel."],
  "186": ["Individual exam target", "Առարկայի քննության թիրախ", "Цель по экзамену для предмета", "Objectif d’examen par matière"],
  "187": ["Exam target", "Քննության թիրախ", "Цель экзамена", "Objectif d’examen"],
  "188": ["Not enough data yet", "Տվյալները դեռ բավարար չեն", "Пока недостаточно данных", "Données encore insuffisantes"]
});


// Weighted gradebook: component grades are entered on the 0–20 scale.
Object.assign(strings, {
  "121": [
    "Choose the subject, then enter each assessment grade (/20). Assessment weights are defined in js/curriculum.js; results are saved in this browser.",
    "Ընտրիր առարկան, ապա լրացրու յուրաքանչյուր գնահատման միավորը (/20)։ Գնահատումների կշիռները սահմանվում են js/curriculum.js ֆայլում, իսկ արդյունքները պահվում են այս բրաուզերում։",
    "Выберите предмет, затем введите балл за каждую оценку (/20). Веса указаны в js/curriculum.js; результаты сохраняются в этом браузере.",
    "Choisissez la matière, puis saisissez chaque note (/20). Les pondérations sont définies dans js/curriculum.js ; les résultats sont enregistrés dans ce navigateur."
  ],
  "123": ["Assessment grade (/20)", "Գնահատման միավոր (/20)", "Оценка (/20)", "Note d’évaluation (/20)"],
  "124": [
    "Enter a valid subject, 1–10 ECTS credits, and assessment grades from 0 to 20. All assessment weights must total 100%.",
    "Լրացրու առարկան, 1–10 ECTS կրեդիտը և 0–20 միջակայքի գնահատականները։ Գնահատումների կշիռների գումարը պետք է լինի 100%։",
    "Укажите предмет, от 1 до 10 кредитов ECTS и оценки от 0 до 20. Сумма весов всех оценок должна составлять 100%.",
    "Saisissez une matière, de 1 à 10 crédits ECTS et des notes de 0 à 20. La somme des pondérations doit être égale à 100 %."
  ],
  "127": ["Block credit-points / pass target", "Բլոկի կրեդիտային միավորներ / անցողիկ շեմ", "Кредитные баллы блока / проходной порог", "Points-crédits du bloc / seuil de réussite"],
  "134": ["Choose a subject (credits and assessment weights are filled automatically)", "Ընտրիր առարկան (կրեդիտներն ու գնահատումների կշիռներն ինքնաշխատ կլրացվեն)", "Выберите предмет (кредиты и веса оценок заполняются автоматически)", "Choisissez une matière (crédits et pondérations remplis automatiquement)"],
  "139": [
    "Pass target: 10/20. A block needs total ECTS credits × 10 credit-points to pass.",
    "Անցողիկ շեմը՝ 10/20։ Բլոկն անցնելու համար անհրաժեշտ է բլոկի ընդհանուր ECTS կրեդիտները բազմապատկել 10-ով։",
    "Проходной порог: 10/20. Для зачёта блока нужно общее число кредитов ECTS × 10 кредитных баллов.",
    "Seuil de réussite : 10/20. Le bloc doit atteindre le total des crédits ECTS × 10 points-crédits."
  ],
  "142": ["The 40% / 60% weights are examples. Use the weights in your course syllabus.", "40% / 60% կշիռներն օրինակ են։ Օգտագործիր առարկայի սիլաբուսում նշված կշիռները։", "Веса 40% / 60% приведены для примера. Используйте веса из программы предмета.", "Les pondérations 40 % / 60 % sont des exemples. Utilisez celles de votre syllabus."],
  "185": [
    "A subject below 10/20 can be compensated by surplus credit-points from another subject in the same completed block, if the official programme permits it.",
    "10/20-ից ցածր առարկան կարող է փակվել նույն ավարտված բլոկի մեկ այլ առարկայի ավելցուկային կրեդիտային միավորներով, եթե դա թույլատրվում է պաշտոնական ծրագրով։",
    "Предмет с результатом ниже 10/20 может быть компенсирован излишком кредитных баллов другого предмета в том же заполненном блоке, если это разрешено официальной программой.",
    "Une matière sous 10/20 peut être compensée par l’excédent de points-crédits d’une autre matière du même bloc complet, si le programme officiel l’autorise."
  ],
  "187": ["Assessment grades", "Գնահատումների գնահատականներ", "Оценки по компонентам", "Notes des évaluations"],
  "189": ["Coursework / midterm", "Ընթացիկ / միջանկյալ գնահատում", "Текущая работа / промежуточный контроль", "Contrôle continu / mi-semestre"],
  "190": ["Final exam", "Եզրափակիչ քննություն", "Итоговый экзамен", "Examen final"],
  "191": ["Average needed across remaining assessments:", "Մնացած գնահատումներից անհրաժեշտ միջինը՝", "Необходимый средний балл по оставшимся оценкам:", "Moyenne nécessaire sur les évaluations restantes :"],
  "192": ["Not passed — short by", "Չի անցել․ պակասում է", "Не пройдено — не хватает", "Non validé — il manque"],
  "193": ["credit-points.", "կրեդիտային միավոր։", "кредитных баллов.", "points-crédits."],
  "194": ["Credit-points earned", "Հավաքած կրեդիտային միավորներ", "Набранные кредитные баллы", "Points-crédits obtenus"],
  "195": ["Weight", "Կշիռ", "Вес", "Pondération"],
  "196": ["Choose a subject or select manual entry", "Ընտրիր առարկան կամ ընտրիր ձեռքով լրացումը", "Выберите предмет или ручной ввод", "Choisissez une matière ou la saisie manuelle"],
  "197": ["/20 weighted subject result", "/20 առարկայի կշռված արդյունք", "/20 взвешенный результат по предмету", "/20 résultat pondéré de la matière"],
  "198": ["Points needed on remaining assessments", "Մնացած գնահատումներից անհրաժեշտ միավորներ", "Баллы, необходимые за оставшиеся оценки", "Points nécessaires sur les évaluations restantes"],
  "199": ["Current average", "Ընթացիկ միջին", "Текущий средний балл", "Moyenne actuelle"],
  "200": ["Weighted average needed on the remaining work to reach 10/20.", "Մնացած գնահատումներից անհրաժեշտ կշռված միջինը՝ 10/20-ի համար։", "Средневзвешенный балл за оставшиеся оценки для результата 10/20.", "Moyenne pondérée à obtenir sur les épreuves restantes pour atteindre 10/20."],
  "201": ["Needed on the remaining work", "Մնացածից անհրաժեշտ միավոր", "Нужно за оставшиеся оценки", "Note nécessaire sur le reste"],
  "203": ["By assessment", "Ըստ գնահատումների", "По оценкам", "Par évaluation"],
  "204": ["GPA from final grades", "ՄՈԳ՝ ըստ վերջնականների", "Средний балл по итоговым оценкам", "Moyenne des notes finales"]
});

Object.assign(strings, {
  '102': ['Master 1','Մագիստրատուրա 1','Магистратура 1','Master 1'],
  '103': ['Master 2','Մագիստրատուրա 2','Магистратура 2','Master 2'],
  '115': ['Gradebook','Գնահատականների մատյան','Журнал оценок','Carnet de notes'],
  '121': ['Choose a subject and enter its grades.','Ընտրիր առարկան ու մուտքագրիր գնահատականները։','Выберите предмет и введите оценки.','Choisissez la matière et saisissez vos notes.'],
  '141': ['Course names and ECTS follow the available study plans.','Առարկաներն ու կրեդիտները վերցված են հասանելի ուսումնական պլաններից։','Названия и кредиты взяты из доступных учебных планов.','Les matières et crédits suivent les maquettes disponibles.'],
  '142': ['Check your syllabus for assessment weights.','Գնահատման կշիռները ճշտիր առարկայի սիլաբուսով։','Сверьте веса оценок с программой дисциплины.','Vérifiez les coefficients dans votre syllabus.'],
  '205': ['Final grade (/20)','Վերջնական գնահատական (/20)','Итоговая оценка (/20)','Note finale (/20)'],
  '206': ['Final grade entry','Մուտքագրիր վերջնական գնահատականը','Ввод итоговой оценки','Saisie de la note finale'],
  '207': ['No course list is available for this year. Check Academic desk for the study plan.','Այս կուրսի առարկաների ցանկը հասանելի չէ։ Պլանը փնտրիր «Ուսումնական մասում»։','Список предметов для этого курса недоступен. Проверьте учебный раздел.','La liste des matières est indisponible pour cette année. Consultez la rubrique Scolarité.'],
  '208': ['Study plan ↗','Ուսումնական պլան ↗','Учебный план ↗','Maquette ↗'],
  '210': ['Target grade','Թիրախային գնահատական','Целевая оценка','Note cible'],
  '211': ['Plan by subject','Պլանավորում ըստ առարկայի','План по предмету','Objectif par matière'],
  '212': ['Choose a subject and enter your marks and their weights.','Ընտրիր առարկան ու լրացրու գնահատականներն իրենց կշիռներով։','Выберите предмет и введите оценки и их веса.','Choisissez la matière et saisissez vos notes et leurs coefficients.'],
  '213': ['Average needed on remaining assessments.','Մնացած գնահատումներից անհրաժեշտ միջինը։','Средний балл, нужный за оставшиеся работы.','Moyenne requise sur les évaluations restantes.'],
  '214': ['Enter only the electives you take.','Լրացրու միայն քո ընտրած կամընտրականները։','Вводите оценки только по выбранным дисциплинам.','Renseignez uniquement vos options.'],
  '215': ['Track','Ուղղություն','Направление','Parcours'],
  '216': ['Private and comparative law','Մասնավոր և համեմատական իրավունք','Частное и сравнительное право','Droit privé et comparé'],
  '217': ['Public and criminal law','Հանրային և քրեական իրավունք','Публичное и уголовное право','Droit public et pénal'],
  '218': ['Final grade entered in the workbook','Մատյանում լրացված վերջնական գնահատական','Итоговая оценка из журнала','Note finale saisie dans le carnet'],
  '219': ['Use assessment grades','Հաշվել ըստ գնահատումների','Рассчитать по отдельным оценкам','Calculer à partir des évaluations'],
  '220': ['Elective','Կամընտրական','По выбору','Option'],
  '222': ['Average so far','Ընթացիկ ՄՈԳ','Текущая средняя','Moyenne provisoire'],
  '223': ['From assessment grades','Ըստ առանձին գնահատումների','По отдельным оценкам','D’après les évaluations']
});

Object.assign(strings, {
  224: ['Log in', 'Մուտք', 'Войти', 'Connexion'],
  225: ['Sign in to open your student workspace.', 'Մուտք գործիր քո ուսանողական էջը։', 'Войдите в свой студенческий кабинет.', 'Connectez-vous à votre espace étudiant.'],
  226: ['Email', 'Էլ․ հասցե', 'Электронная почта', 'Adresse e-mail'],
  227: ['Password', 'Գաղտնաբառ', 'Пароль', 'Mot de passe'],
  228: ['Forgot your password?', 'Մոռացե՞լ ես գաղտնաբառը', 'Забыли пароль?', 'Mot de passe oublié ?'],
  230: ['Create an account', 'Գրանցվել', 'Создать аккаунт', 'Créer un compte'],
  231: ['Use your email to create a student account.', 'Օգտագործիր էլ․ հասցեդ՝ ուսանողական հաշիվ ստեղծելու համար։', 'Создайте студенческий аккаунт с помощью электронной почты.', 'Utilisez votre adresse e-mail pour créer un compte étudiant.'],
  232: ['At least 8 characters.', 'Առնվազն 8 նիշ։', 'Не менее 8 символов.', '8 caractères minimum.'],
  233: ['Confirm password', 'Կրկնիր գաղտնաբառը', 'Повторите пароль', 'Confirmer le mot de passe'],
  234: ['Already have an account?', 'Արդեն հաշիվ ունե՞ս։', 'Уже есть аккаунт?', 'Vous avez déjà un compte ?'],
  235: ['Reset your password', 'Գաղտնաբառի վերականգնում', 'Восстановление пароля', 'Réinitialiser le mot de passe'],
  236: ['Enter your email and recovery code to set a new password.', 'Նոր գաղտնաբառ սահմանելու համար գրիր էլ․ հասցեդ և վերականգնման կոդը։', 'Укажите электронную почту и код восстановления, чтобы задать новый пароль.', 'Saisissez votre adresse e-mail et votre code de récupération pour choisir un nouveau mot de passe.'],
  237: ['Recovery code', 'Վերականգնման կոդ', 'Код восстановления', 'Code de récupération'],
  238: ['New password', 'Նոր գաղտնաբառ', 'Новый пароль', 'Nouveau mot de passe'],
  239: ['Change password', 'Փոխել գաղտնաբառը', 'Изменить пароль', 'Modifier le mot de passe'],
  240: ['Back to log in', 'Վերադառնալ մուտքի էջ', 'Вернуться ко входу', 'Retour à la connexion'],
  241: ['Log out', 'Դուրս գալ', 'Выйти', 'Déconnexion'],
  243: ['Save your recovery code', 'Պահիր վերականգնման կոդը', 'Сохраните код восстановления', 'Enregistrez votre code'],
  244: ['Copy', 'Պատճենել', 'Копировать', 'Copier'],
  245: ['Continue to log in', 'Անցնել մուտքի էջ', 'Перейти ко входу', 'Continuer vers la connexion'],
  246: ['Keep this code somewhere safe. You’ll need it if you forget your password.', 'Կոդը պահիր ապահով տեղում։ Այն պետք կգա, եթե մոռանաս գաղտնաբառդ։', 'Храните код в надёжном месте. Он понадобится, если вы забудете пароль.', 'Gardez ce code en lieu sûr pour pouvoir réinitialiser votre mot de passe.'],
  247: ['The passwords do not match.', 'Գաղտնաբառերը չեն համընկնում։', 'Пароли не совпадают.', 'Les mots de passe ne correspondent pas.'],
  248: ['Check your email and password and try again.', 'Ստուգիր էլ․ հասցեդ ու գաղտնաբառդ և նորից փորձիր։', 'Проверьте почту и пароль и попробуйте ещё раз.', 'Vérifiez votre adresse e-mail et votre mot de passe, puis réessayez.'],
  249: ['Could not complete the request. Open Élan in a browser that allows local storage.', 'Գործողությունը չհաջողվեց։ Բացիր Élan-ը տեղային պահպանում թույլ տվող դիտարկիչում։', 'Не удалось выполнить запрос. Откройте Élan в браузере, который разрешает локальное хранение.', 'La demande a échoué. Ouvrez Élan dans un navigateur qui autorise le stockage local.'],
  250: ['Show password', 'Ցույց տալ գաղտնաբառը', 'Показать пароль', 'Afficher le mot de passe'],
  251: ['Hide password', 'Թաքցնել գաղտնաբառը', 'Скрыть пароль', 'Masquer le mot de passe'],
  252: ['Recovery code copied.', 'Վերականգնման կոդը պատճենվեց։', 'Код восстановления скопирован.', 'Code de récupération copié.'],
  253: ['Recovery code selected. Copy and save it.', 'Կոդը նշված է։ Պատճենիր և պահիր այն։', 'Код выделен. Скопируйте и сохраните его.', 'Code sélectionné. Copiez-le et enregistrez-le.'],
  254: ['This email is already registered in this browser.', 'Այս էլ․ հասցեով արդեն գրանցվել են այս դիտարկիչում։', 'Эта почта уже зарегистрирована в этом браузере.', 'Cette adresse est déjà inscrite dans ce navigateur.'],
  255: ['Check your email and recovery code and try again.', 'Ստուգիր էլ․ հասցեդ ու վերականգնման կոդը և նորից փորձիր։', 'Проверьте почту и код восстановления и попробуйте ещё раз.', 'Vérifiez votre adresse e-mail et votre code de récupération, puis réessayez.'],
});

Object.assign(strings, {
  256: ['Fill in all fields.', 'Լրացրու բոլոր դաշտերը։', 'Заполните все поля.', 'Remplissez tous les champs.'],
  257: ['Enter a valid email address.', 'Գրիր վավեր էլ․ հասցե։', 'Введите действительный адрес электронной почты.', 'Saisissez une adresse e-mail valide.'],
  258: ['Use a password with 8 to 128 characters.', 'Գաղտնաբառը պետք է լինի 8-ից 128 նիշ։', 'Используйте пароль длиной от 8 до 128 символов.', 'Utilisez un mot de passe de 8 à 128 caractères.'],
  259: ['Open Élan over HTTPS or extract the ZIP and open index.html in your browser.', 'Բացիր Élan-ը HTTPS հասցեով կամ ZIP-ից հանիր բոլոր ֆայլերը և դիտարկիչում բացիր index.html-ը։', 'Откройте Élan по HTTPS или распакуйте ZIP и откройте index.html в браузере.', 'Ouvrez Élan en HTTPS ou extrayez le ZIP et ouvrez index.html dans votre navigateur.'],
  260: ['This email has no account in this browser. Choose Create an account first.', 'Այս դիտարկիչում այդ էլ․ հասցեով հաշիվ չկա։ Սկզբում սեղմիր «Գրանցվել»։', 'В этом браузере нет аккаунта с этой почтой. Сначала нажмите «Создать аккаунт».', 'Cette adresse n’a pas de compte dans ce navigateur. Choisissez d’abord « Créer un compte ».'],
  261: ['One moment…', 'Մի պահ…', 'Подождите…', 'Un instant…'],
  262: ['Choose a faculty', 'Ընտրիր ֆակուլտետը', 'Выберите факультет', 'Choisissez une faculté'],
  263: ['Choose an academic year', 'Ընտրիր կուրսը', 'Выберите курс', 'Choisissez une année d’études'],
});

Object.assign(strings, {
  264: ['Account', 'Հաշիվ', 'Аккаунт', 'Compte'],
  265: ['This account stays in this browser. Keep your recovery code.', 'Հաշիվը պահվում է այս բրաուզերում։ Պահիր վերականգնման կոդը։', 'Аккаунт хранится в этом браузере. Сохраните код восстановления.', 'Le compte est enregistré dans ce navigateur. Conservez votre code de récupération.'],
  266: ['Close', 'Փակել', 'Закрыть', 'Fermer'],
});

Object.assign(strings, {
  267: ['At least one uppercase letter', 'Առնվազն մեկ մեծատառ', 'Хотя бы одна заглавная буква', 'Au moins une majuscule'],
  268: ['At least 8 characters', 'Առնվազն 8 նիշ', 'Не менее 8 символов', 'Au moins 8 caractères'],
  269: ['At least one digit', 'Առնվազն մեկ թիվ', 'Хотя бы одна цифра', 'Au moins un chiffre'],
  270: ['Met', 'Կատարված է', 'Выполнено', 'Respecté'],
  271: ['Not yet met', 'Դեռ կատարված չէ', 'Пока не выполнено', 'Non respecté'],
  272: ['Check the password requirements.', 'Ստուգիր գաղտնաբառի պայմանները։', 'Проверьте требования к паролю.', 'Vérifiez les critères du mot de passe.'],
});

strings[273] = ['Sign in to open the academic desk.', 'Մուտք գործիր՝ «Ուսումնական մաս»-ը բացելու համար։', 'Войдите, чтобы открыть учебный раздел.', 'Connectez-vous pour ouvrir la scolarité.'];

Object.assign(strings, {
  274: ['Name or email', 'Անուն կամ էլ․ հասցե', 'Имя или эл. почта', 'Nom ou e-mail'],
  275: ['Name', 'Անուն', 'Имя', 'Nom'],
  276: ['Several accounts use this name. Sign in with your email.', 'Այս անունով մի քանի հաշիվ կա։ Մուտք գործիր էլ․ հասցեով։', 'Это имя используется в нескольких аккаунтах. Войдите по эл. почте.', 'Plusieurs comptes portent ce nom. Connectez-vous par e-mail.'],
  277: ['Enter your name without an @ sign.', 'Մուտքագրիր անունդ՝ առանց @ նշանի։', 'Введите имя без символа @.', 'Saisissez votre nom sans le signe @.'],
});

Object.assign(strings, {
  278: ['Student profile', 'Անձնական էջ', 'Личный кабинет', 'Espace personnel'],
  279: ['Open my profile', 'Անցնել անձնական էջ', 'Открыть личный кабинет', 'Ouvrir mon espace'],
  280: ['Course grades', 'Կուրսի գնահատականները', 'Оценки за курс', 'Notes de l’année'],
  281: ['No grades saved yet.', 'Դեռ գնահատական չկա։', 'Пока нет сохранённых оценок.', 'Aucune note enregistrée.'],
  282: ['Reset password', 'Վերականգնել գաղտնաբառը', 'Сбросить пароль', 'Réinitialiser le mot de passe'],
});
;

/* Academic documents */
const bundledAcademicFiles = false;
const academicDocuments = [
  {
    "id": 0,
    "name": "Maquettes_Finances_2026-2027",
    "category": "plans",
    "faculty": "finance",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Finances_2026-2027.pdf"
  },
  {
    "id": 1,
    "name": "Maquettes_Finances_rectif_2026-2027",
    "category": "plans",
    "faculty": "finance",
    "year": "",
    "week": "",
    "corrected": true,
    "url": "moodle-files/01_Curricula/Maquettes_Finances_rectif_2026-2027.pdf"
  },
  {
    "id": 2,
    "name": "Maquettes_Gestion_2026-2027",
    "category": "plans",
    "faculty": "management",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Gestion_2026-2027.pdf"
  },
  {
    "id": 3,
    "name": "Maquettes_Gestion_rectif_2026-2027",
    "category": "plans",
    "faculty": "management",
    "year": "",
    "week": "",
    "corrected": true,
    "url": "moodle-files/01_Curricula/Maquettes_Gestion_rectif_2026-2027.pdf"
  },
  {
    "id": 4,
    "name": "Maquettes_IMA_2026-2027",
    "category": "plans",
    "faculty": "informatics",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_IMA_2026-2027.pdf"
  },
  {
    "id": 5,
    "name": "Maquettes_Licence_Droit_2026-2027",
    "category": "plans",
    "faculty": "law",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Licence_Droit_2026-2027.pdf"
  },
  {
    "id": 6,
    "name": "Maquettes_Licence_Droit_2026-2030",
    "category": "plans",
    "faculty": "law",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Licence_Droit_2026-2030.pdf"
  },
  {
    "id": 7,
    "name": "Maquettes_Marketing_2026-2027",
    "category": "plans",
    "faculty": "marketing",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Marketing_2026-2027.pdf"
  },
  {
    "id": 8,
    "name": "Maquettes_Master 1,2_Droit_IntI PRIVE_2026-2027",
    "category": "plans",
    "faculty": "law",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Master%201%2C2_Droit_IntI%20PRIVE_2026-2027.pdf"
  },
  {
    "id": 9,
    "name": "Maquettes_Master 1,2_Droit_IntI PUBLIC et PENAL",
    "category": "plans",
    "faculty": "law",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/01_Curricula/Maquettes_Master%201%2C2_Droit_IntI%20PUBLIC%20et%20PENAL.pdf"
  },
  {
    "id": 10,
    "name": "Régime des études et examens_2026-2027_Lyon 3",
    "category": "rules",
    "faculty": "all",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/02_Exam_rules/R%C3%A9gime%20des%20%C3%A9tudes%20et%20examens_2026-2027_Lyon%203.pdf"
  },
  {
    "id": 11,
    "name": "Régime des études et examens_2026-2027_Toulouse",
    "category": "rules",
    "faculty": "informatics",
    "year": "",
    "week": "",
    "corrected": false,
    "url": "moodle-files/02_Exam_rules/R%C3%A9gime%20des%20%C3%A9tudes%20et%20examens_2026-2027_Toulouse.pdf"
  },
  {
    "id": 12,
    "name": "Coefficients_2026-2027_Marketing 2_rectif",
    "category": "weights",
    "faculty": "marketing",
    "year": "2",
    "week": "",
    "corrected": true,
    "url": "moodle-files/03_Assessment_weights/Coefficients_2026-2027_Marketing%202_rectif.pdf"
  },
  {
    "id": 13,
    "name": "Droit 1",
    "category": "weights",
    "faculty": "law",
    "year": "1",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Droit%201.pdf"
  },
  {
    "id": 14,
    "name": "Droit 2",
    "category": "weights",
    "faculty": "law",
    "year": "2",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Droit%202.pdf"
  },
  {
    "id": 15,
    "name": "Finances 1",
    "category": "weights",
    "faculty": "finance",
    "year": "1",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Finances%201.pdf"
  },
  {
    "id": 16,
    "name": "Finances 2",
    "category": "weights",
    "faculty": "finance",
    "year": "2",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Finances%202.pdf"
  },
  {
    "id": 17,
    "name": "Gestion 1",
    "category": "weights",
    "faculty": "management",
    "year": "1",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Gestion%201.pdf"
  },
  {
    "id": 18,
    "name": "Gestion 2",
    "category": "weights",
    "faculty": "management",
    "year": "2",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Gestion%202.pdf"
  },
  {
    "id": 19,
    "name": "IMA 1",
    "category": "weights",
    "faculty": "informatics",
    "year": "1",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/IMA%201.pdf"
  },
  {
    "id": 20,
    "name": "IMA 2",
    "category": "weights",
    "faculty": "informatics",
    "year": "2",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/IMA%202.pdf"
  },
  {
    "id": 21,
    "name": "Marketing 1",
    "category": "weights",
    "faculty": "marketing",
    "year": "1",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Marketing%201.pdf"
  },
  {
    "id": 22,
    "name": "Marketing 2",
    "category": "weights",
    "faculty": "marketing",
    "year": "2",
    "week": "",
    "corrected": false,
    "url": "moodle-files/03_Assessment_weights/Marketing%202.pdf"
  },
  {
    "id": 23,
    "name": "1_01.09.2026-05.09.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "01.09.2026-05.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/01.09.2026-05.09.2026/1_01.09.2026-05.09.2026.pdf"
  },
  {
    "id": 24,
    "name": "2_01.09.2026-05.09.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "01.09.2026-05.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/01.09.2026-05.09.2026/2_01.09.2026-05.09.2026.pdf"
  },
  {
    "id": 25,
    "name": "3_01.09.2026-05.09.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "01.09.2026-05.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/01.09.2026-05.09.2026/3_01.09.2026-05.09.2026.pdf"
  },
  {
    "id": 26,
    "name": "4_01.09.2026-05.09.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "01.09.2026-05.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/01.09.2026-05.09.2026/4_01.09.2026-05.09.2026.pdf"
  },
  {
    "id": 27,
    "name": "5_01.09.2026-05.09.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "01.09.2026-05.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/01.09.2026-05.09.2026/5_01.09.2026-05.09.2026.pdf"
  },
  {
    "id": 28,
    "name": "6_01.09.2026-05.09.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "01.09.2026-05.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/01.09.2026-05.09.2026/6_01.09.2026-05.09.2026.pdf"
  },
  {
    "id": 29,
    "name": "1_02.11.2026-07.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "02.11.2026-07.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/02.11.2026-07.11.2026/1_02.11.2026-07.11.2026.pdf"
  },
  {
    "id": 30,
    "name": "2_02.11.2026-07.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "02.11.2026-07.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/02.11.2026-07.11.2026/2_02.11.2026-07.11.2026.pdf"
  },
  {
    "id": 31,
    "name": "3_02.11.2026-07.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "02.11.2026-07.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/02.11.2026-07.11.2026/3_02.11.2026-07.11.2026.pdf"
  },
  {
    "id": 32,
    "name": "4_02.11.2026-07.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "02.11.2026-07.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/02.11.2026-07.11.2026/4_02.11.2026-07.11.2026.pdf"
  },
  {
    "id": 33,
    "name": "5_02.11.2026-07.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "02.11.2026-07.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/02.11.2026-07.11.2026/5_02.11.2026-07.11.2026.pdf"
  },
  {
    "id": 34,
    "name": "6_02.11.2026-07.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "02.11.2026-07.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/02.11.2026-07.11.2026/6_02.11.2026-07.11.2026.pdf"
  },
  {
    "id": 35,
    "name": "1_05.10.2026-10.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "05.10.2026-10.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/05.10.2026-10.10.2026/1_05.10.2026-10.10.2026.pdf"
  },
  {
    "id": 36,
    "name": "2_05.10.2026-10.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "05.10.2026-10.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/05.10.2026-10.10.2026/2_05.10.2026-10.10.2026.pdf"
  },
  {
    "id": 37,
    "name": "3_05.10.2026-10.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "05.10.2026-10.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/05.10.2026-10.10.2026/3_05.10.2026-10.10.2026.pdf"
  },
  {
    "id": 38,
    "name": "4_05.10.2026-10.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "05.10.2026-10.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/05.10.2026-10.10.2026/4_05.10.2026-10.10.2026.pdf"
  },
  {
    "id": 39,
    "name": "5_05.10.2026-10.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "05.10.2026-10.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/05.10.2026-10.10.2026/5_05.10.2026-10.10.2026.pdf"
  },
  {
    "id": 40,
    "name": "6_05.10.2026-10.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "05.10.2026-10.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/05.10.2026-10.10.2026/6_05.10.2026-10.10.2026.pdf"
  },
  {
    "id": 41,
    "name": "Annee1_07.09.26-12.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "07.09.2026-12.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.09.2026-12.09.2026/Annee1_07.09.26-12.09.26.pdf"
  },
  {
    "id": 42,
    "name": "Annee2_07.09.26-12.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "07.09.2026-12.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.09.2026-12.09.2026/Annee2_07.09.26-12.09.26.pdf"
  },
  {
    "id": 43,
    "name": "Annee3_07.09.26-12.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "07.09.2026-12.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.09.2026-12.09.2026/Annee3_07.09.26-12.09.26.pdf"
  },
  {
    "id": 44,
    "name": "Annee4_07.09.26-12.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "07.09.2026-12.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.09.2026-12.09.2026/Annee4_07.09.26-12.09.26.pdf"
  },
  {
    "id": 45,
    "name": "Master1_07.09.26-12.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "07.09.2026-12.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.09.2026-12.09.2026/Master1_07.09.26-12.09.26.pdf"
  },
  {
    "id": 46,
    "name": "Master2_07.09.26-12.09-26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "07.09.2026-12.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.09.2026-12.09.2026/Master2_07.09.26-12.09-26.pdf"
  },
  {
    "id": 47,
    "name": "1_07.12.26-12.12.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "07.12.2026-12.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.12.2026-12.12.2026/1_07.12.26-12.12.26.pdf"
  },
  {
    "id": 48,
    "name": "2_07.12.26-12.12.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "07.12.2026-12.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.12.2026-12.12.2026/2_07.12.26-12.12.26.pdf"
  },
  {
    "id": 49,
    "name": "3_07.12.26-12.12.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "07.12.2026-12.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.12.2026-12.12.2026/3_07.12.26-12.12.26.pdf"
  },
  {
    "id": 50,
    "name": "5_07.12.26-12.12.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "07.12.2026-12.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.12.2026-12.12.2026/5_07.12.26-12.12.26.pdf"
  },
  {
    "id": 51,
    "name": "6_07.12.26-12.12.26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "07.12.2026-12.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.12.2026-12.12.2026/6_07.12.26-12.12.26.pdf"
  },
  {
    "id": 52,
    "name": "IMA4_07.12.2026-12.12.26",
    "category": "schedule",
    "faculty": "informatics",
    "year": "4",
    "week": "07.12.2026-12.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/07.12.2026-12.12.2026/IMA4_07.12.2026-12.12.26.pdf"
  },
  {
    "id": 53,
    "name": "1_09.11.2026-14.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "09.11.2026-14.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/09.11.2026-14.11.2026/1_09.11.2026-14.11.26.pdf"
  },
  {
    "id": 54,
    "name": "2_09.11.2026-14.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "09.11.2026-14.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/09.11.2026-14.11.2026/2_09.11.2026-14.11.26.pdf"
  },
  {
    "id": 55,
    "name": "3_09.11.2026-14.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "09.11.2026-14.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/09.11.2026-14.11.2026/3_09.11.2026-14.11.26.pdf"
  },
  {
    "id": 56,
    "name": "4_09.11.2026-14.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "09.11.2026-14.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/09.11.2026-14.11.2026/4_09.11.2026-14.11.26.pdf"
  },
  {
    "id": 57,
    "name": "5_09.11.2026-14.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "09.11.2026-14.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/09.11.2026-14.11.2026/5_09.11.2026-14.11.26.pdf"
  },
  {
    "id": 58,
    "name": "6_09.11.2026-14.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "09.11.2026-14.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/09.11.2026-14.11.2026/6_09.11.2026-14.11.26.pdf"
  },
  {
    "id": 59,
    "name": "1_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/15.10.2026/1_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 60,
    "name": "2_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/15.10.2026/2_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 61,
    "name": "3_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/15.10.2026/3_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 62,
    "name": "4_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/15.10.2026/4_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 63,
    "name": "5_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/15.10.2026/5_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 64,
    "name": "6_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/15.10.2026/6_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 65,
    "name": "1_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/1_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 66,
    "name": "2_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/2_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 67,
    "name": "3_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/3_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 68,
    "name": "4_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/4_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 69,
    "name": "5_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/5_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 70,
    "name": "6_12.10.2026-17.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "12.10.2026-17.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/12.10.2026-17.10.2026/6_12.10.2026-17.10.2026.pdf"
  },
  {
    "id": 71,
    "name": "1_14.09.26-19.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "14.09.2026-19.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/14.09.2026-19.09.2026/1_14.09.26-19.09.26.pdf"
  },
  {
    "id": 72,
    "name": "2_14.09.26-19.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "14.09.2026-19.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/14.09.2026-19.09.2026/2_14.09.26-19.09.26.pdf"
  },
  {
    "id": 73,
    "name": "3_14.09.26-19.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "14.09.2026-19.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/14.09.2026-19.09.2026/3_14.09.26-19.09.26.pdf"
  },
  {
    "id": 74,
    "name": "4_14.09.26-19.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "14.09.2026-19.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/14.09.2026-19.09.2026/4_14.09.26-19.09.26.pdf"
  },
  {
    "id": 75,
    "name": "Master 1_14.09.26-19.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "14.09.2026-19.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/14.09.2026-19.09.2026/Master%201_14.09.26-19.09.26.pdf"
  },
  {
    "id": 76,
    "name": "Master 2_14.09.26-19.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "14.09.2026-19.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/14.09.2026-19.09.2026/Master%202_14.09.26-19.09.26.pdf"
  },
  {
    "id": 77,
    "name": "1_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/1_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 78,
    "name": "2_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/2_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 79,
    "name": "3_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/3_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 80,
    "name": "4_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/4_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 81,
    "name": "5_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/5_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 82,
    "name": "6_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/6_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 83,
    "name": "PREMS_16.11.2026-21.11.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "",
    "week": "16.11.2026-21.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/16.11.2026-21.11.2026/PREMS_16.11.2026-21.11.2026.pdf"
  },
  {
    "id": 84,
    "name": "1_19.10.2026-24.10.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "19.10.2026-24.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/19.10.2026-24.10.2026/1_19.10.2026-24.10.26.pdf"
  },
  {
    "id": 85,
    "name": "2_19.10.2026-24.10.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "19.10.2026-24.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/19.10.2026-24.10.2026/2_19.10.2026-24.10.26.pdf"
  },
  {
    "id": 86,
    "name": "3_19.10.2026-24.10.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "19.10.2026-24.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/19.10.2026-24.10.2026/3_19.10.2026-24.10.26.pdf"
  },
  {
    "id": 87,
    "name": "4_19.10.2026-24.10.26",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "19.10.2026-24.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/19.10.2026-24.10.2026/4_19.10.2026-24.10.26.pdf"
  },
  {
    "id": 88,
    "name": "5_19.10.2026-24.10.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "19.10.2026-24.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/19.10.2026-24.10.2026/5_19.10.2026-24.10.26.pdf"
  },
  {
    "id": 89,
    "name": "6_19.10.2026-24.10.26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "19.10.2026-24.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/19.10.2026-24.10.2026/6_19.10.2026-24.10.26.pdf"
  },
  {
    "id": 90,
    "name": "1_21.09.26-26.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "21.09.2026-26.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/21.09.2026-26.09.2026/1_21.09.26-26.09.26.pdf"
  },
  {
    "id": 91,
    "name": "2_21.09.26-26.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "21.09.2026-26.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/21.09.2026-26.09.2026/2_21.09.26-26.09.26.pdf"
  },
  {
    "id": 92,
    "name": "3_21.09.26-26.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "21.09.2026-26.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/21.09.2026-26.09.2026/3_21.09.26-26.09.26.pdf"
  },
  {
    "id": 93,
    "name": "4_21.09.26-26.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "21.09.2026-26.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/21.09.2026-26.09.2026/4_21.09.26-26.09.26.pdf"
  },
  {
    "id": 94,
    "name": "5_21.09.26-26.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "21.09.2026-26.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/21.09.2026-26.09.2026/5_21.09.26-26.09.26.pdf"
  },
  {
    "id": 95,
    "name": "6_21.09.26-26.09.26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "21.09.2026-26.09.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/21.09.2026-26.09.2026/6_21.09.26-26.09.26.pdf"
  },
  {
    "id": 96,
    "name": "1_23.11.26-28.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "23.11.2026-28.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/23.11.2026-28.11.2026/1_23.11.26-28.11.26.pdf"
  },
  {
    "id": 97,
    "name": "2_23.11.26-28.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "23.11.2026-28.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/23.11.2026-28.11.2026/2_23.11.26-28.11.26.pdf"
  },
  {
    "id": 98,
    "name": "3_23.11.26-28.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "23.11.2026-28.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/23.11.2026-28.11.2026/3_23.11.26-28.11.26.pdf"
  },
  {
    "id": 99,
    "name": "4_23.11.26-28.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "23.11.2026-28.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/23.11.2026-28.11.2026/4_23.11.26-28.11.26.pdf"
  },
  {
    "id": 100,
    "name": "5_23.11.26-28.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "23.11.2026-28.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/23.11.2026-28.11.2026/5_23.11.26-28.11.26.pdf"
  },
  {
    "id": 101,
    "name": "6_23.11.26-28.11.26",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "23.11.2026-28.11.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/23.11.2026-28.11.2026/6_23.11.26-28.11.26.pdf"
  },
  {
    "id": 102,
    "name": "1_26.10.2026-31.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "26.10.2026-31.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/26.10.2026-31.10.2026/1_26.10.2026-31.10.2026.pdf"
  },
  {
    "id": 103,
    "name": "2_26.10.2026-31.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "26.10.2026-31.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/26.10.2026-31.10.2026/2_26.10.2026-31.10.2026.pdf"
  },
  {
    "id": 104,
    "name": "3_26.10.2026-31.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "26.10.2026-31.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/26.10.2026-31.10.2026/3_26.10.2026-31.10.2026.pdf"
  },
  {
    "id": 105,
    "name": "4_26.10.2026-31.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "26.10.2026-31.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/26.10.2026-31.10.2026/4_26.10.2026-31.10.2026.pdf"
  },
  {
    "id": 106,
    "name": "5_26.10.2026-31.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "26.10.2026-31.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/26.10.2026-31.10.2026/5_26.10.2026-31.10.2026.pdf"
  },
  {
    "id": 107,
    "name": "6_26.10.2026-31.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "26.10.2026-31.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/26.10.2026-31.10.2026/6_26.10.2026-31.10.2026.pdf"
  },
  {
    "id": 108,
    "name": "1_28.09.2026-03.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "28.09.2026-03.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/1_28.09.2026-03.10.2026.pdf"
  },
  {
    "id": 109,
    "name": "2_28.09.2026-03.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "28.09.2026-03.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/2_28.09.2026-03.10.2026.pdf"
  },
  {
    "id": 110,
    "name": "3_28.09.2026-03.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "28.09.2026-03.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/3_28.09.2026-03.10.2026.pdf"
  },
  {
    "id": 111,
    "name": "4_28.09.2026-03.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "28.09.2026-03.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/4_28.09.2026-03.10.2026.pdf"
  },
  {
    "id": 112,
    "name": "4_28.09.2026-03.10.2026_rectif",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "28.09.2026-03.10.2026",
    "corrected": true,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/4_28.09.2026-03.10.2026_rectif.pdf"
  },
  {
    "id": 113,
    "name": "5_28.09.2026-03.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "28.09.2026-03.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/5_28.09.2026-03.10.2026.pdf"
  },
  {
    "id": 114,
    "name": "6_28.09.2026-03.10.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "28.09.2026-03.10.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/28.09.2026-03.10.2026/6_28.09.2026-03.10.2026.pdf"
  },
  {
    "id": 115,
    "name": "1_30.11.2026-05.12.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "1",
    "week": "30.11.2026-05.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/30.11.2026-05.12.2026/1_30.11.2026-05.12.2026.pdf"
  },
  {
    "id": 116,
    "name": "2_30.11.2026-05.12.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "2",
    "week": "30.11.2026-05.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/30.11.2026-05.12.2026/2_30.11.2026-05.12.2026.pdf"
  },
  {
    "id": 117,
    "name": "3_30.11.2026-05.12.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "3",
    "week": "30.11.2026-05.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/30.11.2026-05.12.2026/3_30.11.2026-05.12.2026.pdf"
  },
  {
    "id": 118,
    "name": "4_30.11.2026-05.12.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "4",
    "week": "30.11.2026-05.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/30.11.2026-05.12.2026/4_30.11.2026-05.12.2026.pdf"
  },
  {
    "id": 119,
    "name": "5_30.11.2026-05.12.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "5",
    "week": "30.11.2026-05.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/30.11.2026-05.12.2026/5_30.11.2026-05.12.2026.pdf"
  },
  {
    "id": 120,
    "name": "6_30.11.2026-05.12.2026",
    "category": "schedule",
    "faculty": "all",
    "year": "6",
    "week": "30.11.2026-05.12.2026",
    "corrected": false,
    "url": "moodle-files/04_Timetables/30.11.2026-05.12.2026/6_30.11.2026-05.12.2026.pdf"
  }
];
;

/* Faculty and course catalogs */
const curriculum = [
  {
    "id": "A1",
    "blocks": [
      {
        "id": 1,
        "courses": [
          {
            "row": 4,
            "names": [
              "Mathematics 1",
              "Մաթեմատիկա 1",
              "Математика 1",
              "Mathématiques 1"
            ],
            "credits": 6
          },
          {
            "row": 5,
            "names": [
              "Analytic geometry and algebra",
              "Անալիտիկ երկրաչափություն և հանրահաշիվ",
              "Аналитическая геометрия и алгебра",
              "Géométrie analytique et algèbre"
            ],
            "credits": 4
          },
          {
            "row": 6,
            "names": [
              "Descriptive statistics",
              "Նկարագրական վիճակագրություն",
              "Описательная статистика",
              "Statistique descriptive"
            ],
            "credits": 3
          }
        ]
      },
      {
        "id": 2,
        "courses": [
          {
            "row": 7,
            "names": [
              "Computer science reinforcement",
              "Ամրապնդված ինֆորմատիկա",
              "Углублённая информатика",
              "Renforcement en informatique"
            ],
            "credits": 4
          },
          {
            "row": 8,
            "names": [
              "Generative AI: Creativity and Practical Tools",
              "Գեներատիվ AI. Ստեղծագործություն և Գործնական Գործիքներ",
              "Генеративный ИИ: творчество и практические инструменты",
              "IA générative : créativité et outils pratiques"
            ],
            "credits": 1
          },
          {
            "row": 9,
            "names": [
              "Becoming a student",
              "Դառնալ ուսանող",
              "Стать студентом",
              "Devenir étudiant"
            ],
            "credits": 3
          }
        ]
      },
      {
        "id": 3,
        "courses": [
          {
            "row": 10,
            "names": [
              "French",
              "Ֆրանսերեն",
              "Французский",
              "Français"
            ],
            "credits": 5
          }
        ]
      },
      {
        "id": 4,
        "courses": [
          {
            "row": 11,
            "names": [
              "English",
              "Անգլերեն",
              "Английский",
              "Anglais"
            ],
            "credits": 3
          },
          {
            "row": 12,
            "names": [
              "Elective",
              "Կամընտրական",
              "Предмет по выбору",
              "Option"
            ],
            "credits": 1
          }
        ]
      }
    ]
  },
  {
    "id": "A2",
    "blocks": [
      {
        "id": 5,
        "courses": [
          {
            "row": 16,
            "names": [
              "Mathematics 2",
              "Մաթեմատիկա 2",
              "Математика 2",
              "Mathématiques 2"
            ],
            "credits": 6
          },
          {
            "row": 17,
            "names": [
              "Probability theory",
              "Հավանականության տեսություն",
              "Теория вероятностей",
              "Théorie des probabilités"
            ],
            "credits": 3
          },
          {
            "row": 18,
            "names": [
              "Discrete mathematics tools",
              "Դիսկրետ մաթեմատիկայի գործիքներ",
              "Инструменты дискретной математики",
              "Outils de mathématiques discrètes"
            ],
            "credits": 4
          }
        ]
      },
      {
        "id": 6,
        "courses": [
          {
            "row": 19,
            "names": [
              "Computer science reinforcement (Python)",
              "Ամրապնդված ինֆորմատիկա (Python)",
              "Углублённая информатика (Python)",
              "Renforcement en informatique (Python)"
            ],
            "credits": 4
          },
          {
            "row": 20,
            "names": [
              "Introduction to Low-Code/No-Code programming",
              "Ներածություն Low-Code/No-Code ծրագրավորում",
              "Введение в программирование Low-Code/No-Code",
              "Introduction à la programmation Low-Code/No-Code"
            ],
            "credits": 1
          },
          {
            "row": 21,
            "names": [
              "SA project and introduction to the company",
              "Նախագիծ SA և ծանոթություն ձեռնարկության հետ",
              "Проект SA и знакомство с предприятием",
              "Projet SA et découverte de l’entreprise"
            ],
            "credits": 3
          }
        ]
      },
      {
        "id": 7,
        "courses": [
          {
            "row": 22,
            "names": [
              "French",
              "Ֆրանսերեն",
              "Французский",
              "Français"
            ],
            "credits": 5
          }
        ]
      },
      {
        "id": 8,
        "courses": [
          {
            "row": 23,
            "names": [
              "English",
              "Անգլերեն",
              "Английский",
              "Anglais"
            ],
            "credits": 3
          },
          {
            "row": 24,
            "names": [
              "Elective",
              "Կամընտրական",
              "Предмет по выбору",
              "Option"
            ],
            "credits": 1
          }
        ]
      }
    ]
  }
];

/*
 * Gradebook catalogue (2026–2027 public UFAR bachelor's study plans).
 * The official faculty/programme list is public. Years 1–4 are seeded for Law,
 * Finance, Management and Marketing from their 2026–2027 public study plans.
 * Informatics years 2–4 and all programmes' years 5–6 remain manual because
 * equivalent current-year public curricula were not verified.
 * `assessmentWeight` is intentionally omitted: the published study plans show
 * ECTS credits, not exam-component percentages.
 */
const gradebookAcademicYears = [1, 2, 3, 4, 5, 6];
const gradebookFacultyCatalog = [
  {
    id: 'informatics',
    names: ['Informatics & Applied Mathematics', 'Ինֆորմատիկայի և կիրառական մաթեմատիկայի ֆակուլտետ', 'Информатика и прикладная математика', 'Informatique et mathématiques appliquées'],
    years: { 1: [
      { id: 'it-a1-block-1', names: ['A1 · Module 1', 'A1 · Մոդուլ 1', 'A1 · Модуль 1', 'A1 · Module 1'], courses: [
        { id: 'it-a1-101', names: ['Calculus 1', 'Մաթեմատիկա 1', 'Математика 1', 'Mathématiques 1'], credits: 6 },
        { id: 'it-a1-102', names: ['Analytic Geometry & Algebra', 'Անալիտիկ երկրաչափություն և հանրահաշիվ', 'Аналитическая геометрия и алгебра', 'Géométrie analytique et algèbre'], credits: 4 },
        { id: 'it-a1-103', names: ['Descriptive Statistics', 'Նկարագրական վիճակագրություն', 'Описательная статистика', 'Statistique descriptive'], credits: 3 }
      ]},
      { id: 'it-a1-block-2', names: ['A1 · Module 2', 'A1 · Մոդուլ 2', 'A1 · Модуль 2', 'A1 · Module 2'], courses: [
        { id: 'it-a1-201', names: ['Reinforced CS 1 (Introduction to Algorithms)', 'Ամրապնդված ինֆորմատիկա 1 (Ալգորիթմների ներածություն)', 'Углублённая информатика 1 (Введение в алгоритмы)', 'Informatique renforcée 1 (Introduction aux algorithmes)'], credits: 4 },
        { id: 'it-a1-202', names: ['Generative AI: Creativity & Practical Tools', 'Գեներատիվ AI․ ստեղծագործություն և գործնական գործիքներ', 'Генеративный ИИ: творчество и практические инструменты', 'IA générative : créativité et outils pratiques'], credits: 1 },
        { id: 'it-a1-203', names: ['Become a Student', 'Դառնալ ուսանող', 'Стать студентом', 'Devenir étudiant'], credits: 3 }
      ]},
      { id: 'it-a1-block-3', names: ['A1 · Module 3', 'A1 · Մոդուլ 3', 'A1 · Модуль 3', 'A1 · Module 3'], courses: [
        { id: 'it-a1-301', names: ['French', 'Ֆրանսերեն', 'Французский', 'Français'], credits: 5 }
      ]},
      { id: 'it-a1-block-4', names: ['A1 · Module 4', 'A1 · Մոդուլ 4', 'A1 · Модуль 4', 'A1 · Module 4'], courses: [
        { id: 'it-a1-401', names: ['English', 'Անգլերեն', 'Английский', 'Anglais'], credits: 3 },
        { id: 'it-a1-402', names: ['Formal Logic (elective)', 'Ձևական տրամաբանություն (կամընտրական)', 'Формальная логика (по выбору)', 'Logique formelle (option)'], credits: 1 },
        { id: 'it-a1-403', names: ['Ethics (elective)', 'Էթիկա (կամընտրական)', 'Этика (по выбору)', 'Éthique (option)'], credits: 1 },
        { id: 'it-a1-404', names: ['Armenian Civilization (elective)', 'Հայ քաղաքակրթություն (կամընտրական)', 'Армянская цивилизация (по выбору)', 'Civilisation arménienne (option)'], credits: 1 },
        { id: 'it-a1-405', names: ['Responsible AI & Innovation (elective)', 'Պատասխանատու արհեստական բանականություն և նորարարություն (կամընտրական)', 'Ответственный ИИ и инновации (по выбору)', 'IA responsable et innovation (option)'], credits: 1 },
        { id: 'it-a1-406', names: ['Impact of AI on Society (elective)', 'Արհեստական բանականության ազդեցությունը հասարակության վրա (կամընտրական)', 'Влияние ИИ на общество (по выбору)', 'Impact de l’IA sur la société (option)'], credits: 1 },
        { id: 'it-a1-407', names: ['Armenian (elective)', 'Հայերեն (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'it-a1-408', names: ['Sport (elective)', 'Ֆիզկուլտուրա (կամընտրական)', 'Физкультура (по выбору)', 'Sport (option)'], credits: 1 }
      ]},
      { id: 'it-a2-block-5', names: ['A2 · Module 5', 'A2 · Մոդուլ 5', 'A2 · Модуль 5', 'A2 · Module 5'], courses: [
        { id: 'it-a2-501', names: ['Calculus 2', 'Մաթեմատիկա 2', 'Математика 2', 'Mathématiques 2'], credits: 6 },
        { id: 'it-a2-502', names: ['Probability Theory', 'Հավանականության տեսություն', 'Теория вероятностей', 'Théorie des probabilités'], credits: 3 },
        { id: 'it-a2-503', names: ['Tools of Discrete Mathematics', 'Դիսկրետ մաթեմատիկայի գործիքներ', 'Инструменты дискретной математики', 'Outils des mathématiques discrètes'], credits: 4 }
      ]},
      { id: 'it-a2-block-6', names: ['A2 · Module 6', 'A2 · Մոդուլ 6', 'A2 · Модуль 6', 'A2 · Module 6'], courses: [
        { id: 'it-a2-601', names: ['Reinforced CS 2 (Coding in Python)', 'Ամրապնդված ինֆորմատիկա 2 (Python ծրագրավորում)', 'Углублённая информатика 2 (программирование на Python)', 'Informatique renforcée 2 (programmation Python)'], credits: 4 },
        { id: 'it-a2-602', names: ['Introduction to Low-Code / No-Code Development', 'Ներածություն Low-Code / No-Code ծրագրավորմանը', 'Введение в разработку Low-Code / No-Code', 'Introduction au développement Low-Code / No-Code'], credits: 1 },
        { id: 'it-a2-603', names: ['Project SA & Knowledge of the Enterprise', 'SA նախագիծ և ծանոթություն ձեռնարկությանը', 'Проект SA и знакомство с предприятием', 'Projet SA et connaissance de l’entreprise'], credits: 3 }
      ]},
      { id: 'it-a2-block-7', names: ['A2 · Module 7', 'A2 · Մոդուլ 7', 'A2 · Модуль 7', 'A2 · Module 7'], courses: [
        { id: 'it-a2-701', names: ['French', 'Ֆրանսերեն', 'Французский', 'Français'], credits: 5 }
      ]},
      { id: 'it-a2-block-8', names: ['A2 · Module 8', 'A2 · Մոդուլ 8', 'A2 · Модуль 8', 'A2 · Module 8'], courses: [
        { id: 'it-a2-801', names: ['English (B1)', 'Անգլերեն (B1)', 'Английский (B1)', 'Anglais (B1)'], credits: 3 },
        { id: 'it-a2-802', names: ['Philosophy (elective)', 'Փիլիսոփայություն (կամընտրական)', 'Философия (по выбору)', 'Philosophie (option)'], credits: 1 },
        { id: 'it-a2-803', names: ['Leadership (elective)', 'Առաջնորդություն (կամընտրական)', 'Лидерство (по выбору)', 'Leadership (option)'], credits: 1 },
        { id: 'it-a2-804', names: ['Physics: Introduction (elective)', 'Ֆիզիկա․ ներածություն (կամընտրական)', 'Физика: введение (по выбору)', 'Physique : introduction (option)'], credits: 1 },
        { id: 'it-a2-805', names: ['Problem-Solving, Social Impact & Tech Ventures (elective)', 'Խնդիրների լուծում, սոցիալական ազդեցություն և տեխնոլոգիական ձեռնարկություններ (կամընտրական)', 'Решение проблем, социальное влияние и технологическое предпринимательство (по выбору)', 'Résolution de problèmes, impact social et entreprises technologiques (option)'], credits: 1 },
        { id: 'it-a2-806', names: ['Armenian (elective)', 'Հայերեն (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'it-a2-807', names: ['Civil Defence & First Medical Aid (elective)', 'Քաղաքացիական պաշտպանություն և առաջին բուժօգնություն (կամընտրական)', 'Гражданская оборона и первая медицинская помощь (по выбору)', 'Défense civile et premiers secours (option)'], credits: 1 },
        { id: 'it-a2-808', names: ['Sport (elective)', 'Ֆիզկուլտուրա (կամընտրական)', 'Физкультура (по выбору)', 'Sport (option)'], credits: 1 }
      ]}
    ]}
  },
  {
    id: 'law',
    names: ['Law', 'Իրավագիտության ֆակուլտետ', 'Юридический факультет', 'Faculté de droit'],
    years: { 1: [
      { id: 'law-a1-m11', names: ['A1 · Module 1.1', 'A1 · Մոդուլ 1.1', 'A1 · Модуль 1.1', 'A1 · Module 1.1'], courses: [
        { id: 'law-a1-101', names: ['General Introduction to Law I', 'Իրավունքի հիմունքներ I', 'Введение в право I', 'Introduction générale au droit I'], credits: 6 },
        { id: 'law-a1-102', names: ['Constitutional Law I', 'Սահմանադրական իրավունք I', 'Конституционное право I', 'Droit constitutionnel I'], credits: 6 },
        { id: 'law-a1-103', names: ['History of Armenian Law', 'Հայաստանի իրավունքի պատմություն', 'История армянского права', 'Histoire du droit arménien'], credits: 5 }
      ]},
      { id: 'law-a1-m12', names: ['A1 · Module 1.2', 'A1 · Մոդուլ 1.2', 'A1 · Модуль 1.2', 'A1 · Module 1.2'], courses: [
        { id: 'law-a1-104', names: ['Advanced French', 'Ֆրանսերեն (առաջադեմ)', 'Французский (продвинутый)', 'Français avancé'], credits: 5 }
      ]},
      { id: 'law-a1-m13', names: ['A1 · Module 1.3', 'A1 · Մոդուլ 1.3', 'A1 · Модуль 1.3', 'A1 · Module 1.3'], courses: [
        { id: 'law-a1-105', names: ['English', 'Անգլերեն', 'Английский', 'Anglais'], credits: 3 },
        { id: 'law-a1-106', names: ['Russian', 'Ռուսերեն', 'Русский', 'Russe'], credits: 2 },
        { id: 'law-a1-107', names: ['Logic', 'Տրամաբանություն', 'Логика', 'Logique'], credits: 1 },
        { id: 'law-a1-108', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'law-a1-109', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'law-a1-110', names: ['Armenian Civilization (elective)', 'Հայկական քաղաքակրթություն (կամընտրական)', 'Армянская цивилизация (по выбору)', 'Civilisation arménienne (option)'], credits: 1 },
        { id: 'law-a1-111', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'law-a1-112', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 }
      ]},
      { id: 'law-a2-m14', names: ['A2 · Module 1.4', 'A2 · Մոդուլ 1.4', 'A2 · Модуль 1.4', 'A2 · Module 1.4'], courses: [
        { id: 'law-a2-101', names: ['Introduction to Law II', 'Իրավունքի հիմունքներ II', 'Введение в право II', 'Introduction au droit II'], credits: 4 },
        { id: 'law-a2-102', names: ['Constitutional Law II', 'Սահմանադրական իրավունք II', 'Конституционное право II', 'Droit constitutionnel II'], credits: 4 },
        { id: 'law-a2-103', names: ['Civil Law I', 'Քաղաքացիական իրավունք I', 'Гражданское право I', 'Droit civil I'], credits: 4 },
        { id: 'law-a2-104', names: ['History of Political and Legal Ideas', 'Քաղաքական և իրավական գաղափարների պատմություն', 'История политических и правовых идей', 'Histoire des idées politiques et juridiques'], credits: 3 }
      ]},
      { id: 'law-a2-m15', names: ['A2 · Module 1.5', 'A2 · Մոդուլ 1.5', 'A2 · Модуль 1.5', 'A2 · Module 1.5'], courses: [
        { id: 'law-a2-105', names: ['Advanced French', 'Ֆրանսերեն (առաջադեմ)', 'Французский (продвинутый)', 'Français avancé'], credits: 5 }
      ]},
      { id: 'law-a2-m16', names: ['A2 · Module 1.6', 'A2 · Մոդուլ 1.6', 'A2 · Модуль 1.6', 'A2 · Module 1.6'], courses: [
        { id: 'law-a2-106', names: ['English', 'Անգլերեն', 'Английский', 'Anglais'], credits: 3 },
        { id: 'law-a2-107', names: ['Informatics', 'Ինֆորմատիկա', 'Информатика', 'Informatique'], credits: 2 },
        { id: 'law-a2-108', names: ['Russian', 'Ռուսերեն', 'Русский', 'Russe'], credits: 2 },
        { id: 'law-a2-109', names: ['AI: Fundamental Concepts & Responsible Use', 'Արհեստական բանականություն․ հիմնարար հասկացություններ և պատասխանատու օգտագործում', 'ИИ: фундаментальные понятия и ответственное использование', 'IA : notions fondamentales et usage responsable'], credits: 1 },
        { id: 'law-a2-110', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'law-a2-111', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'law-a2-112', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'law-a2-113', names: ['Philosophy (elective)', 'Փիլիսոփայություն (կամընտրական)', 'Философия (по выбору)', 'Philosophie (option)'], credits: 1 },
        { id: 'law-a2-114', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 },
        { id: 'law-a2-115', names: ['Civil Defence and First Aid (elective)', 'Քաղաքացիական պաշտպանություն և առաջին օգնություն (կամընտրական)', 'Гражданская оборона и первая помощь (по выбору)', 'Défense civile et premiers secours (option)'], credits: 1 }
      ]}
    ]}
  },
  {
    id: 'finance',
    names: ['Finance', 'Ֆինանսների ֆակուլտետ', 'Финансовый факультет', 'Faculté de finance'],
    years: { 1: [
      { id: 'finance-s1-m11', names: ['Semester 1 · Module 1.1', '1-ին կիսամյակ · Մոդուլ 1.1', 'Семестр 1 · Модуль 1.1', 'Semestre 1 · Module 1.1'], courses: [
        { id: 'finance-s1-101', names: ['Introduction to Analysis and Algebra', 'Հանրահաշվի և մաթանալիզի ներածություն', 'Введение в анализ и алгебру', 'Initiation à l’analyse et à l’algèbre'], credits: 5 },
        { id: 'finance-s1-102', names: ['Introduction to Management and Its Tools', 'Կառավարման և գործիքակազմի հիմունքներ', 'Введение в менеджмент и его инструменты', 'Introduction à la gestion et à ses outils'], credits: 5 },
        { id: 'finance-s1-103', names: ['Introduction to Economics', 'Տնտեսագիտության հիմունքներ', 'Введение в экономику', 'Introduction générale à l’économie'], credits: 5 }
      ]},
      { id: 'finance-s1-m12', names: ['Semester 1 · Module 1.2', '1-ին կիսամյակ · Մոդուլ 1.2', 'Семестр 1 · Модуль 1.2', 'Semestre 1 · Module 1.2'], courses: [
        { id: 'finance-s1-104', names: ['French I', 'Ֆրանսերեն I', 'Французский I', 'Français I'], credits: 5 }
      ]},
      { id: 'finance-s1-m13', names: ['Semester 1 · Module 1.3', '1-ին կիսամյակ · Մոդուլ 1.3', 'Семестр 1 · Модуль 1.3', 'Semestre 1 · Module 1.3'], courses: [
        { id: 'finance-s1-105', names: ['English I', 'Անգլերեն I', 'Английский I', 'Anglais I'], credits: 3 },
        { id: 'finance-s1-106', names: ['Russian I', 'Ռուսերեն I', 'Русский I', 'Russe I'], credits: 3 },
        { id: 'finance-s1-107', names: ['Informatics I', 'Ինֆորմատիկա I', 'Информатика I', 'Informatique I'], credits: 2 },
        { id: 'finance-s1-108', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'finance-s1-109', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'finance-s1-110', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'finance-s1-111', names: ['Armenian Civilization (elective)', 'Հայկական քաղաքակրթություն (կամընտրական)', 'Армянская цивилизация (по выбору)', 'Civilisation arménienne (option)'], credits: 1 },
        { id: 'finance-s1-112', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 }
      ]},
      { id: 'finance-s2-m14', names: ['Semester 2 · Module 1.4', '2-րդ կիսամյակ · Մոդուլ 1.4', 'Семестр 2 · Модуль 1.4', 'Semestre 2 · Module 1.4'], courses: [
        { id: 'finance-s2-101', names: ['Mathematical Analysis for Management', 'Մաթանալիզ կառավարման համար', 'Математический анализ для менеджмента', 'Analyse mathématique pour les sciences de gestion'], credits: 5 },
        { id: 'finance-s2-102', names: ['Fundamentals of Marketing', 'Մարքեթինգի հիմունքներ', 'Основы маркетинга', 'Marketing fondamental'], credits: 5 },
        { id: 'finance-s2-103', names: ['Descriptive Statistics', 'Նկարագրական վիճակագրություն', 'Описательная статистика', 'Statistique descriptive'], credits: 5 }
      ]},
      { id: 'finance-s2-m15', names: ['Semester 2 · Module 1.5', '2-րդ կիսամյակ · Մոդուլ 1.5', 'Семестр 2 · Модуль 1.5', 'Semestre 2 · Module 1.5'], courses: [
        { id: 'finance-s2-104', names: ['French I', 'Ֆրանսերեն I', 'Французский I', 'Français I'], credits: 4 }
      ]},
      { id: 'finance-s2-m16', names: ['Semester 2 · Module 1.6', '2-րդ կիսամյակ · Մոդուլ 1.6', 'Семестр 2 · Модуль 1.6', 'Semestre 2 · Module 1.6'], courses: [
        { id: 'finance-s2-105', names: ['English I', 'Անգլերեն I', 'Английский I', 'Anglais I'], credits: 3 },
        { id: 'finance-s2-106', names: ['Russian I', 'Ռուսերեն I', 'Русский I', 'Russe I'], credits: 3 },
        { id: 'finance-s2-107', names: ['Logic', 'Տրամաբանություն', 'Логика', 'Logique'], credits: 2 },
        { id: 'finance-s2-108', names: ['Fundamentals of AI', 'Արհեստական բանականության հիմունքներ', 'Основы ИИ', 'IA fondamentale'], credits: 1 },
        { id: 'finance-s2-109', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'finance-s2-110', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'finance-s2-111', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'finance-s2-112', names: ['Civil Defence and First Aid (elective)', 'Քաղաքացիական պաշտպանություն և առաջին օգնություն (կամընտրական)', 'Гражданская оборона и первая помощь (по выбору)', 'Défense civile et premiers secours (option)'], credits: 1 },
        { id: 'finance-s2-113', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 },
        { id: 'finance-s2-114', names: ['Philosophy (elective)', 'Փիլիսոփայություն (կամընտրական)', 'Философия (по выбору)', 'Philosophie (option)'], credits: 1 }
      ]}
    ]}
  },
  {
    id: 'management',
    names: ['Management', 'Կառավարման ֆակուլտետ', 'Факультет менеджмента', 'Faculté de gestion'],
    years: { 1: [
      { id: 'management-s1-m11', names: ['Semester 1 · Module 1.1', '1-ին կիսամյակ · Մոդուլ 1.1', 'Семестр 1 · Модуль 1.1', 'Semestre 1 · Module 1.1'], courses: [
        { id: 'management-s1-101', names: ['Introduction to Analysis and Algebra', 'Հանրահաշվի և մաթանալիզի ներածություն', 'Введение в анализ и алгебру', 'Initiation à l’analyse et à l’algèbre'], credits: 5 },
        { id: 'management-s1-102', names: ['Introduction to Management and Its Tools', 'Կառավարման և գործիքակազմի հիմունքներ', 'Введение в менеджмент и его инструменты', 'Introduction à la gestion et à ses outils'], credits: 5 },
        { id: 'management-s1-103', names: ['Introduction to Economics', 'Տնտեսագիտության հիմունքներ', 'Введение в экономику', 'Introduction générale à l’économie'], credits: 5 }
      ]},
      { id: 'management-s1-m12', names: ['Semester 1 · Module 1.2', '1-ին կիսամյակ · Մոդուլ 1.2', 'Семестр 1 · Модуль 1.2', 'Semestre 1 · Module 1.2'], courses: [
        { id: 'management-s1-104', names: ['French I', 'Ֆրանսերեն I', 'Французский I', 'Français I'], credits: 5 }
      ]},
      { id: 'management-s1-m13', names: ['Semester 1 · Module 1.3', '1-ին կիսամյակ · Մոդուլ 1.3', 'Семестр 1 · Модуль 1.3', 'Semestre 1 · Module 1.3'], courses: [
        { id: 'management-s1-105', names: ['English I', 'Անգլերեն I', 'Английский I', 'Anglais I'], credits: 3 },
        { id: 'management-s1-106', names: ['Russian I', 'Ռուսերեն I', 'Русский I', 'Russe I'], credits: 3 },
        { id: 'management-s1-107', names: ['Informatics I', 'Ինֆորմատիկա I', 'Информатика I', 'Informatique I'], credits: 2 },
        { id: 'management-s1-108', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'management-s1-109', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'management-s1-110', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'management-s1-111', names: ['Armenian Civilization (elective)', 'Հայկական քաղաքակրթություն (կամընտրական)', 'Армянская цивилизация (по выбору)', 'Civilisation arménienne (option)'], credits: 1 },
        { id: 'management-s1-112', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 }
      ]},
      { id: 'management-s2-m14', names: ['Semester 2 · Module 1.4', '2-րդ կիսամյակ · Մոդուլ 1.4', 'Семестр 2 · Модуль 1.4', 'Semestre 2 · Module 1.4'], courses: [
        { id: 'management-s2-101', names: ['Mathematical Analysis for Management', 'Մաթանալիզ կառավարման համար', 'Математический анализ для менеджмента', 'Analyse mathématique pour les sciences de gestion'], credits: 5 },
        { id: 'management-s2-102', names: ['Fundamentals of Marketing', 'Մարքեթինգի հիմունքներ', 'Основы маркетинга', 'Marketing fondamental'], credits: 5 },
        { id: 'management-s2-103', names: ['Descriptive Statistics', 'Նկարագրական վիճակագրություն', 'Описательная статистика', 'Statistique descriptive'], credits: 5 }
      ]},
      { id: 'management-s2-m15', names: ['Semester 2 · Module 1.5', '2-րդ կիսամյակ · Մոդուլ 1.5', 'Семестр 2 · Модуль 1.5', 'Semestre 2 · Module 1.5'], courses: [
        { id: 'management-s2-104', names: ['French I', 'Ֆրանսերեն I', 'Французский I', 'Français I'], credits: 4 }
      ]},
      { id: 'management-s2-m16', names: ['Semester 2 · Module 1.6', '2-րդ կիսամյակ · Մոդուլ 1.6', 'Семестр 2 · Модуль 1.6', 'Semestre 2 · Module 1.6'], courses: [
        { id: 'management-s2-105', names: ['English I', 'Անգլերեն I', 'Английский I', 'Anglais I'], credits: 3 },
        { id: 'management-s2-106', names: ['Russian I', 'Ռուսերեն I', 'Русский I', 'Russe I'], credits: 3 },
        { id: 'management-s2-107', names: ['Logic', 'Տրամաբանություն', 'Логика', 'Logique'], credits: 2 },
        { id: 'management-s2-108', names: ['Fundamentals of AI', 'Արհեստական բանականության հիմունքներ', 'Основы ИИ', 'IA fondamentale'], credits: 1 },
        { id: 'management-s2-109', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'management-s2-110', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'management-s2-111', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'management-s2-112', names: ['Civil Defence and First Aid (elective)', 'Քաղաքացիական պաշտպանություն և առաջին օգնություն (կամընտրական)', 'Гражданская оборона и первая помощь (по выбору)', 'Défense civile et premiers secours (option)'], credits: 1 },
        { id: 'management-s2-113', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 },
        { id: 'management-s2-114', names: ['Philosophy (elective)', 'Փիլիսոփայություն (կամընտրական)', 'Философия (по выбору)', 'Philosophie (option)'], credits: 1 }
      ]}
    ]}
  },
  {
    id: 'marketing',
    names: ['Marketing', 'Մարքեթինգի ֆակուլտետ', 'Факультет маркетинга', 'Faculté de marketing'],
    years: { 1: [
      { id: 'marketing-a1-m11', names: ['A1 · Module 1.1', 'A1 · Մոդուլ 1.1', 'A1 · Модуль 1.1', 'A1 · Module 1.1'], courses: [
        { id: 'marketing-a1-101', names: ['Introduction to Analysis and Algebra', 'Հանրահաշվի և մաթանալիզի ներածություն', 'Введение в анализ и алгебру', 'Initiation à l’analyse et à l’algèbre'], credits: 5 },
        { id: 'marketing-a1-102', names: ['Introduction to Economics', 'Տնտեսագիտության հիմունքներ', 'Введение в экономику', 'Introduction générale à l’économie'], credits: 5 },
        { id: 'marketing-a1-103', names: ['Introduction to Management and Its Tools', 'Կառավարման և գործիքակազմի հիմունքներ', 'Введение в менеджмент и его инструменты', 'Introduction à la gestion et à ses outils'], credits: 5 }
      ]},
      { id: 'marketing-a1-m12', names: ['A1 · Module 1.2', 'A1 · Մոդուլ 1.2', 'A1 · Модуль 1.2', 'A1 · Module 1.2'], courses: [
        { id: 'marketing-a1-104', names: ['French', 'Ֆրանսերեն', 'Французский', 'Français'], credits: 5 }
      ]},
      { id: 'marketing-a1-m13', names: ['A1 · Module 1.3', 'A1 · Մոդուլ 1.3', 'A1 · Модуль 1.3', 'A1 · Module 1.3'], courses: [
        { id: 'marketing-a1-105', names: ['English', 'Անգլերեն', 'Английский', 'Anglais'], credits: 3 },
        { id: 'marketing-a1-106', names: ['Russian', 'Ռուսերեն', 'Русский', 'Russe'], credits: 3 },
        { id: 'marketing-a1-107', names: ['Informatics', 'Ինֆորմատիկա', 'Информатика', 'Informatique'], credits: 2 },
        { id: 'marketing-a1-108', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'marketing-a1-109', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'marketing-a1-110', names: ['Armenian Civilization (elective)', 'Հայկական քաղաքակրթություն (կամընտրական)', 'Армянская цивилизация (по выбору)', 'Civilisation arménienne (option)'], credits: 1 },
        { id: 'marketing-a1-111', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'marketing-a1-112', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 }
      ]},
      { id: 'marketing-a2-m14', names: ['A2 · Module 1.4', 'A2 · Մոդուլ 1.4', 'A2 · Модуль 1.4', 'A2 · Module 1.4'], courses: [
        { id: 'marketing-a2-101', names: ['Descriptive Statistics', 'Նկարագրական վիճակագրություն', 'Описательная статистика', 'Statistique descriptive'], credits: 5 },
        { id: 'marketing-a2-102', names: ['Mathematical Analysis for Management', 'Մաթանալիզ կառավարման համար', 'Математический анализ для менеджмента', 'Analyse mathématique pour les sciences de gestion'], credits: 5 },
        { id: 'marketing-a2-103', names: ['Fundamentals of Marketing', 'Մարքեթինգի հիմունքներ', 'Основы маркетинга', 'Marketing fondamental'], credits: 5 }
      ]},
      { id: 'marketing-a2-m15', names: ['A2 · Module 1.5', 'A2 · Մոդուլ 1.5', 'A2 · Модуль 1.5', 'A2 · Module 1.5'], courses: [
        { id: 'marketing-a2-104', names: ['French', 'Ֆրանսերեն', 'Французский', 'Français'], credits: 4 }
      ]},
      { id: 'marketing-a2-m16', names: ['A2 · Module 1.6', 'A2 · Մոդուլ 1.6', 'A2 · Модуль 1.6', 'A2 · Module 1.6'], courses: [
        { id: 'marketing-a2-105', names: ['Logic', 'Տրամաբանություն', 'Логика', 'Logique'], credits: 2 },
        { id: 'marketing-a2-106', names: ['Fundamentals of AI', 'Արհեստական բանականության հիմունքներ', 'Основы ИИ', 'IA fondamentale'], credits: 1 },
        { id: 'marketing-a2-107', names: ['English', 'Անգլերեն', 'Английский', 'Anglais'], credits: 3 },
        { id: 'marketing-a2-108', names: ['Russian', 'Ռուսերեն', 'Русский', 'Russe'], credits: 3 },
        { id: 'marketing-a2-109', names: ['Spanish (elective)', 'Իսպաներեն (կամընտրական)', 'Испанский (по выбору)', 'Espagnol (option)'], credits: 2 },
        { id: 'marketing-a2-110', names: ['German (elective)', 'Գերմաներեն (կամընտրական)', 'Немецкий (по выбору)', 'Allemand (option)'], credits: 2 },
        { id: 'marketing-a2-111', names: ['Philosophy (elective)', 'Փիլիսոփայություն (կամընտրական)', 'Философия (по выбору)', 'Philosophie (option)'], credits: 1 },
        { id: 'marketing-a2-112', names: ['Armenian (elective)', 'Հայոց լեզու (կամընտրական)', 'Армянский (по выбору)', 'Arménien (option)'], credits: 1 },
        { id: 'marketing-a2-113', names: ['Civil Defence and First Aid (elective)', 'Քաղաքացիական պաշտպանություն և առաջին օգնություն (կամընտրական)', 'Гражданская оборона и первая помощь (по выбору)', 'Défense civile et premiers secours (option)'], credits: 1 },
        { id: 'marketing-a2-114', names: ['Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 'Физкультура (по выбору)', 'EPS (option)'], credits: 1 }
      ]}
    ]}
  }
];

// Additional verified curriculum: 2026–2027 public plans for Law, Finance,
// Management and Marketing (years 2–4). Informatics years 2–4 are left manual:
// the public PDF's B1–B3 sheets are labelled 2024–2025 and are not assumed to
// be the current curriculum. Russian/French UI falls back to the English course
// name for these later-year catalogues; Armenian and English names are explicit.
function gradebookCourse(id, en, hy, credits) {
  return { id, names: [en, hy, en, en], credits };
}
function gradebookSemester(id, en, hy, courses) {
  return { id, names: [en, hy, en, en], courses };
}
function addGradebookYear(facultyId, year, semesters) {
  const faculty = gradebookFacultyCatalog.find(item => item.id === facultyId);
  if (faculty) faculty.years[year] = semesters;
}

addGradebookYear('law', 2, [
  gradebookSemester('law-y2-s1', 'Semester 1 · Modules 2.1–2.3', '1-ին կիսամյակ · Մոդուլներ 2.1–2.3', [
    gradebookCourse('law-y2-s1-01', 'Civil Law I: General Provisions and Persons', 'Քաղաքացիական իրավունք I․ ընդհանուր դրույթներ և անձինք', 5),
    gradebookCourse('law-y2-s1-02', 'Constitutional Law III', 'Սահմանադրական իրավունք III', 5),
    gradebookCourse('law-y2-s1-03', 'Criminal Law: General Part', 'Քրեական իրավունք․ ընդհանուր մաս', 5),
    gradebookCourse('law-y2-s1-04', 'Administrative Law I', 'Վարչական իրավունք I', 4),
    gradebookCourse('law-y2-s1-05', 'French', 'Ֆրանսերեն', 5),
    gradebookCourse('law-y2-s1-06', 'Informatics', 'Ինֆորմատիկա', 2),
    gradebookCourse('law-y2-s1-07', 'English', 'Անգլերեն', 3),
    gradebookCourse('law-y2-s1-08', 'Russian (elective)', 'Ռուսերեն (կամընտրական)', 1),
    gradebookCourse('law-y2-s1-09', 'Rhetoric (elective)', 'Հռետորություն (կամընտրական)', 1),
    gradebookCourse('law-y2-s1-10', 'Spanish (elective)', 'Իսպաներեն (կամընտրական)', 1),
    gradebookCourse('law-y2-s1-11', 'German (elective)', 'Գերմաներեն (կամընտրական)', 1),
    gradebookCourse('law-y2-s1-12', 'Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 1),
    gradebookCourse('law-y2-s1-13', 'Leadership (elective)', 'Առաջնորդություն (կամընտրական)', 1)
  ]),
  gradebookSemester('law-y2-s2', 'Semester 2 · Modules 2.4–2.6', '2-րդ կիսամյակ · Մոդուլներ 2.4–2.6', [
    gradebookCourse('law-y2-s2-01', 'Civil Law II: Property Rights', 'Քաղաքացիական իրավունք II․ իրային իրավունքներ', 5),
    gradebookCourse('law-y2-s2-02', 'Family Law', 'Ընտանեկան իրավունք', 2),
    gradebookCourse('law-y2-s2-03', 'Constitutional Law IV', 'Սահմանադրական իրավունք IV', 3),
    gradebookCourse('law-y2-s2-04', 'Administrative Law II', 'Վարչական իրավունք II', 4),
    gradebookCourse('law-y2-s2-05', 'Criminal Law: General Part', 'Քրեական իրավունք․ ընդհանուր մաս', 4),
    gradebookCourse('law-y2-s2-06', 'Criminal Procedure I', 'Քրեական դատավարություն I', 3),
    gradebookCourse('law-y2-s2-07', 'French', 'Ֆրանսերեն', 5),
    gradebookCourse('law-y2-s2-08', 'English', 'Անգլերեն', 3),
    gradebookCourse('law-y2-s2-09', 'Russian (elective)', 'Ռուսերեն (կամընտրական)', 1),
    gradebookCourse('law-y2-s2-10', 'Ethics (elective)', 'Էթիկա (կամընտրական)', 1),
    gradebookCourse('law-y2-s2-11', 'Spanish (elective)', 'Իսպաներեն (կամընտրական)', 1),
    gradebookCourse('law-y2-s2-12', 'German (elective)', 'Գերմաներեն (կամընտրական)', 1),
    gradebookCourse('law-y2-s2-13', 'Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 1),
    gradebookCourse('law-y2-s2-14', 'AI and Professional Careers', 'Արհեստական բանականությունը մասնագիտություններում', 1)
  ])
]);

addGradebookYear('law', 3, [
  gradebookSemester('law-y3-s3', 'Semester 3 · Modules 3.1–3.3', '3-րդ կիսամյակ · Մոդուլներ 3.1–3.3', [
    gradebookCourse('law-y3-s3-01', 'Civil Law: Property Law (Lyon 3)', 'Քաղաքացիական իրավունք․ իրային իրավունք (Լիոն 3)', 4),
    gradebookCourse('law-y3-s3-02', 'Law of Obligations I', 'Պարտավորական իրավունք I', 3),
    gradebookCourse('law-y3-s3-03', 'Civil Procedure I', 'Քաղաքացիական դատավարություն I', 2),
    gradebookCourse('law-y3-s3-04', 'Business Law', 'Ձեռնարկատիրական իրավունք', 2),
    gradebookCourse('law-y3-s3-05', 'Legal Writing and Pleading', 'Իրավաբանական գրություն և դատավարական հմտություններ', 2),
    gradebookCourse('law-y3-s3-06', 'Criminal Law: Special Part I', 'Քրեական իրավունք․ հատուկ մաս I', 3),
    gradebookCourse('law-y3-s3-07', 'Criminal Procedure II', 'Քրեական դատավարություն II', 2),
    gradebookCourse('law-y3-s3-08', 'History of French Law (Lyon 3)', 'Ֆրանսիայի իրավունքի պատմություն (Լիոն 3)', 4),
    gradebookCourse('law-y3-s3-09', 'Public International Law I', 'Միջազգային հանրային իրավունք I', 3),
    gradebookCourse('law-y3-s3-10', 'Methodology', 'Մեթոդաբանություն', 2),
    gradebookCourse('law-y3-s3-11', 'French for Legal Studies', 'Ֆրանսերեն՝ իրավաբանական ուղղվածությամբ', 2),
    gradebookCourse('law-y3-s3-12', 'English', 'Անգլերեն', 1)
  ]),
  gradebookSemester('law-y3-s4', 'Semester 4 · Modules 3.4–3.6', '4-րդ կիսամյակ · Մոդուլներ 3.4–3.6', [
    gradebookCourse('law-y3-s4-01', 'Law of Obligations II: Extra-contractual Obligations', 'Պարտավորական իրավունք II․ արտապայմանագրային պարտավորություններ', 3),
    gradebookCourse('law-y3-s4-02', 'Civil Procedure II', 'Քաղաքացիական դատավարություն II', 3),
    gradebookCourse('law-y3-s4-03', 'Business Law (Lyon 3)', 'Ձեռնարկատիրական իրավունք (Լիոն 3)', 4),
    gradebookCourse('law-y3-s4-04', 'Legal Writing and Pleading', 'Իրավաբանական գրություն և դատավարական հմտություններ', 3),
    gradebookCourse('law-y3-s4-05', 'Criminal Law: Special Part II', 'Քրեական իրավունք․ հատուկ մաս II', 3),
    gradebookCourse('law-y3-s4-06', 'Criminal Law and Procedure (Lyon 3)', 'Քրեական իրավունք և դատավարություն (Լիոն 3)', 4),
    gradebookCourse('law-y3-s4-07', 'Public International Law II', 'Միջազգային հանրային իրավունք II', 2),
    gradebookCourse('law-y3-s4-08', 'Research Fundamentals', 'Հետազոտությունների հիմունքներ', 2),
    gradebookCourse('law-y3-s4-09', 'Personal and Professional Project', 'Անհատական և մասնագիտական նախագիծ', 1),
    gradebookCourse('law-y3-s4-10', 'French for Legal Studies', 'Ֆրանսերեն՝ իրավաբանական ուղղվածությամբ', 2),
    gradebookCourse('law-y3-s4-11', 'English', 'Անգլերեն', 1),
    gradebookCourse('law-y3-s4-12', 'Advanced Criminal Procedure (elective)', 'Քրեական դատավարություն III՝ խորացված (կամընտրական)', 2),
    gradebookCourse('law-y3-s4-13', 'Financial Law (elective)', 'Ֆինանսական իրավունք (կամընտրական)', 2),
    gradebookCourse('law-y3-s4-14', 'International Pleading Competition (elective)', 'Միջազգային դատախաղ-մրցույթ (կամընտրական)', 2)
  ])
]);

addGradebookYear('law', 4, [
  gradebookSemester('law-y4-s5', 'Semester 5 · Modules 4.1–4.3', '5-րդ կիսամյակ · Մոդուլներ 4.1–4.3', [
    gradebookCourse('law-y4-s5-01', 'Company Law', 'Ընկերությունների իրավունք', 3),
    gradebookCourse('law-y4-s5-02', 'Civil Law: Special Contracts', 'Քաղաքացիական իրավունք․ հատուկ պայմանագրեր', 3),
    gradebookCourse('law-y4-s5-03', 'Civil Procedure III', 'Քաղաքացիական դատավարություն III', 3),
    gradebookCourse('law-y4-s5-04', 'European Union Law (Lyon 3)', 'Եվրամիության իրավունք (Լիոն 3)', 4),
    gradebookCourse('law-y4-s5-05', 'Administrative Procedure', 'Վարչական դատավարություն', 3),
    gradebookCourse('law-y4-s5-06', 'Fundamental Freedoms (Lyon 3)', 'Հիմնարար ազատություններ (Լիոն 3)', 4),
    gradebookCourse('law-y4-s5-07', 'Tax Law', 'Հարկային իրավունք', 3),
    gradebookCourse('law-y4-s5-08', 'Natural Resources and Environmental Protection Law', 'Բնառեսուրսային իրավունք և շրջակա միջավայրի պահպանություն', 2),
    gradebookCourse('law-y4-s5-09', 'French', 'Ֆրանսերեն', 2),
    gradebookCourse('law-y4-s5-10', 'English', 'Անգլերեն', 1),
    gradebookCourse('law-y4-s5-11', 'Banking Law I (elective)', 'Բանկային իրավունք I (կամընտրական)', 2),
    gradebookCourse('law-y4-s5-12', 'Intellectual Property Law I (elective)', 'Մտավոր սեփականության իրավունք I (կամընտրական)', 2),
    gradebookCourse('law-y4-s5-13', 'International Pleading Competition (elective)', 'Միջազգային դատախաղ-մրցույթ (կամընտրական)', 2)
  ]),
  gradebookSemester('law-y4-s6', 'Semester 6 · Modules 4.4–4.7', '6-րդ կիսամյակ · Մոդուլներ 4.4–4.7', [
    gradebookCourse('law-y4-s6-01', 'Civil Law: Special Contracts (Lyon 3)', 'Քաղաքացիական իրավունք․ հատուկ պայմանագրեր (Լիոն 3)', 5),
    gradebookCourse('law-y4-s6-02', 'Civil Procedure (Lyon 3)', 'Քաղաքացիական դատավարություն (Լիոն 3)', 5),
    gradebookCourse('law-y4-s6-03', 'Labour Law', 'Աշխատանքային իրավունք', 4),
    gradebookCourse('law-y4-s6-04', 'Environmental Law (Lyon 3)', 'Շրջակա միջավայրի իրավունք (Լիոն 3)', 4),
    gradebookCourse('law-y4-s6-05', 'Health Law', 'Առողջապահական իրավունք', 3),
    gradebookCourse('law-y4-s6-06', 'French', 'Ֆրանսերեն', 3),
    gradebookCourse('law-y4-s6-07', 'Professional Internship and Written Report', 'Մասնագիտական պրակտիկա և գրավոր հաշվետվություն', 3),
    gradebookCourse('law-y4-s6-08', 'Advanced Business Law (elective)', 'Ձեռնարկատիրական իրավունք՝ խորացված (կամընտրական)', 3),
    gradebookCourse('law-y4-s6-09', 'Comparative Constitutional Law (elective)', 'Համեմատական սահմանադրական իրավունք (կամընտրական)', 3),
    gradebookCourse('law-y4-s6-10', 'Criminology (elective)', 'Կրիմինոլոգիա (կամընտրական)', 3)
  ])
]);

const commonBusinessYear2 = [
  gradebookSemester('business-y2-s1', 'Semester 1 · Modules 2.1–2.3', '1-ին կիսամյակ · Մոդուլներ 2.1–2.3', [
    gradebookCourse('business-y2-s1-01', 'General Accounting', 'Ընդհանուր հաշվապահություն', 5),
    gradebookCourse('business-y2-s1-02', 'Macroeconomics', 'Մակրոտնտեսագիտություն', 5),
    gradebookCourse('business-y2-s1-03', 'Probability for Management Sciences', 'Հավանականություն կառավարման գիտությունների համար', 5),
    gradebookCourse('business-y2-s1-04', 'French (2)', 'Ֆրանսերեն (2)', 5),
    gradebookCourse('business-y2-s1-05', 'English (2)', 'Անգլերեն (2)', 4),
    gradebookCourse('business-y2-s1-06', 'General Introduction to Law', 'Իրավունքի հիմունքներ', 3),
    gradebookCourse('business-y2-s1-07', 'AI Applied to the Specialization', 'Արհեստական բանականությունը մասնագիտության մեջ', 2),
    gradebookCourse('business-y2-s1-08', 'German (elective)', 'Գերմաներեն (կամընտրական)', 1),
    gradebookCourse('business-y2-s1-09', 'Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 1),
    gradebookCourse('business-y2-s1-10', 'Spanish (elective)', 'Իսպաներեն (կամընտրական)', 1),
    gradebookCourse('business-y2-s1-11', 'Leadership (elective)', 'Առաջնորդություն (կամընտրական)', 1),
    gradebookCourse('business-y2-s1-12', 'Rhetoric (elective)', 'Հռետորություն (կամընտրական)', 1),
    gradebookCourse('business-y2-s1-13', 'Russian (elective)', 'Ռուսերեն (կամընտրական)', 1)
  ]),
  gradebookSemester('business-y2-s2', 'Semester 2 · Modules 2.4–2.6', '2-րդ կիսամյակ · Մոդուլներ 2.4–2.6', [
    gradebookCourse('business-y2-s2-01', 'General Accounting', 'Ընդհանուր հաշվապահություն', 5),
    gradebookCourse('business-y2-s2-02', 'Microeconomics', 'Միկրոտնտեսագիտություն', 5),
    gradebookCourse('business-y2-s2-03', 'Marketing Models', 'Մարքեթինգի մոդելներ', 5),
    gradebookCourse('business-y2-s2-04', 'Inferential Statistics', 'Արտածական վիճակագրություն', 4),
    gradebookCourse('business-y2-s2-05', 'French (2)', 'Ֆրանսերեն (2)', 5),
    gradebookCourse('business-y2-s2-06', 'English (2)', 'Անգլերեն (2)', 2),
    gradebookCourse('business-y2-s2-07', 'Informatics (2)', 'Ինֆորմատիկա (2)', 2),
    gradebookCourse('business-y2-s2-08', 'Company Law', 'Ընկերությունների իրավունք', 1),
    gradebookCourse('business-y2-s2-09', 'German (elective)', 'Գերմաներեն (կամընտրական)', 1),
    gradebookCourse('business-y2-s2-10', 'Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 1),
    gradebookCourse('business-y2-s2-11', 'Spanish (elective)', 'Իսպաներեն (կամընտրական)', 1),
    gradebookCourse('business-y2-s2-12', 'Ethics (elective)', 'Էթիկա (կամընտրական)', 1),
    gradebookCourse('business-y2-s2-13', 'Video Production (elective)', 'Տեսանյութերի ստեղծում (կամընտրական)', 1),
    gradebookCourse('business-y2-s2-14', 'Russian (elective)', 'Ռուսերեն (կամընտրական)', 1)
  ])
];
['finance', 'management'].forEach(id => addGradebookYear(id, 2, commonBusinessYear2.map(block => ({ ...block, id: `${id}-${block.id}`, courses: block.courses.map(course => ({ ...course, id: `${id}-${course.id}` })) }))));
addGradebookYear('marketing', 2, [
  gradebookSemester('marketing-y2-s1', 'Semester 1 · Modules 2.1–2.3', '1-ին կիսամյակ · Մոդուլներ 2.1–2.3', [
    gradebookCourse('marketing-y2-s1-01', 'General Accounting', 'Ընդհանուր հաշվապահություն', 5),
    gradebookCourse('marketing-y2-s1-02', 'Macroeconomics', 'Մակրոտնտեսագիտություն', 5),
    gradebookCourse('marketing-y2-s1-03', 'Probability for Management Sciences', 'Հավանականություն կառավարման գիտությունների համար', 5),
    gradebookCourse('marketing-y2-s1-04', 'French', 'Ֆրանսերեն', 5),
    gradebookCourse('marketing-y2-s1-05', 'AI Applied to Professional Activities', 'Արհեստական բանականությունը մասնագիտական գործունեության մեջ', 2),
    gradebookCourse('marketing-y2-s1-06', 'English', 'Անգլերեն', 4),
    gradebookCourse('marketing-y2-s1-07', 'General Introduction to Law', 'Իրավունքի հիմունքներ', 3),
    gradebookCourse('marketing-y2-s1-08', 'Russian (elective)', 'Ռուսերեն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s1-09', 'Leadership (elective)', 'Առաջնորդություն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s1-10', 'Rhetoric (elective)', 'Հռետորություն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s1-11', 'Video Production (elective)', 'Տեսանյութերի ստեղծում (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s1-12', 'Spanish (elective)', 'Իսպաներեն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s1-13', 'German (elective)', 'Գերմաներեն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s1-14', 'Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 1)
  ]),
  gradebookSemester('marketing-y2-s2', 'Semester 2 · Modules 2.4–2.6', '2-րդ կիսամյակ · Մոդուլներ 2.4–2.6', [
    gradebookCourse('marketing-y2-s2-01', 'General Accounting', 'Ընդհանուր հաշվապահություն', 5),
    gradebookCourse('marketing-y2-s2-02', 'Microeconomics', 'Միկրոտնտեսագիտություն', 5),
    gradebookCourse('marketing-y2-s2-03', 'Marketing Models', 'Մարքեթինգի մոդելներ', 5),
    gradebookCourse('marketing-y2-s2-04', 'Inferential Statistics', 'Արտածական վիճակագրություն', 4),
    gradebookCourse('marketing-y2-s2-05', 'French', 'Ֆրանսերեն', 5),
    gradebookCourse('marketing-y2-s2-06', 'Informatics', 'Ինֆորմատիկա', 2),
    gradebookCourse('marketing-y2-s2-07', 'English', 'Անգլերեն', 2),
    gradebookCourse('marketing-y2-s2-08', 'Company Law', 'Ընկերությունների իրավունք', 1),
    gradebookCourse('marketing-y2-s2-09', 'Russian (elective)', 'Ռուսերեն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s2-10', 'Ethics (elective)', 'Էթիկա (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s2-11', 'Spanish (elective)', 'Իսպաներեն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s2-12', 'German (elective)', 'Գերմաներեն (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s2-13', 'Video Content Creation (elective)', 'Տեսանյութերի ստեղծում (կամընտրական)', 1),
    gradebookCourse('marketing-y2-s2-14', 'Physical Education (elective)', 'Ֆիզիկական դաստիարակություն (կամընտրական)', 1)
  ])
]);

const commonBusinessYear3 = [
  gradebookSemester('business-y3-s1', 'Semester 1 · Modules 3.1–3.3', '1-ին կիսամյակ · Մոդուլներ 3.1–3.3', [
    gradebookCourse('business-y3-s1-01', 'Strategic Marketing (Lyon 3)', 'Ռազմավարական մարքեթինգ (Լիոն 3)', 4),
    gradebookCourse('business-y3-s1-02', 'Financial Accounting (Level 1)', 'Ֆինանսական հաշվապահություն (1-ին մակարդակ)', 3),
    gradebookCourse('business-y3-s1-03', 'Taxation', 'Հարկեր', 3),
    gradebookCourse('business-y3-s1-04', 'Operations Research and Decision Support', 'Գործույթների հետազոտում և որոշումների կայացում', 3),
    gradebookCourse('business-y3-s1-05', 'French (B2)', 'Ֆրանսերեն (B2)', 4),
    gradebookCourse('business-y3-s1-06', 'English', 'Անգլերեն', 3),
    gradebookCourse('business-y3-s1-07', 'Management Digitalization and WEB 3.0 (Level 1)', 'Կառավարման թվայնացում և WEB 3.0 (1-ին մակարդակ)', 4),
    gradebookCourse('business-y3-s1-08', 'Research Fundamentals', 'Հետազոտությունների հիմունքներ', 2),
    gradebookCourse('business-y3-s1-09', 'Business Law', 'Ձեռնարկատիրական իրավունք', 2),
    gradebookCourse('business-y3-s1-10', 'Personal and Professional Project', 'Անհատական և մասնագիտական նախագիծ', 2)
  ]),
  gradebookSemester('business-y3-s2', 'Semester 2 · Modules 3.4–3.6', '2-րդ կիսամյակ · Մոդուլներ 3.4–3.6', [
    gradebookCourse('business-y3-s2-01', 'Management Control: Costs and Decisions (Lyon 3)', 'Կառավարչական վերահսկողություն․ ծախսեր և որոշումներ (Լիոն 3)', 5),
    gradebookCourse('business-y3-s2-02', 'Insurance', 'Ապահովագրություն', 4),
    gradebookCourse('business-y3-s2-03', 'Financial Accounting (Level 2): Synthesis Documents', 'Ֆինանսական հաշվապահություն (2-րդ մակարդակ)․ ամփոփիչ փաստաթղթեր', 4),
    gradebookCourse('business-y3-s2-04', 'French (B2)', 'Ֆրանսերեն (B2)', 4),
    gradebookCourse('business-y3-s2-05', 'English', 'Անգլերեն', 3),
    gradebookCourse('business-y3-s2-06', 'Data Analysis', 'Տվյալների վերլուծություն', 3),
    gradebookCourse('business-y3-s2-07', 'Accounting Software Applications', 'Հաշվապահական ծրագրերի կիրառում', 3),
    gradebookCourse('business-y3-s2-08', 'Human Resources Management', 'Մարդկային ռեսուրսների կառավարում', 2),
    gradebookCourse('business-y3-s2-09', 'Informatics (3)', 'Ինֆորմատիկա (3)', 2)
  ])
];
['finance', 'management'].forEach(id => addGradebookYear(id, 3, commonBusinessYear3.map(block => ({ ...block, id: `${id}-${block.id}`, courses: block.courses.map(course => ({ ...course, id: `${id}-${course.id}` })) }))));

addGradebookYear('marketing', 3, [
  gradebookSemester('marketing-y3-s1', 'Semester 1 · Modules 3.1–3.3', '1-ին կիսամյակ · Մոդուլներ 3.1–3.3', [
    gradebookCourse('marketing-y3-s1-01', 'Strategic and Operational Marketing (Lyon 3)', 'Ռազմավարական և օպերացիոն մարքեթինգ (Լիոն 3)', 5),
    gradebookCourse('marketing-y3-s1-02', 'Marketing Metrics and Analytics', 'Մարքեթինգային մետրիկաներ և վերլուծություն', 5),
    gradebookCourse('marketing-y3-s1-03', 'Qualitative and Quantitative Methods', 'Որակական և քանակական մեթոդներ', 5),
    gradebookCourse('marketing-y3-s1-04', 'Research Fundamentals', 'Հետազոտությունների հիմունքներ', 1),
    gradebookCourse('marketing-y3-s1-05', 'Optimization Techniques', 'Օպտիմիզացիայի մեթոդներ', 5),
    gradebookCourse('marketing-y3-s1-06', 'Business Law', 'Ձեռնարկատիրական իրավունք', 3),
    gradebookCourse('marketing-y3-s1-07', 'French', 'Ֆրանսերեն', 4),
    gradebookCourse('marketing-y3-s1-08', 'English', 'Անգլերեն', 2)
  ]),
  gradebookSemester('marketing-y3-s2', 'Semester 2 · Modules 3.4–3.6', '2-րդ կիսամյակ · Մոդուլներ 3.4–3.6', [
    gradebookCourse('marketing-y3-s2-01', 'Integrated Marketing Communications', 'Ինտեգրված մարքեթինգային հաղորդակցություն', 4),
    gradebookCourse('marketing-y3-s2-02', 'Marketing Strategies and Decisions', 'Մարքեթինգային ռազմավարություններ և որոշումներ', 4),
    gradebookCourse('marketing-y3-s2-03', 'Qualitative and Quantitative Methods', 'Որակական և քանակական մեթոդներ', 2),
    gradebookCourse('marketing-y3-s2-04', 'Communication Applied to Sales (Lyon 3)', 'Հաղորդակցությունը վաճառքում (Լիոն 3)', 4),
    gradebookCourse('marketing-y3-s2-05', 'Marketing Mix / Strategic and Operational Marketing', 'Մարքեթինգ միքս / ռազմավարական և օպերացիոն մարքեթինգ', 4),
    gradebookCourse('marketing-y3-s2-06', 'Management Digitalization and WEB 3.0', 'Կառավարման թվայնացում և WEB 3.0', 1),
    gradebookCourse('marketing-y3-s2-07', 'Informatics', 'Ինֆորմատիկա', 2),
    gradebookCourse('marketing-y3-s2-08', 'Data Analysis', 'Տվյալների վերլուծություն', 4),
    gradebookCourse('marketing-y3-s2-09', 'Personal and Professional Project', 'Անհատական և մասնագիտական նախագիծ', 1),
    gradebookCourse('marketing-y3-s2-10', 'French', 'Ֆրանսերեն', 3),
    gradebookCourse('marketing-y3-s2-11', 'English', 'Անգլերեն', 1)
  ])
]);

addGradebookYear('finance', 4, [
  gradebookSemester('finance-y4-s1', 'Semester 1 · Modules 4.1–4.3', '1-ին կիսամյակ · Մոդուլներ 4.1–4.3', [
    gradebookCourse('finance-y4-s1-01', 'Customer Needs and Global Banking-Insurance Approach (Lyon 3)', 'Հաճախորդի կարիքների վերլուծություն բանկային և ապահովագրական ոլորտում (Լիոն 3)', 4),
    gradebookCourse('finance-y4-s1-02', 'Customer Relationship in Banking-Insurance Sales (Lyon 3)', 'Հաճախորդների հետ հարաբերություններ բանկային և ապահովագրական վաճառքում (Լիոն 3)', 4),
    gradebookCourse('finance-y4-s1-03', 'Banking Products', 'Բանկային պրոդուկտներ', 4),
    gradebookCourse('finance-y4-s1-04', 'Insurance Products', 'Ապահովագրական պրոդուկտներ', 4),
    gradebookCourse('finance-y4-s1-05', 'Banking Professions', 'Բանկային ոլորտի մասնագիտություններ', 3),
    gradebookCourse('finance-y4-s1-06', 'French (4, Semester 1)', 'Ֆրանսերեն (4, 1-ին կիսամյակ)', 3),
    gradebookCourse('finance-y4-s1-07', 'English (4)', 'Անգլերեն (4)', 2),
    gradebookCourse('finance-y4-s1-08', 'Professional Ethics in Banking and Insurance', 'Բանկային և ապահովագրական ոլորտի մասնագիտական էթիկա', 3),
    gradebookCourse('finance-y4-s1-09', 'Communication, Report and Presentation (Lyon 3)', 'Հաղորդակցություն, հաշվետվություն և պաշտպանություն (Լիոն 3)', 3)
  ]),
  gradebookSemester('finance-y4-s2', 'Semester 2 · Modules 4.4–4.7', '2-րդ կիսամյակ · Մոդուլներ 4.4–4.7', [
    gradebookCourse('finance-y4-s2-01', 'Financial Analysis (Lyon 3)', 'Ֆինանսական վերլուծություն (Լիոն 3)', 3),
    gradebookCourse('finance-y4-s2-02', 'Commercial Negotiation in Banking and Insurance (Lyon 3)', 'Առևտրային բանակցություններ բանկային և ապահովագրական ոլորտում (Լիոն 3)', 3),
    gradebookCourse('finance-y4-s2-03', 'Business Plan / Finance (Lyon 3)', 'Բիզնես պլան / Ֆինանսներ (Լիոն 3)', 3),
    gradebookCourse('finance-y4-s2-04', 'Financial Policy and Management (Lyon 3)', 'Ֆինանսական քաղաքականություն և կառավարում (Լիոն 3)', 3),
    gradebookCourse('finance-y4-s2-05', 'French (4, Semester 2)', 'Ֆրանսերեն (4, 2-րդ կիսամյակ)', 2),
    gradebookCourse('finance-y4-s2-06', 'Service Operations Analysis', 'Ծառայությունների մատուցման ուսումնասիրություն և վերլուծություն', 2),
    gradebookCourse('finance-y4-s2-07', 'Commercial Prospecting Projects', 'Առևտրային ներգրավման նախագծեր', 2),
    gradebookCourse('finance-y4-s2-08', 'Financing Techniques in Banking and Insurance', 'Ֆինանսավորման մեթոդներ բանկային և ապահովագրական ոլորտում', 2),
    gradebookCourse('finance-y4-s2-09', 'Supervised Company Placement', 'Ղեկավարվող պրակտիկա ձեռնարկությունում', 10)
  ])
]);

addGradebookYear('management', 4, [
  gradebookSemester('management-y4-s1', 'Semester 1 · Modules 4.1–4.3', '1-ին կիսամյակ · Մոդուլներ 4.1–4.3', [
    gradebookCourse('management-y4-s1-01', 'Cost Analysis (Lyon 3)', 'Ծախսերի վերլուծություն (Լիոն 3)', 5),
    gradebookCourse('management-y4-s1-02', 'Financial Analysis: Synthesis Documents', 'Ֆինանսական վերլուծություն․ ամփոփիչ փաստաթղթեր', 4),
    gradebookCourse('management-y4-s1-03', 'Banking and Financial Markets', 'Բանկ և ֆինանսական շուկաներ', 4),
    gradebookCourse('management-y4-s1-04', 'French (4, Semester 1)', 'Ֆրանսերեն (4, 1-ին կիսամյակ)', 3),
    gradebookCourse('management-y4-s1-05', 'English (4)', 'Անգլերեն (4)', 3),
    gradebookCourse('management-y4-s1-06', 'Introduction to Audit', 'Աուդիտի հիմունքներ', 4),
    gradebookCourse('management-y4-s1-07', 'Project Management', 'Նախագծերի կառավարում', 4),
    gradebookCourse('management-y4-s1-08', 'Information Systems and Quality Management', 'Տեղեկատվական համակարգեր և որակի կառավարում', 3)
  ]),
  gradebookSemester('management-y4-s2', 'Semester 2 · Modules 4.4–4.6', '2-րդ կիսամյակ · Մոդուլներ 4.4–4.6', [
    gradebookCourse('management-y4-s2-01', 'Business Plan / Management (Lyon 3)', 'Բիզնես պլան / Կառավարում (Լիոն 3)', 4),
    gradebookCourse('management-y4-s2-02', 'Financial Policy and Management (Lyon 3)', 'Ֆինանսական քաղաքականություն և կառավարում (Լիոն 3)', 4),
    gradebookCourse('management-y4-s2-03', 'Banking and Individuals', 'Բանկ և մասնավոր անձինք', 4),
    gradebookCourse('management-y4-s2-04', 'French (4, Semester 2)', 'Ֆրանսերեն (4, 2-րդ կիսամյակ)', 4),
    gradebookCourse('management-y4-s2-05', 'Industrial Economics (Lyon 3)', 'Արդյունաբերական տնտեսագիտություն (Լիոն 3)', 4),
    gradebookCourse('management-y4-s2-06', 'Strategic Management (Lyon 3)', 'Ռազմավարական կառավարում (Լիոն 3)', 4),
    gradebookCourse('management-y4-s2-07', 'International Economics', 'Միջազգային տնտեսագիտություն', 3),
    gradebookCourse('management-y4-s2-08', 'Internship Report', 'Պրակտիկայի հաշվետվություն', 3)
  ])
]);

addGradebookYear('marketing', 4, [
  gradebookSemester('marketing-y4-s1', 'Semester 1 · Modules 1–3', '1-ին կիսամյակ · Մոդուլներ 1–3', [
    gradebookCourse('marketing-y4-s1-01', 'Merchandising (Lyon 3)', 'Մերչենդայզինգ (Լիոն 3)', 5),
    gradebookCourse('marketing-y4-s1-02', 'Marketing Plan (Lyon 3)', 'Մարքեթինգային պլան (Լիոն 3)', 5),
    gradebookCourse('marketing-y4-s1-03', 'Digital Marketing Fundamentals', 'Թվային մարքեթինգի հիմունքներ', 5),
    gradebookCourse('marketing-y4-s1-04', 'Content Marketing and Marketing Psychology', 'Քոնթենթ մարքեթինգ և մարքեթինգի հոգեբանություն', 4),
    gradebookCourse('marketing-y4-s1-05', 'Project Management', 'Նախագծերի կառավարում', 3),
    gradebookCourse('marketing-y4-s1-06', 'Information Systems and Quality Management', 'Տեղեկատվական համակարգեր և որակի կառավարում', 2),
    gradebookCourse('marketing-y4-s1-07', 'AI Applied to Professional Activities', 'Արհեստական բանականությունը մասնագիտական գործունեության մեջ', 2),
    gradebookCourse('marketing-y4-s1-08', 'English', 'Անգլերեն', 1),
    gradebookCourse('marketing-y4-s1-09', 'French', 'Ֆրանսերեն', 3)
  ]),
  gradebookSemester('marketing-y4-s2', 'Semester 2 · Modules 4–7', '2-րդ կիսամյակ · Մոդուլներ 4–7', [
    gradebookCourse('marketing-y4-s2-01', 'Sales Techniques (Lyon 3)', 'Վաճառքի տեխնիկաներ (Լիոն 3)', 5),
    gradebookCourse('marketing-y4-s2-02', 'Business and Crisis Communication (Lyon 3)', 'Բիզնես և ճգնաժամային հաղորդակցություն (Լիոն 3)', 4),
    gradebookCourse('marketing-y4-s2-03', 'Digital Performance / Marketing Performance', 'Թվային և մարքեթինգային արդյունավետություն', 5),
    gradebookCourse('marketing-y4-s2-04', 'Strategic Management (Lyon 3)', 'Ռազմավարական կառավարում (Լիոն 3)', 3),
    gradebookCourse('marketing-y4-s2-05', 'Business Plan (Lyon 3)', 'Բիզնես պլան (Լիոն 3)', 4),
    gradebookCourse('marketing-y4-s2-06', 'Industrial Economics (Lyon 3)', 'Արդյունաբերական տնտեսագիտություն (Լիոն 3)', 2),
    gradebookCourse('marketing-y4-s2-07', 'International Economics', 'Միջազգային տնտեսագիտություն', 2),
    gradebookCourse('marketing-y4-s2-08', 'French', 'Ֆրանսերեն', 2),
    gradebookCourse('marketing-y4-s2-09', 'Professional Internship', 'Մասնագիտական պրակտիկա', 3)
  ])
]);

// Reusable blocks for years/faculties whose official Moodle/plan data has not
// yet been added. These are labels only; they do not imply an official course list.
const gradebookGenericBlockTemplates = [
  { id: 'semester-1', names: ['Semester 1', '1-ին կիսամյակ', '1-й семестр', 'Semestre 1'], courses: [] },
  { id: 'semester-2', names: ['Semester 2', '2-րդ կիսամյակ', '2-й семестр', 'Semestre 2'], courses: [] },
  { id: 'module-1', names: ['Module 1', 'Մոդուլ 1', 'Модуль 1', 'Module 1'], courses: [] },
  { id: 'module-2', names: ['Module 2', 'Մոդուլ 2', 'Модуль 2', 'Module 2'], courses: [] },
  { id: 'electives', names: ['Elective block', 'Կամընտրական բլոկ', 'Блок по выбору', 'Bloc optionnel'], courses: [] },
  { id: 'custom-block', names: ['Other block', 'Այլ բլոկ', 'Другой блок', 'Autre bloc'], courses: [] }
];

// Editable default component weights for the weighted gradebook. The public
// UFAR study-plan files list ECTS credits but do not publish exam-component
// weights, so 40/60 is a project default/example, not an official UFAR rule.
// Override `assessmentWeights` on any individual course to match its syllabus.
const gradebookDefaultAssessmentWeights = [40, 60];
for (const faculty of gradebookFacultyCatalog) {
  for (const blocks of Object.values(faculty.years || {})) {
    for (const block of blocks) {
      for (const course of block.courses || []) {
        if (!Array.isArray(course.assessmentWeights)) {
          course.assessmentWeights = gradebookDefaultAssessmentWeights.slice();
        }
      }
    }
  }
}
;

/* Verified assessment weights */
// Manually checked against the first-semester Moodle coefficient sheets, page 1.
// Existing saved assessments keep their original weights and grades.
const moodleWeightSets = {};
function verifiedWeightSet(id, weights, file) {
  moodleWeightSets[id] = {weights, file};
}
for (const suffix of ['101','102','103','201']) verifiedWeightSet('it-a1-'+suffix,[40,60],'IMA 1.pdf');
for (const suffix of ['202','203','405','406']) verifiedWeightSet('it-a1-'+suffix,[70,30],'IMA 1.pdf');
verifiedWeightSet('it-a1-401',[80,20],'IMA 1.pdf');
for (const suffix of ['402','403','404','407','408']) verifiedWeightSet('it-a1-'+suffix,[100],'IMA 1.pdf');
const lawWeights = [[30,60,10],[35,50,15],[40,60],[100],[80,20],[80,20],[100],[80,20],[80,20],[100],[100],[100]];
lawWeights.forEach((weights,i)=>verifiedWeightSet('law-a1-'+(101+i),weights,'Droit 1.pdf'));
for (const faculty of ['finance','management','marketing']) {
  const prefix = faculty+(faculty==='marketing'?'-a1-':'-s1-');
  const file = {finance:'Finances 1.pdf',management:'Gestion 1.pdf',marketing:'Marketing 1.pdf'}[faculty];
  const weights = [[40,60],[faculty==='marketing'?40:50,faculty==='marketing'?60:50],[40,60],[100],[80,20],[80,20],[40,60],[80,20],[80,20],[100],[100],[100]];
  if(faculty==='management') weights[4]=[100];
  weights.forEach((value,i)=>verifiedWeightSet(prefix+(101+i),value,file));
}
// The source header for this second-year plan also prints 2024–2025.
// Keep that provenance in the module label and expose the complete PDF in Scolarité.
const imaYearTwo = [
  ['B1','7',[['Applied Statistics','Կիրառական վիճակագրություն',3,[40,60]],['Discrete Mathematics','Դիսկրետ մաթեմատիկա',3,[40,60]]]],
  ['B1','8',[['C Programming','C ծրագրավորում',3,[30,50,20]],['Computer Science','Համակարգչային գիտություն',3,[20,80]]]],
  ['B1','9',[['Physics','Ֆիզիկա',6,[40,50,10]]]],
  ['B1','10',[['Management','Կառավարում',3,[20,80]],['Project S1 · Digital manufacturing','Նախագիծ S1 · թվային արտադրություն',3,[100]]]],
  ['B1','11',[['French 3','Ֆրանսերեն 3',4,[80,20]]]],
  ['B1','12',[['English 3','Անգլերեն 3',2,[80,20]]]],
  ['B2','13',[['Numerical Methods','Թվային մեթոդներ',3,[100]],['Logic 1','Տրամաբանություն 1',3,[100]]]],
  ['B2','14',[['Information Theory','Ինֆորմացիայի տեսություն',3,[100]],['Computer Architecture 1','Համակարգիչների ճարտարապետություն 1',3,[100]]]],
  ['B2','15',[['Algorithms','Ալգորիթմներ',6,[100]]]],
  ['B2','16',[['Applied Physics for Computer Science','Կիրառական ֆիզիկա ինֆորմատիկայի համար',3,[100]],['Project S2','Նախագիծ S2',3,[100]]]],
  ['B2','17',[['French 4','Ֆրանսերեն 4',4,[100]]]],
  ['B2','18',[['English 4','Անգլերեն 4',2,[100]]]],
];
addGradebookYear('informatics',2,imaYearTwo.map(([semester,block,rows])=>({
  id:'moodle-it-y2-'+block,
  names:[`${semester} · Module ${block}`,`${semester} · Մոդուլ ${block}`,`${semester} · Модуль ${block}`,`${semester} · Module ${block}`],
  source:'Maquettes_IMA_2026-2027.pdf · page 2 (header 2024–2025)',
  courses:rows.map(([en,hy,credits,weights],i)=>{
    const id='moodle-it-y2-'+block+'-'+i;
    if(semester==='B1' && block!=='10' || semester==='B1' && i===0) verifiedWeightSet(id,weights,'IMA 2.pdf');
    return {id,names:[en,hy,en,en],credits,assessmentWeights:weights,weightMode:semester==='B2'||block==='10'&&i===1?'final':'source'};
  }),
})));
for(const faculty of gradebookFacultyCatalog) {
  for(const blocks of Object.values(faculty.years)) {
    for(const block of blocks) for(const course of block.courses) {
      const source=moodleWeightSets[course.id];
      if(source) {
        course.assessmentWeights=source.weights.slice();
        course.weightSource=source.file;
      }
    }
  }
}
;

/* Master programs */
// Transcribed from the supplied Moodle study plans, December 8, 2026.
// Original French titles are retained in EN/RU when no translated title exists.
// [100] means final-result entry; component weights have not been verified.
const masterSources={management:'Maquettes_Gestion_rectif_2026-2027.pdf',marketing:'Maquettes_Marketing_2026-2027.pdf',informatics:'Maquettes_IMA_2026-2027.pdf',private:'Maquettes_Master 1,2_Droit_IntI PRIVE_2026-2027.pdf',public:'Maquettes_Master 1,2_Droit_IntI PUBLIC et PENAL.pdf'};
function academicBlock(faculty,year,code,label,rows,source,page,extra={}) {
  const id=`moodle-${faculty}-y${year}-${code}`;
  const block={id,names:label,source:source+' · p. '+page,sourceFile:source,sourcePage:page,...extra,
    courses:rows.map(([fr,hy,credits,options={}],i)=>({id:id+'-'+(i+1),names:[fr,hy,fr,fr],credits,assessmentWeights:[100],weightMode:'final',...options}))};
  const f=gradebookFacultyCatalog.find(f=>f.id===faculty);(f.years[year]??=[]).push(block);return block;
}
const semNames=(m,s)=>[`M${m} · Semester ${s}`,`Մ${m} · Կիսամյակ ${s}`,`М${m} · Семестр ${s}`,`M${m} · Semestre ${s}`];
const french=(n)=>['Français','Ֆրանսերեն',n];
const methodology=['Méthodologie et préparation de la note de synthèse (Lyon 3)','Ամփոփիչ աշխատանքի մեթոդոլոգիա (Լիոն 3)',0];
const managementMasters=[
  [5,1,[
    ["Financement de l’entreprise (Lyon 3)",'Ձեռնարկության ֆինանսավորում (Լիոն 3)',5],
    ['Gestion de trésorerie (Lyon 3)','Դրամական միջոցների կառավարում (Լիոն 3)',5],
    ["Évaluation d’entreprise",'Ձեռնարկության գնահատում',4],['Normes IFRS','Հաշվապահական հաշվառման միջազգային ստանդարտներ',4],
    ["Théorie financière et choix d’investissements",'Ֆինանսների տեսություն և ներդրումներ',4],
    ['Digitalisation du management et WEB 3.0 (N2)','Կառավարման թվայնացում և WEB 3.0',3],
    ['Management interculturel','Միջմշակութային կառավարում',3],french(2),methodology]],
  [5,2,[['RSE et développement durable (Lyon 3)','Սոցիալական պատասխանատվություն և կայուն զարգացում (Լիոն 3)',5],
    ['Stratégie financière (Lyon 3)','Ֆինանսական ռազմավարություն (Լիոն 3)',5],['Conduite du changement','Փոփոխությունների կառավարում',4],
    ['Stratégie bancaire','Բանկային ռազմավարություն',4],['Analyse financière : tableaux de flux','Ֆինանսական վերլուծություն․ հոսքերի աղյուսակներ',5],french(3),
    ['Stage, note de synthèse et soutenance','Պրակտիկա, ամփոփիչ աշխատանք և պաշտպանություն',4]]],
  [6,1,[['Contrôle de gestion (Lyon 3)','Կառավարչական վերահսկողություն (Լիոն 3)',4],['Finance internationale (Lyon 3)','Միջազգային ֆինանսներ (Լիոն 3)',4],
    ['Ingénierie patrimoniale (Lyon 3)','Գույքային ինժեներիա (Լիոն 3)',4],['Assurances','Ապահովագրություն',3],
    ['Audits internes et externes','Ներքին և արտաքին աուդիտ',3],['Comptes consolidés','Համախմբված հաշվետվություններ',3],
    ['Gestion des risques financiers','Ֆինանսական ռիսկերի կառավարում',3],['Excel avancé','Excel-ի բարձրագույն հմտություններ',3],french(3),methodology]],
  [6,2,[['Diagnostic de la performance et de la situation financière (Lyon 3)','Գործունեության արդյունքների և ֆինանսական վիճակի ախտորոշում (Լիոն 3)',4],
    ['Ingénierie financière (Lyon 3)','Ֆինանսական ինժեներիա (Լիոն 3)',4],["Jeu d’entreprise (Lyon 3)",'Ձեռնարկատիրական խաղ (Լիոն 3)',3],
    ['Financement de marché','Ֆինանսական շուկաներ',2],['Fiscalité des décisions financières','Ֆինանսական որոշումների հարկում',2],
    ['Fiscalité internationale','Միջազգային հարկեր',3],french(2),['Parcours en entreprise tutoré · écrit 2 / oral 8 ECTS','Պրակտիկա և պաշտպանություն · գրավոր 2 / բանավոր 8 ECTS',10]]]
];
managementMasters.forEach(([y,s,rows])=>academicBlock('management',y,'s'+s,semNames(y-4,s),rows,masterSources.management,y===5?5:6));
// UFAR links this plan from Finance and Control. Its headings say Master de Gestion.
const financeMasterSource='https://www.ufar.am/storage/uploads/Maquettes_Finance_Master.pdf';
const financeMasterNotice=['UFAR links this plan from Finance, while the PDF heading says Management.','ՀՖՀՀ-ի Ֆինանսների էջը հղում է այս պլանին։ PDF-ի վերնագրում գրված է «Կառավարում»։','УФАР ссылается на этот план со страницы финансовой программы. В PDF указано «Управление».','La page Finance de l’UFAR renvoie vers ce plan, dont le titre indique « Gestion ».'];
managementMasters.forEach(([y,s,rows])=>academicBlock('finance',y,'s'+s,semNames(y-4,s),rows,'Maquettes_Finance_Master.pdf',y-4,{sourceUrl:financeMasterSource,notice:financeMasterNotice}));
const marketingMasters=[
 [5,1,[["Approche de la vente en multicanal (Lyon 3)",'Բազմալիքային վաճառքի մոտեցում (Լիոն 3)',4],['Marketing bancaire','Բանկային մարքեթինգ',4],
 ['Gestion de la relation client et outils CRM (Lyon 3)','Հաճախորդների հետ հարաբերությունների կառավարում և CRM (Լիոն 3)',4],
 ['Management interculturel','Միջմշակութային կառավարում',3],['Économie des médias','Մեդիա էկոնոմիկա',4],['Comportement du consommateur','Սպառողի վարքագիծ',4],
 ['Budget stratégique marketing (Lyon 3)','Ռազմավարական մարքեթինգային բյուջե (Լիոն 3)',5],methodology,french(2)]],
 [5,2,[['Marketing alimentaire (Lyon 3)','Սննդամթերքի մարքեթինգ (Լիոն 3)',4],['Luxury & Fashion marketing','Լյուքս դասի ապրանքների և նորաձևության մարքեթինգ',4],
 ['Conduite du changement','Փոփոխությունների կառավարում',4],['Marketing international (Lyon 3)','Միջազգային մարքեթինգ (Լիոն 3)',4],
 ['RSE et développement durable (Lyon 3)','Սոցիալական պատասխանատվություն և կայուն զարգացում (Լիոն 3)',4],['Publicité','Գովազդ',4],french(2),
 ['Stage, note de synthèse et soutenance','Պրակտիկա, ամփոփիչ աշխատանք և պաշտպանություն',4]]],
 [6,1,[['Design et packaging','Դիզայն և փաթեթավորում',4],['Analyse des données de panels (Lyon 3)','Հարցումների տվյալների վերլուծություն (Լիոն 3)',4],
 ["Management des forces de vente et plan d’actions commerciales (Lyon 3)",'Վաճառքի աշխատուժի կառավարում և առևտրային գործունեություն (Լիոն 3)',4],
 ['Creative / Content / Digital marketing','Կրեատիվ, քոնթենթ և թվային մարքեթինգ',3],['Neuromarketing (Lyon 3)','Նեյրոմարքեթինգ (Լիոն 3)',3],
 ['Transports internationaux et logistique','Միջազգային տրանսպորտ և լոգիստիկա',2],['Event marketing','Իվենթ մարքեթինգ',3],['Droit du marketing','Մարքեթինգի ոլորտի իրավունք',2],
 ['Conception et lancement de nouveaux produits','Նոր ապրանքների մշակում և թողարկում',3],french(2),['Méthodologie du mémoire (Lyon 3)','Դիպլոմային աշխատանքի մեթոդոլոգիա (Լիոն 3)',0]]],
 [6,2,[['Marketing cross canal et expérience client (Lyon 3)','Միջալիքային մարքեթինգ և հաճախորդների փորձ (Լիոն 3)',4],["Jeu d’entreprise (Lyon 3)",'Ձեռնարկատիրական խաղ (Լիոն 3)',3],
 ['Gestion de la marque (Lyon 3)','Ապրանքանիշի կառավարում (Լիոն 3)',4],['Achats internationaux','Միջազգային գնումներ',3],
 ['Marketing des organisations touristiques','Տուրիստական կազմակերպությունների մարքեթինգ',4],french(2),
 ['Stage · mémoire écrit','Պրակտիկա · գրավոր աշխատանք',2],['Stage · soutenance orale','Պրակտիկա · բանավոր պաշտպանություն',8]]]
];
marketingMasters.forEach(([y,s,rows])=>academicBlock('marketing',y,'s'+s,semNames(y-4,s),rows,masterSources.marketing,y===5?5:6));

const lawCommon={
 '5-1':[['Droit international privé','Միջազգային մասնավոր իրավունք',4],['Droit pénal des affaires','Տնտեսական գործունեության դեմ ուղղված հանցագործություններ',4],
 ["Droit international privé de l’UE (Lyon 3)",'ԵՄ միջազգային մասնավոր իրավունք (Լիոն 3)',5],['Culture numérique, droit et éthique (Lyon 3)','Թվային մշակույթ, իրավունք և էթիկա (Լիոն 3)',3],french(2)],
 '5-2':[['Droit du numérique','Նորագույն տեխնոլոգիաներ և իրավունք',5],['Grands systèmes juridiques contemporains (Lyon 3)','Ժամանակակից իրավական համակարգեր (Լիոն 3)',4],
 ['Droit pénal des affaires internationales','Միջազգային ձեռնարկատիրական քրեական իրավունք',3],['Techniques et habiletés de négociation','Բանակցային հմտություններ',2],french(2),['Stage et présentation orale','Պրակտիկա և բանավոր պաշտպանություն',5]],
 '6-1':[['Common Law (en anglais)','Նախադեպային իրավունք (անգլերեն)',4],['Arbitrage international et MARD','Միջազգային արբիտրաժ և վեճերի այլընտրանքային լուծում',4],
 ['Méthodologie du mémoire (Lyon 3)','Դիպլոմային աշխատանքի մեթոդոլոգիա (Լիոն 3)',0],['Droit du numérique : approche comparée internationale et européenne (Lyon 3)','Թվային իրավունք․ միջազգային և եվրոպական համեմատական մոտեցում (Լիոն 3)',5],
 ['Techniques contractuelles','Պայմանագրերի կազմման տեխնիկա',3],french(2)],
 '6-2':[['Droit fiscal international (Lyon 3)','Միջազգային հարկային իրավունք (Լիոն 3)',5],['Économie et commerce internationaux','Միջազգային տնտեսագիտություն և առևտուր',2],
 ['Droit économique européen et international et droit des investissements','Եվրոպական և միջազգային տնտեսական իրավունք և ներդրումների իրավունք',3],french(2),['Stage, mémoire écrit et soutenance','Պրակտիկա, դիպլոմային աշխատանք և պաշտպանություն',10]]
};
const lawSpecial={private:{
 '5-1':[['Droit des sûretés','Պարտավորությունների կատարման ապահովման իրավունք',2],['Introduction à la comptabilité','Հաշվապահության հիմունքներ',2],['Financement des entreprises','Կորպորատիվ ֆինանսների իրավունք',3],['Droit de la concurrence','Մրցակցային իրավունք',5]],
 '5-2':[['Droit de la propriété industrielle : marques et signes distinctifs (Lyon 3)','Արդյունաբերական սեփականության իրավունք․ ապրանքային նշաններ (Լիոն 3)',5],['Droit civil : les successions','Քաղաքացիական իրավունք․ ժառանգություն',4]],
 '6-1':[['Droit douanier','Մաքսային իրավունք',3],['Contrats du commerce international','Միջազգային առևտրային պայմանագրեր',5],['Fiscalité des sociétés','Ընկերությունների հարկեր',2],['Droit de la construction','Շինարարական իրավունք',2]],
 '6-2':[['Procédure collective','Սնանկության ընթացակարգեր',3],['Droit européen des entreprises (Lyon 3)','ԵՄ ձեռնարկատիրական իրավունք (Լիոն 3)',5]]
},public:{
 '5-1':[['Droit pénal international (Lyon 3)','Միջազգային քրեական իրավունք (Լիոն 3)',5],['DIP approfondi : obligations et responsabilités internationales','Միջազգային հանրային իրավունք․ պարտավորություններ և պատասխանատվություն',4],['Droit approfondi de la Convention EDH','Մարդու իրավունքների եվրոպական կոնվենցիայի խորացված իրավունք',3]],
 '5-2':[['Culture juridique et philosophie du droit (Lyon 3)','Իրավական մշակույթ և իրավունքի փիլիսոփայություն (Լիոն 3)',3],['Droit international humanitaire et sécurité internationale','Միջազգային մարդասիրական իրավունք և անվտանգություն',3],['Cybersécurité et droit des institutions policières internationales','Կիբեռանվտանգություն և ոստիկանական միջազգային կառույցների իրավունք',3]],
 '6-1':[['Droit des contrats publics (Lyon 3)','Հանրային պայմանագրերի իրավունք (Լիոն 3)',3],['Justice pénale pour mineurs : approche comparée','Անչափահասների քրեական արդարադատություն․ համեմատական մոտեցում',3],['Droit pénal avancé et comparé et nouvelles formes de criminalité','Խորացված և համեմատական քրեական իրավունք և հանցագործության նոր ձևեր',4],['Droit de la sécurité intérieure','Ներքին անվտանգության իրավունք',2]],
 '6-2':[['Justice réparatrice en droit pénal','Վերականգնողական արդարադատություն քրեական իրավունքում',3],["Droit de l’urbanisme (Lyon 3)",'Քաղաքաշինության իրավունք (Լիոն 3)',5]]
}};
for(const track of ['private','public'])for(const y of [5,6])for(const s of [1,2]){
 const name=track==='private'?['Private & comparative law','Մասնավոր և համեմատական իրավունք','Частное и сравнительное право','Droit privé et comparé']:['Public & criminal law','Հանրային և քրեական իրավունք','Публичное и уголовное право','Droit public et pénal'];
 academicBlock('law',y,track+'-s'+s,semNames(y-4,s).map((v,i)=>name[i]+' · '+v),[...lawCommon[y+'-'+s],...lawSpecial[track][y+'-'+s]],masterSources[track],y-4,{track});
}

const imaBachelor={
 '3-1':[['Systèmes 1','Օպերացիոն համակարգեր 1',3],['Architecture des machines 2','Համակարգիչների ճարտարապետություն 2',3],['Logique 2','Մաթեմատիկական տրամաբանություն 2',3],
 ["Maths pour l’informatique : algèbre et modélisation",'Մաթեմատիկան ինֆորմատիկայում․ հանրահաշիվ և մոդելավորում',3],['Réseaux 1','Համակարգչային ցանցեր 1',3],['Interaction homme-machine','Մարդ-համակարգիչ փոխազդեցություն',3],
 ['Algorithmique et programmation','Ալգորիթմներ և ծրագրավորման լեզուներ',6],['Projet S3','Նախագիծ S3',3],['Français 5','Ֆրանսերեն 5',2],['Anglais 5','Անգլերեն 5',1]],
 '3-2':[['Systèmes 2','Օպերացիոն համակարգեր 2',3],['Architecture des machines 3','Համակարգիչների ճարտարապետություն 3',3],['Complexité','Բարդության տեսություն',3],['Bases de données 1','Տվյալների հենքեր 1',3],
 ['Réseaux 2','Համակարգչային ցանցեր 2',3],['Programmation orientée objet 1','Օբյեկտ-կողմնորոշված ծրագրավորում 1',3],['Structures de données','Տվյալների կառուցվածքներ',6],['Projet S4','Նախագիծ S4',3],['Français 6 (B1)','Ֆրանսերեն 6 (B1)',2],['Anglais 6','Անգլերեն 6',1]],
 '4-1':[['Programmation système','Համակարգային ծրագրավորում',3],['Programmation parallèle','Զուգահեռ ծրագրավորում',3],['Programmation fonctionnelle et types abstraits','Ֆունկցիոնալ ծրագրավորում և վերացական տվյալների տիպեր',3],
 ['Probabilités et statistiques','Հավանականությունների տեսություն և վիճակագրություն',3],['Graphes','Գրաֆների տեսություն',3],['Langages et automates','Ավտոմատների տեսություն և ֆորմալ լեզուներ',3],['Réseaux 3','Համակարգչային ցանցեր 3',3],
 ['Programmation orientée objet 2','Օբյեկտ-կողմնորոշված ծրագրավորում 2',3],['Projet S5','Նախագիծ S5',3],['Français 7','Ֆրանսերեն 7',2],['Anglais 7','Անգլերեն 7',1]],
 '4-2':[['Informatique graphique, traitement et analyse d’image','Համակարգչային գրաֆիկա, պատկերների մշակում և վերլուծություն',3],['Types abstraits et programmation fonctionnelle avancée','Ընդլայնված ֆունկցիոնալ ծրագրավորում և վերացական տվյալների տիպեր',3],
 ['Traitement du signal','Ազդանշանի մշակում',3],['Génie logiciel','Ծրագրային ճարտարագիտություն',3],['Sécurité informatique','Համակարգչային անվտանգություն',3],['Bases de données 2','Տվյալների հենքեր 2',3],['Intelligence artificielle','Արհեստական բանականություն',3],['Stage','Արտադրական պրակտիկա',6],['Français 8','Ֆրանսերեն 8',3]]
};
for(const [key,rows]of Object.entries(imaBachelor)){const[y,s]=key.split('-').map(Number);academicBlock('informatics',y,'s'+s,[`Year ${y} · Semester ${s}`,`${y}-րդ կուրս · Կիսամյակ ${s}`,`Курс ${y} · Семестр ${s}`,`Année ${y} · Semestre ${s}`],rows,masterSources.informatics,y);}
const choice=(group,variant)=>({choiceGroup:group,choiceVariant:variant});
function imaMasterBlock(year,semester,module,rows,notice){
 const semesterNames=semNames(year-4,semester);
 const labels=semesterNames.map((name,i)=>name+' · '+['Module','Մոդուլ','Модуль','Module'][i]+' '+module);
 academicBlock('informatics',year,'m'+module,labels,rows,masterSources.informatics,year,{semesterGroup:'ima-master-s'+semester,semesterNames,notice});
}
imaMasterBlock(5,1,1,[
 ['Parallélisme','Զուգահեռ ծրագրավորում',6],['Calcul scientifique et apprentissage automatique','Գիտական ծրագրավորում և մեքենայական ուսուցում',6],['Algorithmique avancée','Ընդլայնված ալգորիթմներ',6],
 ['Théorie des langages','Ֆորմալ լեզուների տեսություն',6],['Modélisation, conception et développement collaboratif','Մոդելավորում, նախագծում և համատեղ մշակում',6],
 ['Langue vivante · facultatif, supplément au diplôme','Օտար լեզու · կամընտրական, դիպլոմի հավելված',2,{excludeFromGpa:true}]
]);
imaMasterBlock(5,2,2,[
 ['Traitement de données 1 : image, son et texte','Տվյալների մշակում 1․ պատկեր, ձայն և տեքստ',6],['Intelligence artificielle 1','Արհեստական բանականություն 1',6],
 ['Informatique graphique 1 · option A','Համակարգչային գրաֆիկա 1 · ընտրովի A',3,choice('m1-graphics')],['Systèmes multi-agents · option A','Բազմագործակալ համակարգեր · ընտրովի A',3,choice('m1-graphics')]
]);
imaMasterBlock(5,2,3,[
 ['Travaux d’initiation à la recherche-projet','Հետազոտական նախագիծ',6],['Stage · option B','Պրակտիկա · ընտրովի B',6,choice('m1-project')],['Travaux d’étude et de recherche · option B','Գիտահետազոտական նախագիծ · ընտրովի B',6,choice('m1-project')]
]);
imaMasterBlock(5,2,4,[['Langue vivante','Օտար լեզու',3]]);
const imaM2Note=['Source totals conflict; verify your selected options with the programme.','Աղբյուրի հանրագումարները հակասում են․ ընտրովի առարկաները ճշտիր ծրագրով։','Итоги в источнике расходятся; уточните выбранные дисциплины.','Les totaux de la source divergent ; vérifiez vos options.'];
imaMasterBlock(6,1,5,[
 ['Chef d’œuvre','Մագիստրոսական թեզ',3],['Intelligence artificielle 2','Արհեստական բանականություն 2',6],['Traitement des données 2 : son, images et vision','Տվյալների մշակում 2․ ձայն, պատկեր և համակարգչային տեսողություն',6],
 ['Graph mining et modèles pour les mégadonnées','Գրաֆների բացահայտում և մոդելներ մեծ տվյալների համար',6],['Informatique graphique 2 · option','Համակարգչային գրաֆիկա 2 · ընտրովի',6,choice('m2-s1')],
 ['Traitement du signal et applications en imagerie · option','Ազդանշանի մշակում և կիրառություններ պատկերներում · ընտրովի',6,choice('m2-s1')],['Traitement automatique du langage naturel · option','Բնական լեզվի մշակում · ընտրովի',3,choice('m2-s1','paired')],
 ['IA et décision · option','ԱԲ և որոշումների կայացում · ընտրովի',3,choice('m2-s1','paired')]
],imaM2Note);
imaMasterBlock(6,1,6,[['Langue vivante','Օտար լեզու',3]],imaM2Note);
imaMasterBlock(6,2,7,[
 ['Chef d’œuvre','Մագիստրոսական թեզ',3],['Intelligence artificielle 3 · option A','Արհեստական բանականություն 3 · ընտրովի A',3,choice('m2-s2-a')],['Imagerie computationnelle · option A','Հաշվարկային պատկերների մշակում · ընտրովի A',3,choice('m2-s2-a')],
 ['Informatique graphique 3 · option B','Համակարգչային գրաֆիկա 3 · ընտրովի B',3,choice('m2-s2-b')],['Représentation des connaissances en logique · option B','Գիտելիքների ներկայացում տրամաբանությամբ · ընտրովի B',3,choice('m2-s2-b')],
 ['Systèmes de traitement des requêtes parallèles et inférences · option C','Զուգահեռ հարցումների մշակման և արտածման համակարգեր · ընտրովի C',6,choice('m2-s2-c')],['Vision par ordinateur · option C','Համակարգչային տեսողություն · ընտրովի C',3,choice('m2-s2-c','paired')],['Traitement automatique de la parole · option C','Խոսքի ավտոմատ մշակում · ընտրովի C',3,choice('m2-s2-c','paired')]
],imaM2Note);
imaMasterBlock(6,2,8,[['Stage · 5 mois','Պրակտիկա · 5 ամիս',15]],imaM2Note);

function academicPlanSource(block){
 if(block.sourceUrl)return block.sourceUrl+'#page='+block.sourcePage;
 if(block.sourceFile){
  const url=availableAcademicUrl('moodle-files/01_Curricula/'+encodeURIComponent(block.sourceFile));
  return url ? url+'#page='+block.sourcePage : academicMoodleUrl;
 }
 return '';
}

function lookupAcademicCourse(id){for(const f of gradebookFacultyCatalog)for(const blocks of Object.values(f.years))for(const b of blocks){const c=b.courses.find(c=>c.id===id);if(c)return c;}return null;}
