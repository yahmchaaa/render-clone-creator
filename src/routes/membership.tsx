import { createFileRoute, Link } from "@tanstack/react-router";
import { BadgeCheck, LibraryBig, Loader2, Sparkles } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { DetailShell, Eyebrow } from "@/components/neoviv/chrome";
import { DropIcon } from "@/components/neoviv/DropIcon";
import { createCheckoutSession } from "@/lib/billing.functions";
import {
  MEMBERSHIP_PERKS,
  MEMBERSHIP_PRICE,
  MEMBERSHIP_TRIAL_DAYS,
} from "@/lib/data";
import { BILLING_LIVE, useMembership } from "@/lib/membership";

/** Icon order matches MEMBERSHIP_PERKS in @/lib/data. */
const PERK_ICONS = [LibraryBig, DropIcon, Sparkles, BadgeCheck];

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Membership — neoviv" },
      {
        name: "description",
        content:
          "Go limitless: every peptide profile and drip deep-dive. 3-day free trial, then $4.99/mo. Cancel anytime.",
      },
      { property: "og:title", content: "Membership — neoviv" },
      {
        property: "og:description",
        content:
          "Go limitless: every peptide profile and drip deep-dive. 3-day free trial, then $4.99/mo. Cancel anytime.",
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
      toast.error(
        error instanceof Error
          ? error.message
          : "Checkout didn't start — try again.",
      );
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
            Go limitless
          </h1>
          <p className="text-sm leading-relaxed text-ink-soft">
            Every profile, every drip deep-dive, every answer from Droppy — the
            whole guide, unlocked.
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
                  <span className="block text-sm font-bold text-ink">
                    {perk.title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-snug text-ink-soft">
                    {perk.detail}
                  </span>
                </span>
              </div>
            );
          })}
        </section>

        <section
          aria-label="Pricing"
          className="space-y-4 rounded-2xl border border-teal-300/60 bg-teal-tint p-5 text-center shadow-sm"
        >
          <p className="inline-block rounded-full border border-teal-300/60 bg-paper-raised px-3 py-1 font-mono text-[10px] font-medium uppercase tracking-[0.14em] text-teal-700">
            {BILLING_LIVE
              ? `${MEMBERSHIP_TRIAL_DAYS}-day free trial`
              : "Early access — everything free"}
          </p>
          <p className="font-display text-4xl font-bold tracking-tight text-ink">
            {BILLING_LIVE ? (
              <>
                {MEMBERSHIP_PRICE}
                <span className="text-base font-semibold text-ink-soft">
                  /mo
                </span>
              </>
            ) : (
              "Free"
            )}
          </p>
          <p className="text-xs leading-snug text-ink-soft">
            {BILLING_LIVE
              ? `Free for ${MEMBERSHIP_TRIAL_DAYS} days, then ${MEMBERSHIP_PRICE}/mo. Cancel anytime — no emails, no phone calls.`
              : `The full guide is free while we're in early access. Membership (${MEMBERSHIP_PRICE}/mo after a ${MEMBERSHIP_TRIAL_DAYS}-day trial) starts when we launch publicly.`}
          </p>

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
              className="flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-paper-raised transition-colors hover:bg-teal-500"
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
              className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-paper-raised transition-colors hover:bg-teal-500 disabled:opacity-50"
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

        <p className="text-center font-mono text-[11px] leading-relaxed tracking-wide text-ink-faint">
          Educational reference only — not medical advice. IV therapy is
          provided separately by NeoViv's licensed nurses.
        </p>
      </div>
    </DetailShell>
  );
}
