/// <reference types="bun" />
import { describe, expect, test } from 'bun:test';
import { freeAccess } from './education';
import { PEPTIDES } from './data';
import { profileFacts } from './profile-facts';

describe('Free informational reference', () => {
 test('Every visitor has free access without a paid period or trial', () => {
  expect(freeAccess()).toEqual({status:'free',isMember:true,trialEndsAt:null,currentPeriodEnd:null});
 });
 test('All 40 existing records remain in the catalog with supplemental reference facts', () => {
  expect(PEPTIDES.length).toBe(40);
  expect(new Set(PEPTIDES.map(p => p.code)).size).toBe(40);
  for(const peptide of PEPTIDES) {
   const facts = profileFacts(peptide);
   expect(facts.mechanism.length).toBeGreaterThan(30);
   expect(facts.halfLife.length).toBeGreaterThan(30);
   expect(facts.sideEffects.length).toBeGreaterThan(0);
  }
 });
});