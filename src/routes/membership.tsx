import { createFileRoute, Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  BadgePercent,
  CalendarCheck,
  Loader2,
  LogOut,
  Mail,
  Sparkles,
  Trash2,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { DetailShell, Eyebrow } from "@/components/neoviv/chrome";
import { DropIcon } from "@/components/neoviv/DropIcon";
import { deleteAccount } from "@/lib/account.functions";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { MEMBERSHIP_PERKS } from "@/lib/data";

/** Icon order matches MEMBERSHIP_PERKS in @/lib/data. */
const PERK_ICONS = [BadgePercent, Sparkles, Mail, CalendarCheck];

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Free perks: neoviv" },
      {
        name: "description",
        content:
          "Everything in neoviv is free: the full peptide library, IV drip guide, Drop newsletter, and 30% off your first NeoViv infusion.",
      },
      { property: "og:title", content: "Free perks: neoviv" },
      {
        property: "og:description",
        content:
          "Every guide, profile, drip deep-dive, and the Drop newsletter — all free, always.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Membership,
});

function Membership() {
  return (
    <DetailShell label="Free perks">
      <div className="space-y-6 pt-2">
        <header className="space-y-2 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-teal-tint">
            <DropIcon className="h-6 w-5" />
          </span>
          <Eyebrow>
            <span>neoviv</span>
          </Eyebrow>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
            Everything's free
          </h1>
          <p className="text-sm leading-relaxed text-ink-soft">
            The whole guide, every drip, the Drop newsletter, and 30% off your first
            NeoViv infusion — all free, always. No account needed for most of it.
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

        <div className="flex items-center gap-2 rounded-2xl border border-teal-300/60 bg-teal-tint p-4">
          <BadgeCheck className="size-5 shrink-0 text-teal-700" />
          <p className="text-sm font-semibold text-ink">
            All free, always. No subscription, no trial, no credit card.
          </p>
        </div>

        <AccountSection />

        <p className="text-center font-mono text-[11px] leading-relaxed tracking-wide text-ink-faint">
          Educational reference only, not medical advice. IV therapy is provided
          separately by NeoViv's licensed nurses.{" "}
          <Link to="/privacy" className="underline underline-offset-2">
            Privacy policy
          </Link>
        </p>
      </div>
    </DetailShell>
  );
}

/** Signed-in account controls: sign out + self-serve deletion (App Store 5.1.1(v)). */
function AccountSection() {
  const { user, loading } = useAuth();
  const [deleting, setDeleting] = useState(false);

  if (loading || !user) return null;

  const signOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out: see you soon.");
  };

  const onDelete = async () => {
    if (deleting) return;
    const confirmed = window.confirm(
      "Delete your neoviv account? Your sign-in record is removed permanently. Saved profiles on this device stay until you clear them.",
    );
    if (!confirmed) return;
    setDeleting(true);
    try {
      await deleteAccount({ data: undefined });
      await supabase.auth.signOut();
      toast.success("Account deleted. Take care!");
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