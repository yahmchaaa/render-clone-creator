import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./auth";

export type MembershipStatus =
  "loading" | "anonymous" | "free" | "trialing" | "active" | "past_due" | "canceled";

export interface Membership {
  status: MembershipStatus;
  /** True while a trial or paid period is running. */
  isMember: boolean;
  trialEndsAt: string | null;
  currentPeriodEnd: string | null;
}

interface SubscriptionRow {
  status: string;
  trial_ends_at: string | null;
  current_period_end: string | null;
}

const ENTITLED = new Set(["trialing", "active"]);

/**
 * Billing goes live after TestFlight, just before public launch. While this
 * is false everyone is treated as a member, flip to true once Stripe
 * checkout + webhook are wired up.
 *
 * Scope: even when live, membership ONLY gates Droppy (the AI guide) and the
 * deals tier (first-drip discount, member drip pricing, the Drop newsletter).
 * The peptide library, search, glossary, saved profiles, and the full
 * infusion menu, including drip deep-dives, always stay free. Plans: 3-day
 * free trial then $4.99/mo, or a $99.99 one-time lifetime unlock.
 */
export const BILLING_LIVE = false;

/** Current user's membership entitlement, from the subscriptions table. */
export function useMembership(): Membership {
  const { user, loading: authLoading } = useAuth();

  const query = useQuery<SubscriptionRow | null>({
    queryKey: ["subscription", user?.id],
    enabled: Boolean(user),
    staleTime: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("subscriptions")
        .select("status, trial_ends_at, current_period_end")
        .eq("user_id", user!.id)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  if (!BILLING_LIVE) {
    return {
      status: "active",
      isMember: true,
      trialEndsAt: null,
      currentPeriodEnd: null,
    };
  }

  if (authLoading || (user && query.isPending)) {
    return {
      status: "loading",
      isMember: false,
      trialEndsAt: null,
      currentPeriodEnd: null,
    };
  }
  if (!user) {
    return {
      status: "anonymous",
      isMember: false,
      trialEndsAt: null,
      currentPeriodEnd: null,
    };
  }

  const row = query.data ?? null;
  const status = (row?.status ?? "free") as MembershipStatus;
  return {
    status,
    isMember: ENTITLED.has(status),
    trialEndsAt: row?.trial_ends_at ?? null,
    currentPeriodEnd: row?.current_period_end ?? null,
  };
}
