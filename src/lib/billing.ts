/**
 * Client-safe billing rules shared by the browser (useMembership) and the
 * server (Droppy's access check). Keep the two in sync through this file.
 */

/** Flip to false to reopen free early access. */
export const BILLING_LIVE = true;

/** Plans the app sells (human-readable price IDs). */
export const PRICE_MEMBER_MONTHLY = "neoviv_member_monthly";
export const PRICE_MEMBER_LIFETIME = "neoviv_member_lifetime";
export const TRIAL_DAYS = 3;

export interface EntitlementRow {
  plan: string | null;
  status: string | null;
  trial_ends_at: string | null;
  current_period_end: string | null;
}

/**
 * Entitlement rules (confirmed with the owner):
 * - lifetime: one payment, active forever.
 * - trialing/active/past_due: member while the period hasn't ended.
 * - canceled: access until the end of the paid period, then off.
 */
export function isEntitledRow(row: EntitlementRow | null | undefined): boolean {
  if (!row) return false;
  const periodEnd = row.current_period_end ? new Date(row.current_period_end).getTime() : null;
  if (row.plan === "lifetime") return row.status === "active";
  if (row.status === "trialing" || row.status === "active" || row.status === "past_due") {
    return periodEnd === null || periodEnd > Date.now();
  }
  if (row.status === "canceled") return periodEnd !== null && periodEnd > Date.now();
  return false;
}
