import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { createContext, runInContext } from 'node:vm';

const gradebookSource = await readFile(new URL('../../assets/scripts/gradebook.js', import.meta.url), 'utf8');
const plannerSource = await readFile(new URL('../../assets/scripts/exam-planner.js', import.meta.url), 'utf8');
const cloudPlannerSource = await readFile(new URL('../../cloud/assets/scripts/exam-planner.js', import.meta.url), 'utf8');

const coreAnchor = gradebookSource.indexOf('function requiredRemainingGrade');
assert.notEqual(coreAnchor, -1, 'gradebook core should expose requiredRemainingGrade');
const coreStart = gradebookSource.lastIndexOf('(function', coreAnchor);
const coreEndMarker = '})(globalThis);';
const coreEnd = gradebookSource.indexOf(coreEndMarker, coreAnchor);
assert.ok(coreStart >= 0 && coreEnd > coreAnchor, 'gradebook core wrapper should be extractable');

const sandbox = createContext({});
runInContext(gradebookSource.slice(coreStart, coreEnd + coreEndMarker.length), sandbox, {
  filename: 'gradebook-core.js',
});
const core = sandbox.UFARGradebookCore;
assert.ok(core, 'gradebook core should be available in the isolated test context');

test('grade validation accepts inclusive 0–20 half-point boundaries', () => {
  for (const grade of [0, 0.5, 10, 19.5, 20]) {
    assert.equal(core.isHalfPoint(grade), true, String(grade));
  }
  for (const grade of [-0.5, 20.5, 10.25, Number.NaN, Number.POSITIVE_INFINITY]) {
    assert.equal(core.isHalfPoint(grade), false, String(grade));
  }
});

test('required remaining grade handles secured, maximum, rounded, and impossible targets', () => {
  const maximum = core.requiredRemainingGrade(0, 100, 20);
  assert.equal(maximum.status, 'required');
  assert.equal(maximum.required, 20);

  const secured = core.requiredRemainingGrade(10, 50, 10);
  assert.equal(secured.status, 'secured');
  assert.equal(secured.required, 0);

  const rounded = core.requiredRemainingGrade(9.4, 50, 10);
  assert.equal(rounded.status, 'required');
  assert.equal(rounded.required, 1.5);

  const impossible = core.requiredRemainingGrade(0, 25, 10);
  assert.equal(impossible.status, 'impossible');
  assert.equal(impossible.required, 40);

  assert.equal(core.requiredRemainingGrade(0, 100, 0).status, 'secured');
  assert.equal(core.requiredRemainingGrade(0, 0, 10).status, 'invalid');
});

test('required final exam grade handles normal, no-coursework, and impossible cases', () => {
  const normal = core.requiredFinalExam(10, 50, 10);
  assert.equal(normal.status, 'required');
  assert.equal(normal.required, 10);

  const noCoursework = core.requiredFinalExam(Number.NaN, 100, 20);
  assert.equal(noCoursework.status, 'required');
  assert.equal(noCoursework.required, 20);

  const secured = core.requiredFinalExam(20, 50, 10);
  assert.equal(secured.status, 'secured');
  assert.equal(secured.required, 0);

  const impossible = core.requiredFinalExam(0, 50, 20);
  assert.equal(impossible.status, 'impossible');
  assert.equal(impossible.required, 40);

  assert.equal(core.requiredFinalExam(Number.NaN, 50, 10).status, 'invalid');
  assert.equal(core.requiredFinalExam(10.25, 50, 10).status, 'invalid');
});

test('both planner grade fields show the translated warning for invalid entries', () => {
  assert.match(plannerSource, /function showPlanGradeWarning\(input\)/);
  assert.match(plannerSource, /addEventListener\('invalid', \(\) => showPlanGradeWarning\(input\)\)/);
  assert.match(plannerSource, /planMessage = 87/);
  assert.match(plannerSource, /readPlanGrade\(\$\('plan-grade'\)\)/);
  assert.match(plannerSource, /readPlanGrade\(\$\('plan-final'\)\)/);
});

test('Cloud exam planner stays identical to the main planner', () => {
  assert.equal(cloudPlannerSource, plannerSource);
});
