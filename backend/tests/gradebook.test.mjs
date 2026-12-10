import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

const source = readFileSync(new URL("../../assets/scripts/gradebook.js", import.meta.url), "utf8");
const start = source.indexOf("/* Weighted GPA calculations */");
const endMarker = "})(globalThis);";
const end = source.indexOf(endMarker, start);
assert.notEqual(start, -1, "gradebook calculation core should exist");
assert.notEqual(end, -1, "gradebook calculation core should close");
const context = { globalThis: {} };
runInNewContext(source.slice(start, end + endMarker.length), context);
const core = context.globalThis.UFARGradebookCore;

function subject(grade, credits = 3) {
  return { name: "Test course", credits, assessments: [{ weight: 100, grade }] };
}

test("ECTS weighted average uses credits as coefficients", () => {
  const result = core.summarizeWeightedSubjects([subject(18, 6), subject(16, 3)]);
  assert.equal(result.totalCredits, 9);
  assert.equal(result.weightedPoints, 156);
  assert.ok(Math.abs(result.average - 17.3333333333) < 1e-9);
  assert.equal(result.invalidCount, 0);
});

test("grade 0 is a valid completed grade", () => {
  const result = core.summarizeWeightedSubject(subject(0));
  assert.equal(result.valid, true);
  assert.equal(result.complete, true);
  assert.equal(result.finalGrade, 0);
  assert.equal(result.earnedCreditPoints, 0);
});

test("grade 20 is a valid completed grade", () => {
  const result = core.summarizeWeightedSubject(subject(20));
  assert.equal(result.valid, true);
  assert.equal(result.complete, true);
  assert.equal(result.finalGrade, 20);
  assert.equal(result.earnedCreditPoints, 60);
});

test("empty and whitespace-only grades remain incomplete, not zero", () => {
  for (const grade of ["", "   ", null, undefined]) {
    const result = core.summarizeWeightedSubject({
      name: "Pending course",
      credits: 3,
      assessments: [{ weight: 100, grade }],
    });
    assert.equal(result.valid, true);
    assert.equal(result.complete, false);
    assert.equal(result.finalGrade, null);
    assert.equal(result.remainingWeight, 100);
    assert.equal(result.earnedGrade, 0);
  }
});

test("out-of-range, non-numeric, and non-scalar grades are invalid", () => {
  for (const grade of [-1, 20.5, 21, "abc", true, {}, []]) {
    const result = core.summarizeWeightedSubject(subject(grade));
    assert.equal(result.valid, false, `grade ${String(grade)} should be invalid`);
    assert.equal(result.complete, false);
    assert.equal(result.finalGrade, null);
    assert.equal(result.invalidAssessments, true);
  }
});

test("a valid numeric string is accepted", () => {
  const result = core.summarizeWeightedSubject(subject("12.5"));
  assert.equal(result.valid, true);
  assert.equal(result.complete, true);
  assert.equal(result.finalGrade, 12.5);
});
