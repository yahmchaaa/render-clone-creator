import { freeAccess } from './education';
export type MembershipStatus = 'free';
export interface Membership { status: MembershipStatus; isMember: boolean; trialEndsAt: string | null; currentPeriodEnd: string | null }
export const BILLING_LIVE = false;
export function useMembership(): Membership { return freeAccess(); }
