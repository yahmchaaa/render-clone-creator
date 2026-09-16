import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import {
  BadgeCheck,
  BadgePercent,
  CalendarCheck,
  Check,
  Loader2,
  LogOut,
  Mail,
  Minus,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { DetailShell, Eyebrow } from "@/components/neoviv/chrome";
import { DropIcon } from "@/components/neoviv/DropIcon";
import { MemberDashboard } from "@/components/neoviv/MemberDashboard";
import { deleteAccount } from "@/lib/account.functions";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { createCheckoutSession } from "@/lib/billing.functions";
import {
  MEMBERSHIP_LIFETIME_PRICE,
  MEMBERSHIP_PERKS,
  MEMBERSHIP_PRICE,
  MEMBERSHIP_TRIAL_DAYS,
} from "@/lib/data";
import { BILLING_LIVE, useMembership } from "@/lib/membership";

/** Icon order matches MEMBERSHIP_PERKS in @/lib/data. */
const PERK_ICONS = [BadgePercent, Sparkles, Mail, CalendarCheck];

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership: neoviv" },
      {
        name: "description",
        content:
          "The neoviv deals club: 30% off your first drip, member-only infusion pricing, and the Drop newsletter. 3-day free trial, then $4.99/mo.",
      },
      { property: "og:title", content: "Membership: neoviv" },
      {
        property: "og:description",
        content:
          "The neoviv deals club: 30% off your first drip, member-only infusion pricing, and the Drop newsletter. 3-day free trial, then $4.99/mo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Membership,
});

function Membership() {
  const membership = useMembership();
  const [busy, setBusy] = useState(false);

  const startTrial = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const { url } = (await createCheckoutSession({
        data: undefined,
      })) as { url: string };
      window.location.href = url;
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Checkout didn't start: try again.");
      setBusy(false);
    }
  };

  return (
    <DetailShell label="Membership">
      <div className="space-y-6 pt-2">
        <header className="space-y-2 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-teal-tint">
            <DropIcon className="h-6 w-5" />
          </span>
          <Eyebrow>
            <span>neoviv membership</span>
          </Eyebrow>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
            Member drip deals
          </h1>
          <p className="text-sm leading-relaxed text-ink-soft">
            The whole guide, every profile, every drip deep-dive, Droppy, stays free, always.
            Membership is the deals club. If you work in healthcare, the lifetime unlock is built
            for you: the whole reference, once, forever.
          </p>
        </header>

        <section aria-label="What's included" className="space-y-2.5">
          {MEMBERSHIP_PERKS.map((perk, i) => {
            const Icon = PERK_ICONS[i] ?? DropIcon;
            return (
              <div
                key={perk.title}
                className="flex items-start gap-3 rounded-2xl border border-line bg-paper-raised p-3.5 shadow-sm"
              >
                <span className="flex size-9 flex-none items-center justify-center rounded-lg bg-teal-tint">
                  <Icon className="size-4 text-teal-700" />
                </span>
                <span>
                  <span className="block text-sm font-bold text-ink">{perk.title}</span>
                  <span className="mt-0.5 block text-sm leading-snug text-ink-soft">
                    {perk.detail}
                  </span>
                </span>
              </div>
            );
          })}
        </section>

        <FreeVsMember />

        <section
          aria-label="The math"
          className="space-y-2 rounded-2xl border border-line bg-paper-raised p-4 shadow-sm"
        >
          <Eyebrow>The math</Eyebrow>
          <p className="text-sm font-bold text-ink">One drip pays for the year</p>
          <p className="text-sm leading-snug text-ink-soft">
            IV drips in South Florida typically run $150–$250. Your 30% member code on the
            first one saves $45–$75, and a full year of membership is $59.88. Use it once and
            you're already even: every member deal after that is money back.
          </p>
        </section>

        <section
          aria-label="Pricing"
          className="space-y-4 rounded-2xl border border-teal-300/60 bg-teal-tint p-5 text-center shadow-sm"
        >
          <p className="inline-block rounded-full border border-teal-300/60 bg-paper-raised px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-teal-700">
            {BILLING_LIVE ? `${MEMBERSHIP_TRIAL_DAYS}-day free trial` : "Early access: deals on us"}
          </p>
          <p className="font-display text-4xl font-bold tracking-tight text-ink">
            {BILLING_LIVE ? (
              <>
                {MEMBERSHIP_PRICE}
                <span className="text-base font-semibold text-ink-soft">/mo</span>
              </>
            ) : (
              "Free"
            )}
          </p>
          <p className="text-xs leading-snug text-ink-soft">
            {BILLING_LIVE
              ? `Free for ${MEMBERSHIP_TRIAL_DAYS} days, then ${MEMBERSHIP_PRICE}/mo. Cancel anytime, no emails, no phone calls.`
              : `Everything's free while we're in early access, deals included. Membership (${MEMBERSHIP_PRICE}/mo after a ${MEMBERSHIP_TRIAL_DAYS}-day trial) starts at public launch. The library and drip menu stay free either way.`}
          </p>

          {BILLING_LIVE && (
            <div className="space-y-1 rounded-xl bg-paper-raised p-4">
              <p className="font-display text-lg font-bold text-ink">
                Or {MEMBERSHIP_LIFETIME_PRICE}, once, for life
              </p>
              <p className="text-xs leading-snug text-ink-soft">
                One payment, unlimited Droppy and member deals forever, no renewals. Built for
                nurses, med students, and anyone working in healthcare who wants the full
                reference at their fingertips.
              </p>
            </div>
          )}

          {membership.isMember ? (
            <div className="space-y-1.5 rounded-xl bg-paper-raised p-4">
              <p className="flex items-center justify-center gap-1.5 text-sm font-bold text-ink">
                <BadgeCheck className="size-4 text-teal-700" />
                You're a member
              </p>
              <p className="text-xs text-ink-soft">
                {!BILLING_LIVE
                  ? "Everything's unlocked during early access."
                  : membership.status === "trialing" && membership.trialEndsAt
                    ? `Trial ends ${new Date(membership.trialEndsAt).toLocaleDateString()}`
                    : membership.currentPeriodEnd
                      ? `Renews ${new Date(membership.currentPeriodEnd).toLocaleDateString()}`
                      : "Full access active"}
              </p>
            </div>
          ) : membership.status === "anonymous" ? (
            <Link
              to="/auth"
              search={{ next: "/membership" }}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-onfill transition-colors hover:bg-teal-500"
            >
              <DropIcon className="h-3.5 w-3" />
              Sign in to start free trial
            </Link>
          ) : membership.status === "loading" ? (
            <div
              className="flex h-12 items-center justify-center rounded-xl bg-paper-raised"
              aria-label="Checking membership"
            >
              <Loader2 className="size-4 animate-spin text-teal-700" />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => void startTrial()}
              disabled={busy}
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-onfill transition-colors hover:bg-teal-500 disabled:opacity-50"
            >
              {busy ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <DropIcon className="h-3.5 w-3" />
              )}
              Start {MEMBERSHIP_TRIAL_DAYS} days free
            </button>
          )}
        </section>

        <SignedInDashboard />

        <AccountSection />

        <p className="text-center font-mono text-[11px] leading-relaxed tracking-wide text-ink-faint">
          Educational reference only, not medical advice. IV therapy is provided separately by
          NeoViv's licensed nurses.{" "}
          <Link to="/privacy" className="underline underline-offset-2">
            Privacy policy
          </Link>
        </p>
      </div>
    </DetailShell>
  );
}

