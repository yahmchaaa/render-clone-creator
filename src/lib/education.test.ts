import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { freeAccess } from './education';
import { PEPTIDES } from './data';
import { profileFacts } from './profile-facts';

describe('Free informational reference', () => {
 test('Every visitor has free access without a paid period or trial', () => {
  assert.deepEqual(freeAccess(), {status:'free',isMember:true,trialEndsAt:null,currentPeriodEnd:null});
 });
 test('All 40 existing records remain in the catalog with supplemental reference facts', () => {
  assert.equal(PEPTIDES.length,40);
  assert.equal(new Set(PEPTIDES.map(p => p.code)).size,40);
  for(const peptide of PEPTIDES) {
   const facts = profileFacts(peptide);
   assert.ok(facts.mechanism.length > 30);
   assert.ok(facts.halfLife.length > 30);
   assert.ok(facts.sideEffects.length > 0);
  }
 });
});