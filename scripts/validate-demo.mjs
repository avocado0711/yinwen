import assert from "node:assert/strict";
import { CASE_STUDIES, outcomeForScore, scoreChoices } from "../lib/demo-data.ts";

assert.equal(CASE_STUDIES.length, 4, "The demo keeps four case studies.");

for (const caseStudy of CASE_STUDIES) {
  assert.equal(caseStudy.axes.length, 3, `${caseStudy.id} needs three condition axes.`);
  assert.equal(caseStudy.outcomes.length, 3, `${caseStudy.id} needs three outcome bands.`);
  assert.equal(caseStudy.evidence.length, 8, `${caseStudy.id} needs eight evidence cards.`);
  assert.equal(
    new Set(caseStudy.evidence.map((item) => item.id)).size,
    caseStudy.evidence.length,
    `${caseStudy.id} evidence ids must be unique.`
  );

  const outcomes = new Set(
    Array.from({ length: 8 }, (_, mask) => {
      const choices = [0, 1, 2].map((axisIndex) => (mask >> axisIndex) & 1);
      return outcomeForScore(caseStudy, scoreChoices(caseStudy, choices)).id;
    })
  );
  assert.ok(outcomes.size >= 2, `${caseStudy.id} must change outcome across conditions.`);

  for (const evidence of caseStudy.evidence) {
    assert.ok(evidence.summary.length >= 20, `${evidence.id} summary is too short.`);
    assert.ok(evidence.sourceQuery.length >= 4, `${evidence.id} needs a source query.`);
    assert.ok([1, 2, 3].includes(evidence.strength), `${evidence.id} has an invalid strength.`);
  }
}

const evidenceCount = CASE_STUDIES.reduce(
  (count, caseStudy) => count + caseStudy.evidence.length,
  0
);
assert.equal(evidenceCount, 32, "The public demo must expose exactly 32 evidence cards.");

console.log(
  JSON.stringify(
    {
      status: "PASS",
      cases: CASE_STUDIES.length,
      evidence: evidenceCount,
      outcomes: CASE_STUDIES.reduce(
        (count, caseStudy) => count + caseStudy.outcomes.length,
        0
      )
    },
    null,
    2
  )
);