/** Saved profiles, infusion history and the Daily Drop, for signed-in members only. */
function SignedInDashboard() {
  const { user, loading } = useAuth();
  if (loading || !user) return null;
  return <MemberDashboard />;
}

/** Side-by-side of what stays free vs what the deals club adds. */
function FreeVsMember() {
  const rows: { label: string; free: boolean; member: boolean }[] = [
    { label: "Full peptide library and profiles", free: true, member: true },
    { label: "Every drip deep-dive and the compare tool", free: true, member: true },
    { label: "Droppy, your AI guide", free: true, member: true },
    { label: "30% off your first NeoViv drip", free: false, member: true },
    { label: "Member-only drip pricing each month", free: false, member: true },
    { label: "The Drop: deals and new drips first", free: false, member: true },
    { label: "Priority booking on busy weekends", free: false, member: true },
  ];
  return (
    <section
      aria-label="Free vs member"
      className="overflow-hidden rounded-2xl border border-line bg-paper-raised shadow-sm"
    >
      <div className="grid grid-cols-[1fr_auto_auto] items-center gap-x-3 border-b border-line px-4 py-3">
        <span className="font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-faint">
          What you get
        </span>
        <span className="w-12 text-center font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-ink-faint">
          Free
        </span>
        <span className="w-14 text-center font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-teal-700">
          Member
        </span>
      </div>
      <ul>
        {rows.map((row) => (
          <li
            key={row.label}
            className="grid grid-cols-[1fr_auto_auto] items-center gap-x-3 border-b border-line/60 px-4 py-2.5 last:border-0"
          >
            <span className="text-xs leading-snug text-ink">{row.label}</span>
            <span className="flex w-12 justify-center">
              {row.free ? (
                <Check className="size-3.5 text-ink-faint" aria-label="Included free" />
              ) : (
                <Minus className="size-3.5 text-line" aria-label="Not included" />
              )}
            </span>
            <span className="flex w-14 justify-center">
              <Check className="size-3.5 text-teal-700" aria-label="Included with membership" />
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Signed-in account controls: sign out + self-serve deletion (App Store 5.1.1(v)). */
function AccountSection() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [deleting, setDeleting] = useState(false);

  if (loading || !user) return null;

  const signOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out: see you soon.");
    void navigate({ to: "/" });
  };

  const onDelete = async () => {
    if (deleting) return;
    const confirmed = window.confirm(
      "Delete your neoviv account for good? Your sign-in and membership record are removed permanently. Saved profiles on this device stay until you clear them.",
    );
    if (!confirmed) return;
    setDeleting(true);
    try {
      await deleteAccount({ data: undefined });
      await supabase.auth.signOut();
      toast.success("Account deleted. Take care!");
      void navigate({ to: "/" });
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Couldn't delete your account: try again.",
      );
      setDeleting(false);
    }
  };

  return (
    <section
      aria-label="Account"
      className="space-y-3 rounded-2xl border border-line bg-paper-raised p-4 shadow-sm"
    >
      <Eyebrow>Account</Eyebrow>
      <p className="truncate text-sm font-semibold text-ink">{user.email}</p>
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => void signOut()}
          className="pressable flex items-center justify-center gap-1.5 rounded-xl border border-line bg-paper px-3 py-2.5 text-xs font-semibold text-ink-soft transition-colors hover:text-ink"
        >
          <LogOut className="size-3.5" />
          Sign out
        </button>
        <button
          type="button"
          onClick={() => void onDelete()}
          disabled={deleting}
          className="pressable flex items-center justify-center gap-1.5 rounded-xl border border-line bg-paper px-3 py-2.5 text-xs font-semibold text-ink-soft transition-colors hover:border-red-300 hover:text-red-600 disabled:opacity-50"
        >
          {deleting ? (
            <Loader2 className="size-3.5 animate-spin" />
          ) : (
            <Trash2 className="size-3.5" />
          )}
          Delete account
        </button>
      </div>
    </section>
  );
}
