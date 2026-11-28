import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { freeAccess } from './education';
import { CORE_PEPTIDE_COUNT, PEPTIDES } from './data';
import { profileFacts } from './profile-facts';

describe('Free informational reference', () => {
 test('Every visitor has free access without a paid period or trial', () => {
  assert.deepEqual(freeAccess(), {status:'free',isMember:true,trialEndsAt:null,currentPeriodEnd:null});
 });
 test('The 40 core records remain and the catalog has 120+ unique entries with supplemental reference facts', () => {
  assert.equal(CORE_PEPTIDE_COUNT,40);
  assert.ok(PEPTIDES.length >= 120);
  assert.equal(new Set(PEPTIDES.map(p => p.code)).size,PEPTIDES.length);
  for(const peptide of PEPTIDES) {
   const facts = profileFacts(peptide);
   assert.ok(facts.mechanism.length > 30);
   assert.ok(facts.halfLife.length > 30);
   assert.ok(facts.sideEffects.length > 0);
  }
 });
});