import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluateGuideIndexV2 } from '../scripts/v2-skill-budget.mjs';

test('evaluateGuideIndexV2 checks <=600 token budget and routes to dsh-standards', () => {
  const ok = evaluateGuideIndexV2('# DSH Guide\n- ENTRY\n- FLOW\n- BOOST');
  assert.equal(ok.withinBudget, true);
  assert.equal(ok.routedChecker, 'dsh-standards');
  assert.equal(evaluateGuideIndexV2('a'.repeat(3000)).withinBudget, false);
});
