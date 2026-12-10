/* Informatics Year 1 workbook */
const curriculumKey = 'ufar-year-one-v1';
let savedYearGrades = loadYearGrades();
function loadYearGrades() {
  try {
    const saved = JSON.parse(pref(curriculumKey, '{}'));
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch { return {}; }
}
const yearFields = new Map();
const yearBlocks = new Map();
const yearSemesters = new Map();
const yearPanels = new Map();
const courseLabels = [];
let workbookOverview = null;

function makeYearOne() {
  for (const semester of curriculum) {
    const section = node('section', '', 'year-semester');
    section.id = `year-panel-${semester.id}`;
    const heading = node('h3', semester.id);
    heading.id = `year-heading-${semester.id}`;
    section.setAttribute('aria-labelledby', heading.id);
    const picker = button(semester.id, () => showYearSemester(semester.id));
    picker.setAttribute('aria-controls', section.id);
    $('year-switch').append(picker);
    yearPanels.set(semester.id, {section, picker});
    const summary = node('div', '', 'answer semester-answer');
    const caption = node('small', '');
    caption.dataset.t = '53';
    const result = node('strong', '—');
    summary.append(caption, result);
    yearSemesters.set(semester.id, result);
    section.append(heading, summary);
    for (const block of semester.blocks) {
      const card = node('section', '', 'year-block');
      const header = node('div', '', 'section-head');
      const heading = node('h4', '');
      const status = node('span', '', 'block-status');
      const score = node('b', '—');
      const title = node('div', '');
      header.append(title, status);
      title.append(heading, score);
      yearBlocks.set(block.id, { heading, status, score });
      card.append(header);
      for (const [index, course] of block.courses.entries()) {
        const field = node('label', '', 'year-course');
        const name = node('span', '');
        const credit = node('small', `${course.credits} ECTS`);
        const input = node('input', '');
        input.type = 'number';
        input.min = '0';
        input.max = '20';
        input.step = 'any';
        input.placeholder = '—';
        const previous = savedYearGrades[course.row];
        if (Number.isFinite(previous) && previous >= 0 && previous <= 20) input.value = previous;
        yearFields.set(course.row, input);
        courseLabels.push({ name, input, course });
        input.oninput = () => {
          if (input.validity.valid) {
            if (input.value === '') delete savedYearGrades[course.row];
            else savedYearGrades[course.row] = input.valueAsNumber;
            set(curriculumKey, JSON.stringify(savedYearGrades));
            renderPlan();
          }
          updateYearOne();
        };
        input.addEventListener('keydown', event => {
          const next = block.courses[index + 1];
          if (event.key === 'Enter' && input.validity.valid && next) {
            event.preventDefault();
            yearFields.get(next.row).focus();
          }
        });
        const text = node('span', '');
        text.append(name, credit);
        field.append(text, input);
        card.append(field);
      }
      const hint = node('div', '', 'muted block-hint');
      hint.setAttribute('aria-live', 'polite');
      card.append(hint);
      yearBlocks.get(block.id).hint = hint;
      section.append(card);
    }
    $('year-semesters').append(section);
  }
  showYearSemester(curriculum[0].id);
}

function showYearSemester(id) {
  for (const [semesterId, {section, picker}] of yearPanels) {
    const selected = semesterId === id;
    section.hidden = !selected;
    picker.setAttribute('aria-pressed', String(selected));
  }
}

function blockResult(entries) {
  const complete = entries.every(({value}) => Number.isFinite(value));
  if (!complete) return { score: null, passes: false };
  const points = entries.reduce((sum, entry) => sum + Math.round(entry.value * 100) * entry.coefficient, 0);
  const credits = entries.reduce((sum, entry) => sum + entry.coefficient, 0);
  return { score: points / (credits * 100), passes: points >= 1000 * credits };
}

function missingGradeToPass(entries) {
  const missing = entries.filter(entry => !Number.isFinite(entry.value));
  if (!missing.length || missing.length === entries.length) return null;
  const remainingCredits = missing.reduce((sum, entry) => sum + entry.coefficient, 0);
  const outstanding = entries.reduce((sum, entry) => {
    const points = Number.isFinite(entry.value) ? Math.round(entry.value * 100) : 0;
    return sum + (1000 - points) * entry.coefficient;
  }, 0);
  return Math.max(0, Math.ceil(outstanding / (remainingCredits * 50)) / 2);
}

function updateYearOne() {
  const semesterResults = [];
  let completed = 0, passed = 0, creditsTaken = 0, pointsTaken = 0;
  for (const semester of curriculum) {
    const semesterEntries = [];
    for (const block of semester.blocks) {
      const entries = block.courses.map(course => {
        const input = yearFields.get(course.row);
        const valid = input.validity.valid;
        if (valid) input.removeAttribute('aria-invalid');
        else input.setAttribute('aria-invalid', 'true');
        return { value: valid ? input.valueAsNumber : NaN, coefficient: course.credits };
      });
      semesterEntries.push(...entries);
      const { score, passes } = blockResult(entries);
      for (const {value, coefficient} of entries) {
        if (!Number.isFinite(value)) continue;
        completed += 1;
        creditsTaken += coefficient;
        pointsTaken += value * coefficient;
        if (passes || value >= 10) passed += 1;
      }
      const ui = yearBlocks.get(block.id);
      const credits = entries.reduce((sum, entry) => sum + entry.coefficient, 0);
      ui.heading.textContent = `${t(52)} ${block.id} · ${credits} ECTS`;
      ui.score.textContent = score === null ? '—' : `${fmt(score, 3)} / 20`;
      const invalid = block.courses.some(course => !yearFields.get(course.row).validity.valid);
      ui.status.textContent = t(invalid ? 25 : score === null ? 56 : passes ? 54 : 55);
      ui.status.dataset.state = score === null ? '' : passes ? 'good' : 'bad';
      const needed = !invalid && entries.length > 1 ? missingGradeToPass(entries) : null;
      ui.hint.replaceChildren();
      ui.hint.hidden = needed === null;
      if (needed !== null && needed > 20) {
        ui.hint.append(node('strong', t(23)));
      } else if (needed !== null) {
        const pending = block.courses.filter((_, index) => !Number.isFinite(entries[index].value));
        const targets = node('dl', '');
        for (const course of pending) {
          const target = node('div', '');
          target.append(node('dt', course.names[lang]), node('dd', `${fmt(needed)} / 20`));
          targets.append(target);
        }
        ui.hint.append(node('strong', t(pending.length > 1 ? 83 : 59)), targets);
      }
    }
    const { score } = blockResult(semesterEntries);
    semesterResults.push(score);
    yearSemesters.get(semester.id).textContent = score === null ? '—' : `${fmt(score)} / 20`;
  }
  const annual = semesterResults.includes(null) ? null : (semesterResults[0] + semesterResults[1]) / 2;
  $('annual-gpa').textContent = annual === null ? '—' : `${fmt(annual)} / 20`;
  workbookOverview = {completed, passed, creditsTaken, average: creditsTaken ? pointsTaken / creditsTaken : null};
  renderWorkbookHome();
}

function renderWorkbookHome() {
  if (!workbookOverview || $('gradebook-workbook').hidden) return;
  const {completed, passed, creditsTaken, average} = workbookOverview;
  $('home-overall-average').textContent = fmt(average);
  $('home-total-credits').textContent = fmt(creditsTaken, 0);
  $('home-subject-count').textContent = String(completed);
  $('home-passed-count').textContent = String(passed);
}

function translateYearOne() {
  $('year-switch').setAttribute('aria-label', t(62));
  for (const {name, input, course} of courseLabels) {
    name.textContent = course.names[lang];
    input.setAttribute('aria-label', `${course.names[lang]} · ${t(8)}`);
  }
  updateYearOne();
}
makeYearOne();
;

/* Weighted GPA calculations */
(function attachGradebookCore(root) {
  const PASSING_PERCENTAGE = 50; // Legacy percentage scale: 10/20 = 50%.
  const PASS_MARK = 10;
  const MAX_GRADE = 20;
  const examWeights = Object.freeze(Array.from({length: 20}, (_, index) => (index + 1) * 5));
  const stableNumber = value => Number(value.toFixed(10));
  const isHalfPoint = grade => Number.isFinite(grade) && grade >= 0 && grade <= MAX_GRADE
    && Number.isInteger(grade * 2);
  const nextHalfPoint = grade => Math.ceil(stableNumber(grade * 2)) / 2;

  // Legacy helpers are retained for the separate percentage calculator and for
  // migrating gradebooks created by older releases.
  function isValidSubject(subject) {
    if (!subject || typeof subject.name !== 'string' || !subject.name.trim()) return false;
    const credits = Number(subject.credits);
    const percentage = Number(subject.percentage);
    return subject.credits !== '' && Number.isInteger(credits) && credits >= 1 && credits <= 10
      && subject.percentage !== '' && Number.isFinite(percentage) && percentage >= 0 && percentage <= 100;
  }

  function isPassingPercentage(value) {
    return Number.isFinite(value) && value >= PASSING_PERCENTAGE;
  }

  function summarize(subjects) {
    const list = Array.isArray(subjects) ? subjects : [];
    const valid = list.filter(isValidSubject);
    const totalCredits = valid.reduce((sum, subject) => sum + Number(subject.credits), 0);
    const weightedPoints = valid.reduce((sum, subject) => sum + Number(subject.percentage) * Number(subject.credits), 0);
    const average = totalCredits > 0 ? weightedPoints / totalCredits : null;
    return {
      average,
      totalCredits,
      validCount: valid.length,
      totalCount: list.length,
      invalidCount: list.length - valid.length,
      weightedPoints,
      passing: average === null ? null : isPassingPercentage(average),
    };
  }

  function assessSubject(subject, blockSummary) {
    if (!isValidSubject(subject)) return {status: 'incomplete', requiredPercentage: null};
    const percentage = Number(subject.percentage);
    const credits = Number(subject.credits);
    if (isPassingPercentage(percentage)) return {status: 'passed', requiredPercentage: null};
    if (!blockSummary || blockSummary.invalidCount > 0 || blockSummary.average === null) {
      return {status: 'pending', requiredPercentage: null};
    }
    if (blockSummary.average >= PASSING_PERCENTAGE) return {status: 'compensated', requiredPercentage: null};
    const otherWeightedPoints = blockSummary.weightedPoints - percentage * credits;
    const requiredPercentage = (PASSING_PERCENTAGE * blockSummary.totalCredits - otherWeightedPoints) / credits;
    return requiredPercentage <= 100
      ? {status: 'below', requiredPercentage: Math.max(percentage, requiredPercentage)}
      : {status: 'impossible-alone', requiredPercentage};
  }

  function isValidSubjectInfo(subject) {
    if (!subject || typeof subject.name !== 'string' || !subject.name.trim()) return false;
    const credits = Number(subject.credits);
    const catalog = typeof lookupAcademicCourse === 'function' ? lookupAcademicCourse(subject.catalogId) : null;
    return subject.credits !== '' && Number.isInteger(credits) && credits >= 1
      && (credits <= 10 || (catalog?.credits === credits && credits <= 30));
  }

  function summarizeWeightedSubject(subject) {
    const workbookGrade = subject?.workbookFinal;
    const hasWorkbookGrade = workbookGrade !== '' && workbookGrade != null
    && !(typeof workbookGrade === 'string' && workbookGrade.trim() === '')
    && isHalfPoint(Number(workbookGrade));
    const assessments = hasWorkbookGrade ? [{weight: 100, grade: workbookGrade}] : subject?.assessments;
    if (!isValidSubjectInfo(subject) || !Array.isArray(assessments) || assessments.length === 0) {
      return {valid: false, complete: false, credits: 0, earnedGrade: 0, finalGrade: null,
        earnedCreditPoints: 0, remainingWeightedCredits: 0, remainingWeight: 0, invalidAssessments: true};
    }

    const weights = assessments.map(item => Number(item?.weight));
    const weightsValid = weights.every(weight => Number.isFinite(weight) && weight > 0 && weight <= 100)
      && Math.abs(weights.reduce((sum, weight) => sum + weight, 0) - 100) < 1e-8;
    if (!weightsValid) {
      return {valid: false, complete: false, credits: Number(subject.credits), earnedGrade: 0,
        finalGrade: null, earnedCreditPoints: 0, remainingWeightedCredits: 0,
        remainingWeight: 0, invalidAssessments: true};
    }

    let earnedGrade = 0;
    let completedWeight = 0;
    let invalidAssessments = false;
    for (const assessment of assessments) {
      const raw = assessment.grade;
      if (raw === null || raw === undefined || (typeof raw === 'string' && raw.trim() === '')) continue;
      if (typeof raw !== 'number' && typeof raw !== 'string') {
        invalidAssessments = true;
        continue;
      }
      const grade = Number(typeof raw === 'string' ? raw.trim() : raw);
      if (!Number.isFinite(grade) || grade < 0 || grade > MAX_GRADE) {
        invalidAssessments = true;
        continue;
      }
      const weight = Number(assessment.weight);
      earnedGrade += grade * weight / 100;
      completedWeight += weight;
    }

    const credits = Number(subject.credits);
    const remainingWeight = Math.max(0, 100 - completedWeight);
    const complete = !invalidAssessments && Math.abs(completedWeight - 100) < 1e-8;
    return {
      valid: !invalidAssessments,
      complete,
      credits,
      earnedGrade: stableNumber(earnedGrade),
      finalGrade: complete ? stableNumber(earnedGrade) : null,
      earnedCreditPoints: stableNumber(earnedGrade * credits),
      remainingWeight,
      remainingWeightedCredits: stableNumber(remainingWeight / 100 * credits),
      invalidAssessments,
    };
  }

  // The gradebook's main unit is a credit-point: grade × assessment weight × ECTS.
  // The block target is ECTS × 10, with grades on the 0–20 scale.
  function summarizeWeightedBlock(subjects) {
    const list = Array.isArray(subjects) ? subjects : [];
    const details = list.map(subject => ({subject, result: summarizeWeightedSubject(subject)}));
    const valid = details.filter(item => isValidSubjectInfo(item.subject));
    const totalCredits = valid.reduce((sum, item) => sum + Number(item.subject.credits), 0);
    const earnedCreditPoints = stableNumber(valid.reduce((sum, item) => sum + item.result.earnedCreditPoints, 0));
    const remainingWeightedCredits = stableNumber(valid.reduce((sum, item) => sum + item.result.remainingWeightedCredits, 0));
    const incompleteCount = details.filter(item => !item.result.complete || !item.result.valid).length;
    const invalidCount = details.filter(item => !isValidSubjectInfo(item.subject) || item.result.invalidAssessments).length;
    const complete = list.length > 0 && invalidCount === 0 && incompleteCount === 0;
    const thresholdPoints = totalCredits * PASS_MARK;
    const deficit = stableNumber(Math.max(0, thresholdPoints - earnedCreditPoints));
    const requiredRemainingAverage = remainingWeightedCredits > 0
      ? stableNumber(Math.max(0, deficit / remainingWeightedCredits))
      : null;

    return {
      totalCredits,
      earnedCreditPoints,
      thresholdPoints,
      deficit,
      remainingWeightedCredits,
      requiredRemainingAverage,
      validCount: details.filter(item => item.result.complete && item.result.valid).length,
      totalCount: list.length,
      invalidCount,
      complete,
      average: complete && totalCredits > 0 ? earnedCreditPoints / totalCredits : null,
      passing: complete ? earnedCreditPoints >= thresholdPoints : null,
      details,
    };
  }

  function summarizeWeightedSubjects(subjects) {
    const list = Array.isArray(subjects) ? subjects : [];
    const details = list.map(subject => ({subject, result: summarizeWeightedSubject(subject)}));
    const complete = details.filter(item => item.result.complete && item.result.valid && isValidSubjectInfo(item.subject));
    const totalCredits = complete.reduce((sum, item) => sum + item.result.credits, 0);
    const weightedPoints = stableNumber(complete.reduce((sum, item) => sum + item.result.finalGrade * item.result.credits, 0));
    const average = totalCredits > 0 ? weightedPoints / totalCredits : null;
    return {
      average,
      totalCredits,
      validCount: complete.length,
      totalCount: list.length,
      invalidCount: list.length - complete.length,
      weightedPoints,
      passing: average === null ? null : average >= PASS_MARK,
    };
  }

  function assessWeightedSubject(subject, blockSummary) {
    const subjectResult = summarizeWeightedSubject(subject);
    if (!isValidSubjectInfo(subject) || subjectResult.invalidAssessments) return {status: 'incomplete', requiredGrade: null};
    if (!subjectResult.complete) return {status: 'pending', requiredGrade: null};
    if (subjectResult.finalGrade >= PASS_MARK) return {status: 'passed', requiredGrade: null};
    if (!blockSummary || !blockSummary.complete) return {status: 'pending', requiredGrade: null};
    if (blockSummary.passing) return {status: 'compensated', requiredGrade: null};

    const otherPoints = blockSummary.earnedCreditPoints - subjectResult.earnedCreditPoints;
    const requiredGrade = (blockSummary.thresholdPoints - otherPoints) / subjectResult.credits;
    return requiredGrade <= MAX_GRADE
      ? {status: 'below', requiredGrade: Math.max(subjectResult.finalGrade, requiredGrade)}
      : {status: 'impossible-alone', requiredGrade};
  }

  function requiredRemainingGrade(earnedGrade, remainingWeight, passMark = PASS_MARK) {
    if (!Number.isFinite(earnedGrade) || earnedGrade < 0 || earnedGrade > MAX_GRADE
      || !Number.isFinite(remainingWeight) || remainingWeight <= 0 || remainingWeight > 100
      || !Number.isFinite(passMark) || passMark < 0 || passMark > MAX_GRADE) {
      return {status: 'invalid', required: null};
    }
    const required = stableNumber((passMark - earnedGrade) * 100 / remainingWeight);
    if (required <= 0) return {status: 'secured', required: 0};
    if (required > MAX_GRADE) return {status: 'impossible', required};
    return {status: 'required', required: nextHalfPoint(required)};
  }

  function requiredFinalExam(currentPoints, examWeight, passMark = PASS_MARK) {
    const noCoursework = examWeight === 100 && Number.isNaN(currentPoints);
    if (!examWeights.includes(examWeight) || (!isHalfPoint(currentPoints) && !noCoursework)) {
      return {status: 'invalid', required: null};
    }
    const earned = examWeight === 100 ? 0 : currentPoints * (100 - examWeight) / 100;
    return requiredRemainingGrade(earned, examWeight, passMark);
  }

  root.UFARGradebookCore = Object.freeze({
    PASSING_PERCENTAGE,
    PASS_MARK,
    MAX_GRADE,
    examWeights,
    isValidSubject,
    isPassingPercentage,
    summarize,
    assessSubject,
    isValidSubjectInfo,
    summarizeWeightedSubject,
    summarizeWeightedBlock,
    summarizeWeightedSubjects,
    assessWeightedSubject,
    isHalfPoint,
    requiredRemainingGrade,
    requiredFinalExam,
  });
})(globalThis);
;

/* Faculty workbooks */
// Module numbers transcribed from the matching Moodle study plans.
const catalogWorkbookModules = {
  "law-y2-s1": [{"module":"2.1","courseIds":["law-y2-s1-01","law-y2-s1-02","law-y2-s1-03","law-y2-s1-04"]},{"module":"2.2","courseIds":["law-y2-s1-05"]},{"module":"2.3","courseIds":["law-y2-s1-06","law-y2-s1-07","law-y2-s1-08","law-y2-s1-09","law-y2-s1-10","law-y2-s1-11","law-y2-s1-12","law-y2-s1-13"]}],
  "law-y2-s2": [{"module":"2.4","courseIds":["law-y2-s2-01","law-y2-s2-02","law-y2-s2-03","law-y2-s2-04","law-y2-s2-05","law-y2-s2-06"]},{"module":"2.5","courseIds":["law-y2-s2-07"]},{"module":"2.6","courseIds":["law-y2-s2-08","law-y2-s2-09","law-y2-s2-10","law-y2-s2-11","law-y2-s2-12","law-y2-s2-13","law-y2-s2-14"]}],
  "law-y3-s3": [{"module":"3.1","courseIds":["law-y3-s3-01","law-y3-s3-02","law-y3-s3-03","law-y3-s3-04","law-y3-s3-05"]},{"module":"3.2","courseIds":["law-y3-s3-06","law-y3-s3-07","law-y3-s3-08","law-y3-s3-09","law-y3-s3-10"]},{"module":"3.3","courseIds":["law-y3-s3-11","law-y3-s3-12"]}],
  "law-y3-s4": [{"module":"3.4","courseIds":["law-y3-s4-01","law-y3-s4-02","law-y3-s4-03","law-y3-s4-04","law-y3-s4-13"]},{"module":"3.5","courseIds":["law-y3-s4-05","law-y3-s4-06","law-y3-s4-07","law-y3-s4-08","law-y3-s4-12","law-y3-s4-14"]},{"module":"3.6","courseIds":["law-y3-s4-09","law-y3-s4-10","law-y3-s4-11"]}],
  "law-y4-s5": [{"module":"4.1","courseIds":["law-y4-s5-01","law-y4-s5-02","law-y4-s5-03","law-y4-s5-11","law-y4-s5-12"]},{"module":"4.2","courseIds":["law-y4-s5-04","law-y4-s5-05","law-y4-s5-06","law-y4-s5-07","law-y4-s5-08","law-y4-s5-13"]},{"module":"4.3","courseIds":["law-y4-s5-09","law-y4-s5-10"]}],
  "law-y4-s6": [{"module":"4.4","courseIds":["law-y4-s6-01","law-y4-s6-02","law-y4-s6-03","law-y4-s6-08"]},{"module":"4.5","courseIds":["law-y4-s6-04","law-y4-s6-05","law-y4-s6-09","law-y4-s6-10"]},{"module":"4.6","courseIds":["law-y4-s6-06"]},{"module":"4.7","courseIds":["law-y4-s6-07"]}],
  "finance-business-y2-s1": [{"module":"2.1","courseIds":["finance-business-y2-s1-01","finance-business-y2-s1-02","finance-business-y2-s1-03"]},{"module":"2.2","courseIds":["finance-business-y2-s1-04"]},{"module":"2.3","courseIds":["finance-business-y2-s1-05","finance-business-y2-s1-06","finance-business-y2-s1-07","finance-business-y2-s1-08","finance-business-y2-s1-09","finance-business-y2-s1-10","finance-business-y2-s1-11","finance-business-y2-s1-12","finance-business-y2-s1-13"]}],
  "finance-business-y2-s2": [{"module":"2.4","courseIds":["finance-business-y2-s2-01","finance-business-y2-s2-02","finance-business-y2-s2-03","finance-business-y2-s2-04"]},{"module":"2.5","courseIds":["finance-business-y2-s2-05"]},{"module":"2.6","courseIds":["finance-business-y2-s2-06","finance-business-y2-s2-07","finance-business-y2-s2-08","finance-business-y2-s2-09","finance-business-y2-s2-10","finance-business-y2-s2-11","finance-business-y2-s2-12","finance-business-y2-s2-13","finance-business-y2-s2-14"]}],
  "finance-business-y3-s1": [{"module":"3.1","courseIds":["finance-business-y3-s1-01","finance-business-y3-s1-02","finance-business-y3-s1-03","finance-business-y3-s1-04"]},{"module":"3.2","courseIds":["finance-business-y3-s1-05","finance-business-y3-s1-06"]},{"module":"3.3","courseIds":["finance-business-y3-s1-07","finance-business-y3-s1-08","finance-business-y3-s1-09","finance-business-y3-s1-10"]}],
  "finance-business-y3-s2": [{"module":"3.4","courseIds":["finance-business-y3-s2-01","finance-business-y3-s2-02","finance-business-y3-s2-03"]},{"module":"3.5","courseIds":["finance-business-y3-s2-04","finance-business-y3-s2-05"]},{"module":"3.6","courseIds":["finance-business-y3-s2-06","finance-business-y3-s2-07","finance-business-y3-s2-08","finance-business-y3-s2-09"]}],
  "management-business-y2-s1": [{"module":"2.1","courseIds":["management-business-y2-s1-01","management-business-y2-s1-02","management-business-y2-s1-03"]},{"module":"2.2","courseIds":["management-business-y2-s1-04"]},{"module":"2.3","courseIds":["management-business-y2-s1-05","management-business-y2-s1-06","management-business-y2-s1-07","management-business-y2-s1-08","management-business-y2-s1-09","management-business-y2-s1-10","management-business-y2-s1-11","management-business-y2-s1-12","management-business-y2-s1-13"]}],
  "management-business-y2-s2": [{"module":"2.4","courseIds":["management-business-y2-s2-01","management-business-y2-s2-02","management-business-y2-s2-03","management-business-y2-s2-04"]},{"module":"2.5","courseIds":["management-business-y2-s2-05"]},{"module":"2.6","courseIds":["management-business-y2-s2-06","management-business-y2-s2-07","management-business-y2-s2-08","management-business-y2-s2-09","management-business-y2-s2-10","management-business-y2-s2-11","management-business-y2-s2-12","management-business-y2-s2-13","management-business-y2-s2-14"]}],
  "management-business-y3-s1": [{"module":"3.1","courseIds":["management-business-y3-s1-01","management-business-y3-s1-02","management-business-y3-s1-03","management-business-y3-s1-04"]},{"module":"3.2","courseIds":["management-business-y3-s1-05","management-business-y3-s1-06"]},{"module":"3.3","courseIds":["management-business-y3-s1-07","management-business-y3-s1-08","management-business-y3-s1-09","management-business-y3-s1-10"]}],
  "management-business-y3-s2": [{"module":"3.4","courseIds":["management-business-y3-s2-01","management-business-y3-s2-02","management-business-y3-s2-03"]},{"module":"3.5","courseIds":["management-business-y3-s2-04","management-business-y3-s2-05"]},{"module":"3.6","courseIds":["management-business-y3-s2-06","management-business-y3-s2-07","management-business-y3-s2-08","management-business-y3-s2-09"]}],
  "finance-y4-s1": [{"module":"4.1","courseIds":["finance-y4-s1-01","finance-y4-s1-02","finance-y4-s1-03","finance-y4-s1-04","finance-y4-s1-05"]},{"module":"4.2","courseIds":["finance-y4-s1-06","finance-y4-s1-07"]},{"module":"4.3","courseIds":["finance-y4-s1-08","finance-y4-s1-09"]}],
  "finance-y4-s2": [{"module":"4.4","courseIds":["finance-y4-s2-01","finance-y4-s2-02","finance-y4-s2-03","finance-y4-s2-04"]},{"module":"4.5","courseIds":["finance-y4-s2-05"]},{"module":"4.6","courseIds":["finance-y4-s2-06","finance-y4-s2-07","finance-y4-s2-08"]},{"module":"4.7","courseIds":["finance-y4-s2-09"]}],
  "management-y4-s1": [{"module":"4.1","courseIds":["management-y4-s1-01","management-y4-s1-02","management-y4-s1-03"]},{"module":"4.2","courseIds":["management-y4-s1-04","management-y4-s1-05"]},{"module":"4.3","courseIds":["management-y4-s1-06","management-y4-s1-07","management-y4-s1-08"]}],
  "management-y4-s2": [{"module":"4.4","courseIds":["management-y4-s2-01","management-y4-s2-02","management-y4-s2-03"]},{"module":"4.5","courseIds":["management-y4-s2-04"]},{"module":"4.6","courseIds":["management-y4-s2-05","management-y4-s2-06","management-y4-s2-07"]},{"module":"4.7","courseIds":["management-y4-s2-08"]}],
  "marketing-y2-s1": [{"module":"2.1","courseIds":["marketing-y2-s1-01","marketing-y2-s1-02","marketing-y2-s1-03"]},{"module":"2.2","courseIds":["marketing-y2-s1-04"]},{"module":"2.3","courseIds":["marketing-y2-s1-05","marketing-y2-s1-06","marketing-y2-s1-07","marketing-y2-s1-08","marketing-y2-s1-09","marketing-y2-s1-10","marketing-y2-s1-11","marketing-y2-s1-12","marketing-y2-s1-13","marketing-y2-s1-14"]}],
  "marketing-y2-s2": [{"module":"2.4","courseIds":["marketing-y2-s2-01","marketing-y2-s2-02","marketing-y2-s2-03","marketing-y2-s2-04"]},{"module":"2.5","courseIds":["marketing-y2-s2-05"]},{"module":"2.6","courseIds":["marketing-y2-s2-06","marketing-y2-s2-07","marketing-y2-s2-08","marketing-y2-s2-09","marketing-y2-s2-10","marketing-y2-s2-11","marketing-y2-s2-12","marketing-y2-s2-13","marketing-y2-s2-14"]}],
  "marketing-y3-s1": [{"module":"3.1","courseIds":["marketing-y3-s1-01","marketing-y3-s1-02","marketing-y3-s1-03"]},{"module":"3.2","courseIds":["marketing-y3-s1-04","marketing-y3-s1-05","marketing-y3-s1-06"]},{"module":"3.3","courseIds":["marketing-y3-s1-07","marketing-y3-s1-08"]}],
  "marketing-y3-s2": [{"module":"3.4","courseIds":["marketing-y3-s2-01","marketing-y3-s2-02","marketing-y3-s2-03","marketing-y3-s2-04","marketing-y3-s2-05"]},{"module":"3.5","courseIds":["marketing-y3-s2-06","marketing-y3-s2-07","marketing-y3-s2-08","marketing-y3-s2-09"]},{"module":"3.6","courseIds":["marketing-y3-s2-10","marketing-y3-s2-11"]}],
  "marketing-y4-s1": [{"module":"1","courseIds":["marketing-y4-s1-01","marketing-y4-s1-02","marketing-y4-s1-03","marketing-y4-s1-04"]},{"module":"2","courseIds":["marketing-y4-s1-05","marketing-y4-s1-06","marketing-y4-s1-07"]},{"module":"3","courseIds":["marketing-y4-s1-08","marketing-y4-s1-09"]}],
  "marketing-y4-s2": [{"module":"4","courseIds":["marketing-y4-s2-01","marketing-y4-s2-02","marketing-y4-s2-03"]},{"module":"5","courseIds":["marketing-y4-s2-04","marketing-y4-s2-05","marketing-y4-s2-06","marketing-y4-s2-07"]},{"module":"6","courseIds":["marketing-y4-s2-08"]},{"module":"7","courseIds":["marketing-y4-s2-09"]}]
};
const catalogWorkbookElectives = {
  "law-y2-s1": {"law-y2-s1-08":"law-y2-s1-elective","law-y2-s1-09":"law-y2-s1-elective","law-y2-s1-10":"law-y2-s1-elective","law-y2-s1-11":"law-y2-s1-elective","law-y2-s1-12":"law-y2-s1-elective","law-y2-s1-13":"law-y2-s1-elective"},
  "law-y2-s2": {"law-y2-s2-09":"law-y2-s2-elective","law-y2-s2-10":"law-y2-s2-elective","law-y2-s2-11":"law-y2-s2-elective","law-y2-s2-12":"law-y2-s2-elective","law-y2-s2-13":"law-y2-s2-elective","law-y2-s2-14":"law-y2-s2-elective"},
  "law-y3-s4": {"law-y3-s4-12":"law-y3-s4-elective","law-y3-s4-13":"law-y3-s4-elective","law-y3-s4-14":"law-y3-s4-elective"},
  "law-y4-s5": {"law-y4-s5-11":"law-y4-s5-elective","law-y4-s5-12":"law-y4-s5-elective","law-y4-s5-13":"law-y4-s5-elective"},
  "law-y4-s6": {"law-y4-s6-08":"law-y4-s6-elective","law-y4-s6-09":"law-y4-s6-elective","law-y4-s6-10":"law-y4-s6-elective"},
  "finance-business-y2-s1": {"finance-business-y2-s1-08":"finance-business-y2-s1-elective","finance-business-y2-s1-09":"finance-business-y2-s1-elective","finance-business-y2-s1-10":"finance-business-y2-s1-elective","finance-business-y2-s1-11":"finance-business-y2-s1-elective","finance-business-y2-s1-12":"finance-business-y2-s1-elective","finance-business-y2-s1-13":"finance-business-y2-s1-elective"},
  "finance-business-y2-s2": {"finance-business-y2-s2-09":"finance-business-y2-s2-elective","finance-business-y2-s2-10":"finance-business-y2-s2-elective","finance-business-y2-s2-11":"finance-business-y2-s2-elective","finance-business-y2-s2-12":"finance-business-y2-s2-elective","finance-business-y2-s2-13":"finance-business-y2-s2-elective","finance-business-y2-s2-14":"finance-business-y2-s2-elective"},
  "management-business-y2-s1": {"management-business-y2-s1-08":"management-business-y2-s1-elective","management-business-y2-s1-09":"management-business-y2-s1-elective","management-business-y2-s1-10":"management-business-y2-s1-elective","management-business-y2-s1-11":"management-business-y2-s1-elective","management-business-y2-s1-12":"management-business-y2-s1-elective","management-business-y2-s1-13":"management-business-y2-s1-elective"},
  "management-business-y2-s2": {"management-business-y2-s2-09":"management-business-y2-s2-elective","management-business-y2-s2-10":"management-business-y2-s2-elective","management-business-y2-s2-11":"management-business-y2-s2-elective","management-business-y2-s2-12":"management-business-y2-s2-elective","management-business-y2-s2-13":"management-business-y2-s2-elective","management-business-y2-s2-14":"management-business-y2-s2-elective"},
  "marketing-y2-s1": {"marketing-y2-s1-08":"marketing-y2-s1-elective","marketing-y2-s1-09":"marketing-y2-s1-elective","marketing-y2-s1-10":"marketing-y2-s1-elective","marketing-y2-s1-11":"marketing-y2-s1-elective","marketing-y2-s1-12":"marketing-y2-s1-elective","marketing-y2-s1-13":"marketing-y2-s1-elective","marketing-y2-s1-14":"marketing-y2-s1-elective"},
  "marketing-y2-s2": {"marketing-y2-s2-09":"marketing-y2-s2-elective","marketing-y2-s2-10":"marketing-y2-s2-elective","marketing-y2-s2-11":"marketing-y2-s2-elective","marketing-y2-s2-12":"marketing-y2-s2-elective","marketing-y2-s2-13":"marketing-y2-s2-elective","marketing-y2-s2-14":"marketing-y2-s2-elective"}
};
const workbookSemesterSelection = new Map();
let catalogWorkbookView = null;

function workbookSemesterNumber(template, faculty, year) {
  if (faculty === 'informatics' && year === 2) {
    return template.names[0].startsWith('B2') ? 2 : 1;
  }
  const match = (template.semesterGroup || template.id).match(/(?:^|-)[sa](\d+)(?:-|$)/);
  return match && Number(match[1]) % 2 === 0 ? 2 : 1;
}

function workbookSemesterName(faculty, year, number) {
  if (year === 1 && ['law', 'marketing'].includes(faculty)) return 'A' + number;
  if (year === 2 && faculty === 'informatics') return 'B' + number;
  return `${t(62)} ${number}`;
}

function workbookTemplates(faculty, year) {
  return gradebookFacultyCatalog.find(item => item.id === faculty)?.years[year] || [];
}

function workbookCourseGroups(template) {
  const mapped = catalogWorkbookModules[template.id];
  if (!mapped) return [{template, title: localizedGradebookName(template.names), courses: template.courses}];
  return mapped.map(({module, courseIds}) => ({
    template,
    title: `${t(52)} ${module}`,
    courses: courseIds.map(id => template.courses.find(course => course.id === id)).filter(Boolean),
  }));
}

function workbookChoiceGroup(template, course) {
  return course.choiceGroup || catalogWorkbookElectives[template.id]?.[course.id];
}

function isWorkbookElective(template, course) {
  return Boolean(workbookChoiceGroup(template, course)) || /elective|\boptional\b/i.test(course.names[0]);
}

function workbookSavedSubject(templateId, courseId) {
  return gradebookBlocks()
    .filter(block => block.templateId === templateId)
    .flatMap(block => block.subjects)
    .find(subject => subject.catalogId === courseId);
}

function workbookFinalText(subject) {
  return subject?.workbookFinal ?? '';
}

function workbookHasGrade(subject) {
  return workbookFinalText(subject) !== ''
    || subject?.assessments.some(item => item.grade !== '') === true;
}

function workbookSubjectForCalculation(template, course) {
  const saved = workbookSavedSubject(template.id, course.id);
  return {
    ...saved,
    name: localizedGradebookName(course.names),
    catalogId: course.id,
    credits: String(course.credits),
    assessments: saved?.assessments || gradebookAssessmentRecords(course.assessmentWeights),
  };
}

function setWorkbookFinalGrade(template, course, value) {
  let subject = workbookSavedSubject(template.id, course.id);
  if (!subject && value === '') return;
  if (!subject) {
    const blocks = gradebookBlocks();
    let block = blocks.find(item => item.templateId === template.id);
    if (!block) {
      block = blocks.find(item => !item.templateId && !item.subjects.length);
      if (!block) {
        block = createGradebookBlock();
        blocks.push(block);
      }
      block.templateId = template.id;
      block.name = localizedGradebookName(template.names);
    }
    subject = workbookSubjectForCalculation(template, course);
    subject.id = newGradebookId('subject');
    block.subjects.push(subject);
  }
  subject.workbookFinal = value;
  saveGradebook();
}

function workbookFormatGrade(grade) {
  return grade === null ? '—' : `${fmt(grade)} / 20`;
}

function workbookAverageText(summary, missingOption = false) {
  if (summary.average === null) return '—';
  return summary.validCount === summary.totalCount && !missingOption
    ? workbookFormatGrade(summary.average)
    : `${workbookFormatGrade(summary.average)} · ${t(222)}`;
}

function workbookTrackFromSaved(templates) {
  for (const year of [selectedGradebookYear, selectedGradebookYear === 5 ? 6 : 5]) {
    const yearTemplates = workbookTemplates(selectedGradebookFacultyId, year);
    for (const block of gradebookBlocks(year)) {
      const template = yearTemplates.find(item => item.id === block.templateId && item.track);
      if (template && block.subjects.length) return template.track;
    }
  }
  return templates[0]?.track;
}

function renderCatalogWorkbook() {
  const faculty = selectedGradebookFacultyId;
  const year = selectedGradebookYear;
  const templates = workbookTemplates(faculty, year);
  const trackPicker = $('catalog-track');
  const hasTracks = templates.some(template => template.track);
  $('catalog-track-label').hidden = !hasTracks;
  let track;
  if (hasTracks) {
    track = pref('ufar-workbook-law-track', '') || workbookTrackFromSaved(templates);
    if (!templates.some(template => template.track === track)) track = templates[0].track;
    trackPicker.replaceChildren(option('private', t(216)), option('public', t(217)));
    trackPicker.value = track;
    trackPicker.onchange = () => {
      set('ufar-workbook-law-track', trackPicker.value);
      renderCatalogWorkbook();
    };
  }

  const selectionKey = [faculty, year, track].join(':');
  const currentSemester = workbookSemesterSelection.get(selectionKey) || 1;
  const activeTemplates = templates.filter(template => !hasTracks || template.track === track);
  const semesterTemplates = activeTemplates.filter(template => workbookSemesterNumber(template, faculty, year) === currentSemester);
  const semesters = $('catalog-semesters');
  semesters.setAttribute('aria-label', t(62));
  semesters.replaceChildren(...[1, 2].map(number => {
    const picker = button(workbookSemesterName(faculty, year, number), () => {
      workbookSemesterSelection.set(selectionKey, number);
      renderCatalogWorkbook();
      semesters.children[number - 1].focus();
    });
    picker.setAttribute('aria-pressed', String(number === currentSemester));
    picker.setAttribute('aria-controls', 'catalog-workbook-blocks');
    return picker;
  }));

  const source = $('catalog-workbook-source');
  const sourceTemplate = semesterTemplates.find(template => template.notice)
    || semesterTemplates.find(template => template.sourceFile || template.sourceUrl);
  source.textContent = sourceTemplate?.notice ? sourceTemplate.notice[lang] + ' ' : '';
  if (sourceTemplate) {
    const url = academicPlanSource(sourceTemplate);
    if (url) {
      const link = node('a', t(208));
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
      source.append(link);
    }
  }
  source.hidden = !source.textContent.trim();

  const area = $('catalog-workbook-blocks');
  const semesterResult = node('strong', '—');
  const semesterSummary = node('div', '', 'answer catalog-semester-result');
  semesterSummary.setAttribute('aria-live', 'polite');
  semesterSummary.append(node('small', t(53)), semesterResult);
  const grid = node('div', '', 'catalog-block-grid');
  const groups = semesterTemplates.flatMap(workbookCourseGroups)
    .map(group => ({...group, courses: group.courses.filter(course => course.credits > 0 && !course.excludeFromGpa)}))
    .filter(group => group.courses.length);
  area.replaceChildren(semesterSummary, grid);
  const notes = groups.some(group => group.courses.some(course => isWorkbookElective(group.template, course)));
  if (notes) area.append(node('p', t(214), 'muted catalog-workbook-note'));

  catalogWorkbookView = {
    groups: groups.map(group => makeCatalogWorkbookBlock(group, grid)),
    activeTemplates, semesterTemplates, semesterResult,
  };
  if (typeof installGradeStepper === 'function') {
    area.querySelectorAll('input[type="number"]').forEach(installGradeStepper);
    translateGradeSteppers();
  }
  updateCatalogWorkbook();
}

function makeCatalogWorkbookBlock(group, grid) {
  const card = node('section', '', 'year-block');
  const title = node('h4', group.title);
  const value = node('strong', '—');
  const standing = node('span', '', 'block-status');
  const header = node('div', '', 'catalog-block-header');
  const credits = node('small', '', 'muted');
  const headerTitle = node('div', '');
  headerTitle.append(title, credits);
  header.append(headerTitle, value);
  const rowGrid = node('div', '', 'catalog-course-grid');
  card.append(header, standing, rowGrid);
  const rows = group.courses.map(course => {
    const name = localizedGradebookName(course.names);
    const field = node('label', '', 'year-course');
    const caption = node('span', name);
    const elective = isWorkbookElective(group.template, course);
    caption.append(node('small', `${course.credits} ECTS${elective ? ' · ' + t(220) : ''}`));
    const input = node('input', '');
    input.type = 'number';
    input.min = '0';
    input.max = '20';
    input.step = '0.5';
    input.inputMode = 'decimal';
    input.dataset.catalogCourse = course.id;
    input.setAttribute('aria-label', `${name} · ${t(205)}`);
    input.value = workbookFinalText(workbookSavedSubject(group.template.id, course.id));
    input.oninput = () => {
      if (!input.validity.valid) return;
      if (input.value !== '' && !gradebookCore.isHalfPoint(input.valueAsNumber)) return;
      setWorkbookFinalGrade(group.template, course, input.value);
      updateGradebookOutputs();
    };
    field.append(caption, input);
    rowGrid.append(field);
    return {course, input, choiceGroup: workbookChoiceGroup(group.template, course)};
  });
  const hint = node('div', '', 'muted block-hint');
  hint.setAttribute('aria-live', 'polite');
  card.append(hint);
  grid.append(card);
  return {template: group.template, rows, value, credits, standing, hint};
}

function workbookSelectedElectives(templates) {
  const chosen = new Map();
  for (const template of templates) for (const course of template.courses) {
    const key = workbookChoiceGroup(template, course);
    if (!key || !workbookHasGrade(workbookSavedSubject(template.id, course.id))) continue;
    if (!chosen.has(key)) chosen.set(key, new Set());
    chosen.get(key).add(course.choiceVariant || course.id);
  }
  return chosen;
}

function workbookIncludesCourse(template, course, selected) {
  return !isWorkbookElective(template, course)
    || workbookHasGrade(workbookSavedSubject(template.id, course.id))
    || Boolean(course.choiceVariant && selected.get(workbookChoiceGroup(template, course))?.has(course.choiceVariant));
}

function workbookCalculatedSubjects(templates, selected) {
  return templates.flatMap(template => template.courses
    .filter(course => course.credits > 0 && !course.excludeFromGpa
      && workbookIncludesCourse(template, course, selected))
    .map(course => workbookSubjectForCalculation(template, course)));
}

function workbookMissingElective(template, course, selected) {
  const key = workbookChoiceGroup(template, course);
  return Boolean(key && !selected.has(key));
}

function workbookHasMissingElective(templates, selected) {
  return templates.some(template => template.courses.some(course => workbookMissingElective(template, course, selected)));
}

function updateCatalogWorkbook() {
  if (!catalogWorkbookView || $('catalog-workbook').hidden) return;
  const {groups, activeTemplates, semesterTemplates, semesterResult} = catalogWorkbookView;
  const selectedOptions = workbookSelectedElectives(activeTemplates);
  for (const group of groups) {
    const subjects = [];
    for (const {course, input, choiceGroup} of group.rows) {
      const saved = workbookSavedSubject(group.template.id, course.id);
      const hasGrade = workbookHasGrade(saved);
      const taken = selectedOptions.get(choiceGroup);
      const variant = course.choiceVariant || course.id;
      input.disabled = Boolean(!hasGrade && taken?.size && !taken.has(variant));
      input.closest('.grade-step-field')?.querySelectorAll('button').forEach(button => {
        button.disabled = input.disabled;
      });
      const subject = workbookSubjectForCalculation(group.template, course);
      const fallback = gradebookCore.summarizeWeightedSubject({...subject, workbookFinal:''});
      input.placeholder = fallback.complete ? fmt(fallback.finalGrade) : '—';
      input.title = fallback.complete ? `${t(223)} · ${workbookFormatGrade(fallback.finalGrade)}` : '';
      if (fallback.complete && workbookFinalText(saved) === '') input.setAttribute('aria-description', input.title);
      else input.removeAttribute('aria-description');
      if (workbookIncludesCourse(group.template, course, selectedOptions)) subjects.push(subject);
    }
    const missingOption = group.rows.some(row => workbookMissingElective(group.template, row.course, selectedOptions));
    updateCatalogBlock(group, subjects, missingOption);
  }
  semesterResult.textContent = workbookAverageText(gradebookSummary(workbookCalculatedSubjects(semesterTemplates, selectedOptions)),
    workbookHasMissingElective(semesterTemplates, selectedOptions));
  $('catalog-annual-grade').textContent = workbookAverageText(gradebookSummary(workbookCalculatedSubjects(activeTemplates, selectedOptions)),
    workbookHasMissingElective(activeTemplates, selectedOptions));
}

function updateCatalogBlock(group, subjects, missingOption) {
  const summary = gradebookBlockSummary(subjects);
  const ready = summary.complete && summary.average !== null && !missingOption;
  const hasRegisteredGrade = subjects.some(workbookHasGrade);
  group.credits.textContent = `${summary.totalCredits} ECTS`;
  group.value.textContent = ready ? workbookFormatGrade(summary.average) : '—';
  group.standing.textContent = ready ? t(summary.passing ? 54 : 55) : t(56);
  group.standing.dataset.state = ready ? summary.passing ? 'good' : 'bad' : '';
  group.hint.replaceChildren();
  if (ready || missingOption || !hasRegisteredGrade || summary.invalidCount || summary.requiredRemainingAverage === null) return;
  const needed = Math.ceil(summary.requiredRemainingAverage * 2) / 2;
  if (needed > 20) {
    group.hint.append(node('strong', t(23)));
    return;
  }
  const remaining = summary.details.filter(item => !item.result.complete);
  const targets = node('dl', '');
  for (const item of remaining) {
    const target = node('div', '');
    target.append(node('dt', item.subject.name), node('dd', workbookFormatGrade(needed)));
    targets.append(target);
  }
  group.hint.append(node('strong', t(remaining.length > 1 ? 83 : 59)), targets);
}
;

/* Gradebook and stored assessment grades */
const gradebookStorageKey = 'ufar-flexible-gradebook-v1';
const gradebookSelectedYearKey = 'ufar-flexible-gradebook-selected-year-v1';
const gradebookSelectedFacultyKey = 'ufar-flexible-gradebook-selected-faculty-v1';
const gradebookCore = globalThis.UFARGradebookCore;
const gradebookDefaultFacultyId = gradebookFacultyCatalog[0]?.id || 'informatics';
const studentProfile = globalThis.studentAcademicProfile;
let selectedGradebookYear = Number(pref(gradebookSelectedYearKey, studentProfile?.year ?? '1'));
if (!gradebookAcademicYears.includes(selectedGradebookYear)) selectedGradebookYear = 1;
let selectedGradebookFacultyId = pref(gradebookSelectedFacultyKey, studentProfile?.facultyId ?? gradebookDefaultFacultyId);
if (!gradebookFacultyCatalog.some(item => item.id === selectedGradebookFacultyId)) selectedGradebookFacultyId = gradebookDefaultFacultyId;
let gradebookIdCounter = 0;
let showDetailedWorkbook = false;

function newGradebookId(prefix) {
  gradebookIdCounter += 1;
  return `${prefix}-${Date.now()}-${gradebookIdCounter}`;
}

function gradebookAssessmentRecords(weights = gradebookDefaultAssessmentWeights) {
  const values = Array.isArray(weights) && weights.length ? weights : gradebookDefaultAssessmentWeights;
  return values.map((item, index) => ({
    id: typeof item === 'object' && item.id ? String(item.id) : `assessment-${index + 1}`,
    weight: Number(typeof item === 'object' ? item.weight : item),
    grade: '',
  }));
}

function normalizeAssessmentRecords(subject) {
  const assessments = Array.isArray(subject.assessments)
    ? subject.assessments.filter(assessment => assessment && typeof assessment === 'object') : [];
  if (assessments.length) {
    return assessments.map((assessment, index) => ({
      id: typeof assessment.id === 'string' ? assessment.id : `assessment-${index + 1}`,
      weight: Number(assessment.weight),
      grade: assessment.grade === null || assessment.grade === undefined ? '' : String(assessment.grade),
    }));
  }
  // Previous versions stored one final percentage. Convert it to the equivalent
  // single final result on the /20 scale without discarding the student's grade.
  if (subject.percentage !== null && subject.percentage !== undefined && subject.percentage !== '') {
    const oldPercentage = Number(subject.percentage);
    if (Number.isFinite(oldPercentage) && oldPercentage >= 0 && oldPercentage <= 100) {
      return [{ id: 'migrated-final-result', weight: 100, grade: String(oldPercentage / 5) }];
    }
  }
  return gradebookAssessmentRecords();
}

function createGradebookBlock() {
  return { id: newGradebookId('block'), templateId: '', name: '', subjects: [] };
}

function makeEmptyGradebookYears() {
  return { '1': [createGradebookBlock()], '2': [createGradebookBlock()], '3': [createGradebookBlock()],
    '4': [createGradebookBlock()], '5': [createGradebookBlock()], '6': [createGradebookBlock()] };
}

function normalizeGradebookYears(value) {
  const normalized = {};
  for (let year = 1; year <= 6; year += 1) {
    const blocks = Array.isArray(value?.[String(year)]) ? value[String(year)] : [];
    normalized[String(year)] = blocks.filter(block => block && typeof block === 'object').map(block => ({
      id: typeof block.id === 'string' ? block.id : newGradebookId('block'),
      templateId: typeof block.templateId === 'string' ? block.templateId : '',
      name: typeof block.name === 'string' ? block.name.slice(0, 100) : '',
      subjects: Array.isArray(block.subjects) ? block.subjects.filter(subject => subject && typeof subject === 'object').map(subject => ({
        id: typeof subject.id === 'string' ? subject.id : newGradebookId('subject'),
        catalogId: typeof subject.catalogId === 'string' ? subject.catalogId : '',
        name: typeof subject.name === 'string' ? subject.name.slice(0, 100) : '',
        credits: subject.credits === null || subject.credits === undefined ? '' : String(subject.credits),
        assessments: normalizeAssessmentRecords(subject),
        workbookFinal: subject.workbookFinal != null && gradebookCore.isHalfPoint(Number(subject.workbookFinal))
          ? String(subject.workbookFinal) : '',
        legacyPercentage: subject.legacyPercentage === null || subject.legacyPercentage === undefined
          ? '' : String(subject.legacyPercentage),
        currentPoints: subject.currentPoints === null || subject.currentPoints === undefined ? '' : String(subject.currentPoints),
        examWeight: subject.examWeight === null || subject.examWeight === undefined ? '' : String(subject.examWeight),
      })) : [],
    }));
  }
  return normalized;
}

function loadGradebookData() {
  let stored = null;
  try { stored = JSON.parse(pref(gradebookStorageKey, 'null')); } catch { /* Start with an empty book. */ }
  const faculties = Object.create(null);
  if (stored && stored.faculties && typeof stored.faculties === 'object') {
    for (const [facultyId, years] of Object.entries(stored.faculties)) {
      faculties[facultyId] = normalizeGradebookYears(years);
    }
  } else if (stored && typeof stored === 'object') {
    // Migrate the previous six-year format without losing any year, block or subject.
    faculties[gradebookDefaultFacultyId] = normalizeGradebookYears(stored);
  }
  if (!faculties[gradebookDefaultFacultyId]) faculties[gradebookDefaultFacultyId] = makeEmptyGradebookYears();
  return { faculties };
}

let gradebookData = loadGradebookData();

function selectedFaculty() {
  return gradebookFacultyCatalog.find(item => item.id === selectedGradebookFacultyId) || gradebookFacultyCatalog[0];
}

function gradebookYears(facultyId = selectedGradebookFacultyId) {
  if (!gradebookData.faculties[facultyId]) gradebookData.faculties[facultyId] = makeEmptyGradebookYears();
  return gradebookData.faculties[facultyId];
}

function gradebookBlocks(year = selectedGradebookYear) {
  return gradebookYears()[String(year)] || [];
}

function gradebookSubjects(blocks) {
  return blocks.flatMap(block => block.subjects);
}

function gradebookSummary(subjects) {
  return gradebookCore.summarizeWeightedSubjects(subjects);
}

function gradebookBlockSummary(subjects) {
  return gradebookCore.summarizeWeightedBlock(subjects);
}

function percentageText(value) {
  return value === null ? '—' : `${fmt(value, 2)}%`;
}

function gradebookLanguageIndex() {
  return typeof lang === 'number' && lang >= 0 && lang <= 3 ? lang : 1;
}

function localizedGradebookName(names) {
  if (Array.isArray(names)) return names[gradebookLanguageIndex()] || names[0] || '';
  return typeof names === 'string' ? names : '';
}

function option(value, label) {
  const item = document.createElement('option');
  item.value = value;
  item.textContent = label;
  return item;
}

function gradebookBlockTemplates(year = selectedGradebookYear, facultyId = selectedGradebookFacultyId) {
  const faculty = gradebookFacultyCatalog.find(item => item.id === facultyId);
  const templates = faculty?.years?.[year];
  return Array.isArray(templates) && templates.length ? templates : gradebookGenericBlockTemplates;
}

function gradebookTemplateFor(block, year = selectedGradebookYear) {
  return gradebookBlockTemplates(year).find(template => template.id === block.templateId) || null;
}

function saveGradebook() {
  set(gradebookStorageKey, JSON.stringify(gradebookData));
}

function makeGradebookLabel(text, input, extraClass = '') {
  const label = node('label', '', extraClass);
  label.append(node('span', text));
  label.append(input);
  return label;
}

function renderGradebookFacultySelect() {
  const select = $('gradebook-faculty');
  const previous = selectedGradebookFacultyId;
  select.replaceChildren(...gradebookFacultyCatalog.map(faculty => option(faculty.id, localizedGradebookName(faculty.names))));
  select.value = previous;
  select.onchange = () => {
    if (!gradebookFacultyCatalog.some(item => item.id === select.value)) return;
    selectedGradebookFacultyId = select.value;
    showDetailedWorkbook = false;
    set(gradebookSelectedFacultyKey, selectedGradebookFacultyId);
    gradebookYears();
    saveGradebook();
    renderGradebook();
  };
}

function updateSubjectValidation(subject, nameInput, creditsInput, validation) {
  const nameValid = typeof subject.name === 'string' && !!subject.name.trim();
  const creditsValid = gradebookCore.isValidSubjectInfo({...subject, name: 'ECTS'});
  nameInput.setAttribute('aria-invalid', String(!nameValid));
  creditsInput.setAttribute('aria-invalid', String(!creditsValid));
  const valid = nameValid && creditsValid;
  validation.textContent = valid ? '' : t(124);
  validation.hidden = valid;
  return valid;
}

function gradebookAssessmentName(index, assessment = null) {
  if (assessment?.id && /final|migrated/i.test(assessment.id)) return t(190);
  if (assessment?.weight === 100) return t(205);
  const title = typeof academicLabel === 'function' ? academicLabel('assessment') : t(189);
  return `${title} ${index + 1}`;
}

function createGradebookSubjectRow(block, subject) {
  if (!Array.isArray(subject.assessments) || !subject.assessments.length) {
    subject.assessments = gradebookAssessmentRecords();
  }
  const row = node('article', '', 'gradebook-subject');
  row.dataset.subjectId = subject.id;
  const fields = node('div', '', 'gradebook-subject-fields');

  const catalogSelect = document.createElement('select');
  catalogSelect.setAttribute('aria-label', t(132));
  const template = gradebookTemplateFor(block);
  const catalogCourses = (template?.courses || []).filter(course=>course.credits > 0 && !course.excludeFromGpa);
  const catalogCourse = catalogCourses.find(course => course.id === subject.catalogId);
  const usedIds = new Set(gradebookSubjects(gradebookBlocks()).filter(item=>item.id!==subject.id).map(item=>item.catalogId));
  const chosenAlternatives = catalogCourses.filter(course=>course.choiceGroup && usedIds.has(course.id));
  const usesFixedNames = catalogCourses.length > 0 && (subject.catalogId || !subject.name);
  catalogSelect.append(option('', t(132)));
  for(const course of catalogCourses){
    const conflict = chosenAlternatives.some(chosen=>chosen.choiceGroup === course.choiceGroup
      && (!course.choiceVariant || chosen.choiceVariant !== course.choiceVariant));
    if(course.id !== subject.catalogId && (usedIds.has(course.id) || conflict)) continue;
    catalogSelect.append(option(course.id, `${localizedGradebookName(course.names)} · ${course.credits} ECTS`));
  }
  if (!usesFixedNames) catalogSelect.append(option('__manual__', t(196)));
  catalogSelect.value = catalogCourses.some(course => course.id === subject.catalogId) ? subject.catalogId : '';

  const nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.maxLength = 100;
  nameInput.required = true;
  nameInput.readOnly = Boolean(usesFixedNames);
  nameInput.autocomplete = 'off';
  nameInput.value = subject.name;
  nameInput.placeholder = t(122);
  nameInput.setAttribute('aria-label', t(122));

  const creditsInput = document.createElement('input');
  creditsInput.type = 'number';
  creditsInput.min = '1';
  creditsInput.max = '10';
  if(catalogCourse?.credits > 10) creditsInput.max = String(catalogCourse.credits);
  creditsInput.step = '1';
  creditsInput.required = true;
  creditsInput.readOnly = Boolean(usesFixedNames);
  creditsInput.inputMode = 'numeric';
  creditsInput.value = subject.credits;
  creditsInput.placeholder = '1–10';
  creditsInput.setAttribute('aria-label', t(41));

  // This hidden legacy field is retained only so old saved gradebook workflows
  // and integrations can still submit a single final percentage during migration.
  const legacyResultInput = document.createElement('input');
  legacyResultInput.type = 'number';
  legacyResultInput.min = '0';
  legacyResultInput.max = '100';
  legacyResultInput.step = 'any';
  legacyResultInput.value = subject.legacyPercentage || '';
  legacyResultInput.hidden = true;
  legacyResultInput.setAttribute('aria-label', 'Legacy final percentage');
  const legacyResultLabel = makeGradebookLabel('Legacy result', legacyResultInput);
  legacyResultLabel.hidden = true;

  const validation = node('p', '', 'gradebook-validation');
  validation.setAttribute('role', 'alert');
  const passStatus = node('p', '', 'gradebook-pass-status');
  passStatus.setAttribute('role', 'status');

  const examDetails = document.createElement('details');
  examDetails.className = 'subject-exam-details';
  const examSummary = document.createElement('summary');
  examSummary.textContent = t(186);
  const examFields = node('div', '', 'subject-exam-fields');
  const currentPointsInput = document.createElement('input');
  currentPointsInput.type = 'number';
  currentPointsInput.min = '0';
  currentPointsInput.max = '20';
  currentPointsInput.step = '0.5';
  currentPointsInput.inputMode = 'decimal';
  currentPointsInput.value = subject.currentPoints;
  currentPointsInput.placeholder = '0–20';
  currentPointsInput.setAttribute('aria-label', t(171));
  const examWeightInput = document.createElement('select');
  examWeightInput.append(option('', t(73)), ...gradebookCore.examWeights.map(weight => option(String(weight), `${weight}%`)));
  examWeightInput.value = gradebookCore.examWeights.includes(Number(subject.examWeight)) ? subject.examWeight : '';
  const examResult = node('p', t(173), 'subject-exam-result');
  examResult.id = `exam-result-${subject.id}`;
  currentPointsInput.setAttribute('aria-describedby', examResult.id);
  examResult.setAttribute('role', 'status');
  examFields.append(makeGradebookLabel(t(171), currentPointsInput), makeGradebookLabel(t(172), examWeightInput));
  examDetails.append(examSummary, examFields, examResult);

  const assessmentsWrap = node('div', '', 'gradebook-assessments');
  const assessmentsHeading = node('strong', t(187), 'gradebook-assessments-heading');
  const assessmentGrid = node('div', '', 'gradebook-assessment-grid');
  const subjectWeightedResult = node('p', '', 'gradebook-subject-weighted-result');
  const assessmentInputs = [];
  subject.assessments.forEach((assessment, index) => {
    const gradeInput = document.createElement('input');
    gradeInput.type = 'number';
    gradeInput.min = '0';
    gradeInput.max = '20';
    gradeInput.step = '0.5';
    gradeInput.inputMode = 'decimal';
    gradeInput.value = assessment.grade;
    gradeInput.placeholder = '0–20';
    gradeInput.setAttribute('aria-label', `${gradebookAssessmentName(index, assessment)} · ${t(123)} · ${assessment.weight}%`);
    const label = makeGradebookLabel(`${gradebookAssessmentName(index, assessment)} · ${assessment.weight}%`, gradeInput, 'gradebook-assessment-field');
    assessmentGrid.append(label);
    assessmentInputs.push(gradeInput);
    gradeInput.addEventListener('input', () => {
      if (gradeInput.validity.badInput || (gradeInput.value !== '' && !gradebookCore.isHalfPoint(Number(gradeInput.value)))) {
        gradeInput.setAttribute('aria-invalid', 'true');
        return;
      }
      gradeInput.removeAttribute('aria-invalid');
      assessment.grade = gradeInput.value;
      legacyResultInput.value = '';
      subject.legacyPercentage = '';
      saveGradebook();
      updateGradebookOutputs();
    });
  });
  assessmentsWrap.append(assessmentsHeading, assessmentGrid, subjectWeightedResult);
  if (typeof academicLabel === 'function' && catalogCourse) {
    const matchesSource = catalogCourse.weightSource && subject.assessments.length === catalogCourse.assessmentWeights.length
      && subject.assessments.every((item, index) => Number(item.weight) === catalogCourse.assessmentWeights[index]);
    const usesFinalGrade = catalogCourse.weightMode === 'final' && subject.assessments.length === 1 && Number(subject.assessments[0].weight) === 100;
    const sourceNote = node('p', matchesSource ? academicLabel('verified') : usesFinalGrade ? t(206) : academicLabel('example'), 'assessment-source');
    if (matchesSource) {
      const sourceLink = document.createElement('a');
      sourceLink.href = academicSourceUrl('moodle-files/03_Assessment_weights/' + encodeURIComponent(catalogCourse.weightSource));
      sourceLink.target = '_blank';
      sourceLink.rel = 'noopener';
      sourceLink.textContent = ' · PDF ↗';
      sourceNote.append(sourceLink);
    }
    assessmentsWrap.append(sourceNote);
  }
  if (subject.workbookFinal != null && subject.workbookFinal !== '') {
    const override = node('div', '', 'catalog-override');
    override.append(node('p', `${t(218)} · ${fmt(Number(subject.workbookFinal))} / 20`),
      button(t(219), () => {
        subject.workbookFinal = '';
        saveGradebook();
        renderGradebook();
      }));
    assessmentsWrap.append(override);
  }

  const remove = button(t(14), () => {
    block.subjects = block.subjects.filter(item => item.id !== subject.id);
    saveGradebook();
    renderGradebook();
  });
  remove.classList.add('gradebook-delete');
  remove.setAttribute('aria-label', `${t(14)} · ${subject.name || t(122)}`);

  fields.append(
    makeGradebookLabel(t(134), catalogSelect),
    makeGradebookLabel(t(122), nameInput),
    makeGradebookLabel(usesFixedNames ? t(41) : `${t(41)} · 1–10`, creditsInput),
    legacyResultLabel
  );
  row.append(fields, remove, validation, passStatus, examDetails, assessmentsWrap);

  const updateExamTarget = () => {
    const current = currentPointsInput.value === '' ? NaN : Number(currentPointsInput.value);
    const weight = Number(examWeightInput.value);
    const invalidCurrent = currentPointsInput.validity.badInput ||
      (currentPointsInput.value !== '' && !gradebookCore.isHalfPoint(current));
    const validWeight = gradebookCore.examWeights.includes(weight);
    if (invalidCurrent) {
      currentPointsInput.setAttribute('aria-invalid', 'true');
      examResult.textContent = t(87);
      examResult.dataset.state = 'warning';
      return;
    }
    currentPointsInput.removeAttribute('aria-invalid');
    if (!validWeight || (currentPointsInput.value === '' && weight !== 100)) {
      examResult.textContent = t(173);
      examResult.dataset.state = '';
    } else {
      const result = gradebookCore.requiredFinalExam(current, weight);
      if (result.status === 'secured') {
        examResult.textContent = t(174);
        examResult.dataset.state = 'good';
      } else if (result.status === 'impossible') {
        examResult.textContent = t(177);
        examResult.dataset.state = 'warning';
      } else if (result.status === 'required') {
        examResult.textContent = `${t(175)} ${fmt(result.required)} ${t(176)}`;
        examResult.dataset.state = 'good';
      } else {
        examResult.textContent = t(188);
        examResult.dataset.state = 'warning';
      }
    }
  };

  const update = () => {
    subject.name = nameInput.value;
    subject.credits = creditsInput.value;
    updateSubjectValidation(subject, nameInput, creditsInput, validation);
    saveGradebook();
    updateGradebookOutputs();
  };

  catalogSelect.addEventListener('change', () => {
    const chosen = catalogCourses.find(course => course.id === catalogSelect.value);
    if (chosen) {
      if (subject.catalogId !== chosen.id) subject.workbookFinal = '';
      subject.catalogId = chosen.id;
      subject.name = localizedGradebookName(chosen.names);
      subject.credits = String(chosen.credits);
      subject.assessments = gradebookAssessmentRecords(chosen.assessmentWeights);
      subject.legacyPercentage = '';
      nameInput.value = subject.name;
      creditsInput.value = subject.credits;
      legacyResultInput.value = '';
      saveGradebook();
      renderGradebook();
      const activeBlock = [...$('gradebook-blocks').children].find(element => element.dataset.blockId === block.id);
      const selectedRow = [...(activeBlock?.querySelector('.gradebook-subjects')?.children || [])]
        .find(element => element.dataset.subjectId === subject.id);
      selectedRow?.querySelector('.gradebook-assessment-field input')?.focus();
    } else if (catalogSelect.value === '__manual__') {
      subject.catalogId = '';
      subject.workbookFinal = '';
      subject.assessments = gradebookAssessmentRecords();
      subject.legacyPercentage = '';
      saveGradebook();
      renderGradebook();
      const activeBlock = [...$('gradebook-blocks').children].find(element => element.dataset.blockId === block.id);
      const selectedRow = [...(activeBlock?.querySelector('.gradebook-subjects')?.children || [])]
        .find(element => element.dataset.subjectId === subject.id);
      selectedRow?.querySelector('input[type="text"]')?.focus();
    }
  });

  [nameInput, creditsInput].forEach(input => input.addEventListener('input', update));
  currentPointsInput.addEventListener('input', () => {
    updateExamTarget();
    if (currentPointsInput.validity.badInput || (currentPointsInput.value !== ''
      && !gradebookCore.isHalfPoint(Number(currentPointsInput.value)))) return;
    subject.currentPoints = currentPointsInput.value;
    saveGradebook();
  });
  examWeightInput.addEventListener('change', () => {
    if (examWeightInput.value !== '' && !gradebookCore.examWeights.includes(Number(examWeightInput.value))) return;
    subject.examWeight = examWeightInput.value;
    saveGradebook();
    updateExamTarget();
  });
  legacyResultInput.addEventListener('input', () => {
    subject.legacyPercentage = legacyResultInput.value;
    if (legacyResultInput.value !== '' && Number.isFinite(Number(legacyResultInput.value))
      && Number(legacyResultInput.value) >= 0 && Number(legacyResultInput.value) <= 100) {
      subject.assessments = [{ id: 'legacy-final-result', weight: 100, grade: String(Number(legacyResultInput.value) / 5) }];
      // The hidden migration adapter is never shown in the current interface.
      assessmentGrid.replaceChildren();
      const gradeInput = document.createElement('input');
      gradeInput.type = 'number';
      gradeInput.min = '0';
      gradeInput.max = '20';
      gradeInput.step = '0.5';
      gradeInput.value = subject.assessments[0].grade;
      gradeInput.setAttribute('aria-label', `${t(190)} · 100%`);
      const label = makeGradebookLabel(`${t(190)} · 100%`, gradeInput, 'gradebook-assessment-field');
      assessmentGrid.append(label);
      assessmentInputs.splice(0, assessmentInputs.length, gradeInput);
    }
    saveGradebook();
    updateGradebookOutputs();
  });
  updateSubjectValidation(subject, nameInput, creditsInput, validation);
  updateExamTarget();
  return row;
}

function createGradebookBlockCard(block, index) {
  const card = node('section', '', 'gradebook-block');
  const header = node('div', '', 'gradebook-block-head');
  const blockSelect = document.createElement('select');
  blockSelect.required = true;
  blockSelect.disabled = block.subjects.some(subject => subject.name || subject.catalogId);
  blockSelect.setAttribute('aria-label', `${t(125)} ${index + 1}`);
  const templates = gradebookBlockTemplates();
  blockSelect.append(option('', t(135)));
  const otherTrack = gradebookBlocks().filter(item=>item.id!==block.id)
    .map(item=>templates.find(template=>item.templateId===template.id)?.track).find(Boolean);
  templates.filter(template=>!template.track || template.id===block.templateId
    || !otherTrack || template.track===otherTrack)
    .forEach(template => blockSelect.append(option(template.id, localizedGradebookName(template.names))));
  if (block.templateId && !templates.some(template => template.id === block.templateId)) {
    blockSelect.append(option(block.templateId, block.name || t(140)));
  } else if (!block.templateId && block.name) {
    blockSelect.append(option(`legacy:${block.id}`, block.name));
    block.templateId = `legacy:${block.id}`;
  }
  blockSelect.value = block.templateId;
  blockSelect.addEventListener('change', () => {
    block.templateId = blockSelect.value;
    const selected = templates.find(template => template.id === block.templateId);
    block.name = selected ? localizedGradebookName(selected.names) : blockSelect.options?.[blockSelect.selectedIndex]?.textContent || block.name;
    saveGradebook();
    renderGradebook();
  });

  const removeBlock = button(t(126), () => {
    gradebookYears()[String(selectedGradebookYear)] = gradebookBlocks().filter(item => item.id !== block.id);
    saveGradebook();
    renderGradebook();
  });
  removeBlock.classList.add('gradebook-delete-block');
  const title = makeGradebookLabel(t(125), blockSelect, 'gradebook-block-title');
  header.append(title, removeBlock);

  const summary = node('div', '', 'gradebook-block-summary');
  const scoreWrap = node('div', '');
  scoreWrap.append(node('small', t(127)), node('strong', '—'));
  const status = node('p', '', 'gradebook-block-status');
  status.setAttribute('aria-live', 'polite');
  summary.append(scoreWrap, status);

  const subjects = node('div', '', 'gradebook-subjects');
  block.subjects.forEach(subject => subjects.append(createGradebookSubjectRow(block, subject)));

  const addSubject = button(t(128), () => {
    block.subjects.push({
      id: newGradebookId('subject'), catalogId: '', name: '', credits: '',
      assessments: gradebookAssessmentRecords(), legacyPercentage: '', currentPoints: '', examWeight: '',
    });
    saveGradebook();
    renderGradebook();
    const activeBlock = [...$('gradebook-blocks').children].find(element => element.dataset.blockId === block.id);
    activeBlock?.querySelector('.gradebook-subject select')?.focus();
  });
  addSubject.classList.add('gradebook-add-subject');
  addSubject.disabled = !block.templateId;
  card.dataset.blockId = block.id;
  card.append(header, summary, subjects, addSubject);
  const sourceTemplate = templates.find(template => template.id === block.templateId);
  if (sourceTemplate?.source) {
    const sourceNote = node('p',sourceTemplate.notice ? sourceTemplate.notice[gradebookLanguageIndex()]+' ' : '', 'assessment-source');
    const url = typeof academicPlanSource === 'function' ? academicPlanSource(sourceTemplate) : '';
    if(url){
      const link = node('a',t(208));
      link.href = url; link.target = '_blank'; link.rel = 'noopener';
      sourceNote.append(link);
    } else sourceNote.textContent += sourceTemplate.source;
    card.append(sourceNote);
  }
  return { card, summaryScore: scoreWrap.children[1], status };
}

function collectAllSubjects() {
  const result = [];
  for (let year = 1; year <= 6; year += 1) result.push(...gradebookSubjects(gradebookBlocks(year)));
  return result;
}

function updatePassIndicator(id, value, invalidCount = 0) {
  const target = $(id);
  if (value === null) {
    target.textContent = t(140);
    target.dataset.state = '';
    target.hidden = true;
    return;
  }
  if (invalidCount > 0) {
    target.textContent = t(184);
    target.dataset.state = 'warning';
    target.hidden = false;
    return;
  }
  const passed = value >= 50;
  target.textContent = t(passed ? 137 : 138);
  target.dataset.state = passed ? 'good' : 'warning';
  target.hidden = false;
}

function updateGradebookOutputs() {
  const yearBlocks = gradebookBlocks();
  const yearSubjects = gradebookSubjects(yearBlocks);
  const yearSummary = gradebookSummary(yearSubjects);
  const allSummary = gradebookSummary(collectAllSubjects());
  $('selected-year-average').textContent = percentageText(yearSummary.average === null ? null : yearSummary.average * 5);
  $('selected-year-credit-total').textContent = `${t(41)}: ${fmt(yearSummary.totalCredits, 0)}`;
  $('all-years-average').textContent = percentageText(allSummary.average === null ? null : allSummary.average * 5);
  $('all-years-credit-total').textContent = `${t(41)}: ${fmt(allSummary.totalCredits, 0)}`;
  updatePassIndicator('selected-year-pass', yearSummary.average === null ? null : yearSummary.average * 5, yearSummary.invalidCount);
  updatePassIndicator('all-years-pass', allSummary.average === null ? null : allSummary.average * 5, allSummary.invalidCount);

  for (const card of $('gradebook-blocks').children) {
    const block = yearBlocks.find(item => item.id === card.dataset.blockId);
    if (!block) continue;
    const summary = gradebookBlockSummary(block.subjects);
    const score = card.querySelector('.gradebook-block-summary strong');
    const status = card.querySelector('.gradebook-block-status');
    score.textContent = block.subjects.length ? `${fmt(summary.earnedCreditPoints)} / ${fmt(summary.thresholdPoints)}` : '—';
    const creditsText = `${t(41)}: ${fmt(summary.totalCredits, 0)}`;
    if (!block.subjects.length) {
      status.textContent = t(129);
    } else if (summary.invalidCount > 0) {
      status.textContent = `${summary.validCount}/${summary.totalCount} · ${creditsText} · ${t(130)}`;
    } else if (!summary.complete) {
      const need = summary.requiredRemainingAverage;
      status.textContent = `${summary.validCount}/${summary.totalCount} · ${creditsText} · ${need === null ? t(180) : need > 20 ? t(183) : `${t(191)} ${fmt(need)} /20`}`;
    } else if (summary.passing) {
      status.textContent = `${summary.validCount}/${summary.totalCount} · ${creditsText} · ${t(137)}`;
    } else {
      status.textContent = `${summary.validCount}/${summary.totalCount} · ${creditsText} · ${t(192)} ${fmt(summary.deficit)} ${t(193)}`;
    }
    status.dataset.state = summary.invalidCount ? 'warning' : !summary.complete ? '' : summary.passing ? 'good' : 'warning';

    const rows = [...(card.children[2]?.children || [])];
    rows.forEach((row, index) => {
      const subject = block.subjects[index];
      const indicator = row.querySelector('.gradebook-pass-status');
      if (!indicator) return;
      const standing = gradebookCore.assessWeightedSubject(subject, summary);
      const subjectResult = gradebookCore.summarizeWeightedSubject(subject);
      const resultText = row.querySelector('.gradebook-subject-weighted-result');
      if (resultText) resultText.textContent = subjectResult.complete
        ? `${t(197)}: ${fmt(subjectResult.finalGrade)} /20 · ${fmt(subjectResult.earnedCreditPoints)} ${t(194)}` : '';
      if (standing.status === 'incomplete') {
        indicator.textContent = '';
        indicator.hidden = true;
        indicator.dataset.state = '';
      } else {
        indicator.hidden = false;
        if (standing.status === 'passed') {
          indicator.textContent = `${t(178)} · ${fmt(subjectResult.finalGrade)} / 20`;
          indicator.dataset.state = 'good';
        } else if (standing.status === 'compensated') {
          indicator.textContent = `${t(179)} · ${fmt(subjectResult.finalGrade)} / 20`;
          indicator.dataset.state = 'good';
        } else if (standing.status === 'pending') {
          const need = summary.requiredRemainingAverage;
          indicator.textContent = need !== null && need <= 20
            ? `${t(180)} · ${t(191)} ${fmt(need)} /20`
            : `${t(180)} · ${t(184)}`;
          indicator.dataset.state = 'warning';
        } else if (standing.status === 'below') {
          indicator.textContent = `${t(181)} ${fmt(standing.requiredGrade)} ${t(182)}`;
          indicator.dataset.state = 'warning';
        } else {
          indicator.textContent = t(183);
          indicator.dataset.state = 'warning';
        }
      }
    });
  }

  // The home screen presents the same completed-course GPA without duplicating calculations.
  const homeAverage = $('home-overall-average');
  if (homeAverage) homeAverage.textContent = allSummary.average === null ? '—' : fmt(allSummary.average);
  const homeCredits = $('home-total-credits');
  if (homeCredits) homeCredits.textContent = fmt(allSummary.totalCredits, 0);
  const homeSubjects = $('home-subject-count');
  if (homeSubjects) homeSubjects.textContent = String(allSummary.validCount);
  const homePassed = $('home-passed-count');
  if (homePassed) {
    let passedCount = 0;
    for (let year = 1; year <= 6; year += 1) {
      for (const block of gradebookBlocks(year)) {
        const summary = gradebookBlockSummary(block.subjects);
        passedCount += block.subjects.filter(subject =>
          ['passed', 'compensated'].includes(gradebookCore.assessWeightedSubject(subject, summary).status)).length;
      }
    }
    homePassed.textContent = String(passedCount);
  }
  if (typeof renderWorkbookHome === 'function') renderWorkbookHome();
  if (typeof updateCatalogWorkbook === 'function') updateCatalogWorkbook();
}

function renderGradebookTabs() {
  const tabs = $('course-tabs');
  tabs.replaceChildren();
  const selectYear = year => {
    if (year !== selectedGradebookYear) showDetailedWorkbook = false;
    selectedGradebookYear = year;
    set(gradebookSelectedYearKey, String(year));
    renderGradebook();
    tabs.children[year - 1].focus();
  };
  for (const year of gradebookAcademicYears) {
    const current = year === selectedGradebookYear;
    const tab = button(t(97 + year), () => selectYear(year));
    tab.onkeydown = event => {
      const next = {ArrowLeft: (year + 4) % 6 + 1, ArrowRight: year % 6 + 1, Home: 1, End: 6}[event.key];
      if (!next) return;
      event.preventDefault();
      selectYear(next);
    };
    tab.tabIndex = current ? 0 : -1;
    tab.classList.add('course-tab');
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-selected', String(current));
    tab.setAttribute('aria-controls', 'gradebook-year-panel');
    tab.id = `gradebook-tab-${year}`;
    tabs.append(tab);
  }
  tabs.setAttribute('aria-label', t(97));
  const panel = $('gradebook-year-panel') || $('gradebook-blocks');
  panel.setAttribute('aria-labelledby', `gradebook-tab-${selectedGradebookYear}`);
}

function renderWorkbookChoice() {
  const workbook = $('gradebook-workbook');
  if (!workbook) return;
  const originalWorkbook = selectedGradebookFacultyId === 'informatics' && selectedGradebookYear === 1;
  const catalogWorkbook = $('catalog-workbook');
  const hasCatalog = Boolean(catalogWorkbook && typeof workbookTemplates === 'function'
    && workbookTemplates(selectedGradebookFacultyId, selectedGradebookYear).length);
  const hasWorkbook = originalWorkbook || hasCatalog;
  const showingWorkbook = hasWorkbook && !showDetailedWorkbook;
  $('gradebook').classList.toggle('show-workbook', showingWorkbook);
  workbook.hidden = !showingWorkbook || !originalWorkbook;
  if (catalogWorkbook) catalogWorkbook.hidden = !showingWorkbook || originalWorkbook;
  $('gradebook-detailed').hidden = showingWorkbook;
  if (hasCatalog && !catalogWorkbook.hidden) renderCatalogWorkbook();
  const toggle = $('workbook-view-toggle');
  toggle.hidden = !hasWorkbook;
  toggle.textContent = t(showingWorkbook ? 203 : 204);
  toggle.onclick = () => {
    showDetailedWorkbook = !showDetailedWorkbook;
    renderGradebook();
  };
}

function renderGradebook() {
  renderGradebookFacultySelect();
  $('selected-year-name').textContent = `${localizedGradebookName(selectedFaculty().names)} · ${t(97 + selectedGradebookYear)}`;
  renderGradebookTabs();
  renderWorkbookChoice();
  $('gradebook-blocks').replaceChildren();
  gradebookBlocks().forEach((block, index) => {
    const rendered = createGradebookBlockCard(block, index);
    $('gradebook-blocks').append(rendered.card);
  });
  updateGradebookOutputs();
}

function translateMultiYearGpa() {
  renderGradebook();
}

$('add-gradebook-block').onclick = () => {
  gradebookBlocks().push(createGradebookBlock());
  saveGradebook();
  renderGradebook();
  const blocks = $('gradebook-blocks').children;
  blocks[blocks.length - 1]?.querySelector('.gradebook-block-title select')?.focus();
};

renderGradebook();
