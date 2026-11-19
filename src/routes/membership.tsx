import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ChevronRight, Loader2, Lock, LogIn, LogOut, ShieldCheck, Trash2, UserRound, type LucideIcon } from "lucide-react";
import { useState, type ReactNode } from "react";
import { SAFETY_BANNER_TEXT } from "@/lib/data";
import { useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { DetailShell, Eyebrow } from "@/components/neoviv/chrome";
import { Button } from "@/components/ui/button";
import { deleteAccount } from "@/lib/account.functions";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/education";
export const Route = createFileRoute("/membership")({
 head: () => ({ meta: [{title:"Settings and account: neoviv"},{name:"description",content:"Free access, educational safety information and neoviv account controls."},{property:"og:title",content:"Settings and account: neoviv"},{property:"og:description",content:"Free access, privacy and account controls."},{property:"og:type",content:"website"},{name:"twitter:card",content:"summary"}] }),
 component: SettingsPage,
});
function SettingsPage() {
  const { user } = useAuth();
  return (
    <DetailShell label="Settings">
      <div className="space-y-6">
        <h1 className="font-display text-[28px] font-semibold text-ink">Settings</h1>
        <Group>
          {user ? (
            <Row to="/profile" icon={UserRound} label="Profile" />
          ) : (
            <Row to="/auth" search={{ next: "/membership", mode: "signin" }} icon={LogIn} label="Sign in" />
          )}
          <Row to="/privacy" icon={Lock} label="Privacy policy" />
        </Group>
        <AccountSection />
        <section className="flex gap-3 rounded-[20px] bg-paper-raised p-4 ring-1 ring-line/60">
          <ShieldCheck className="size-5 flex-none text-teal-400" />
          <div className="space-y-1">
            <h2 className="text-sm font-semibold text-ink">Always free</h2>
            <p className="text-sm text-ink-soft">Every profile, infusion guide, favorite, Droppy answer and optional tracking feature is free. No subscription or payment required.</p>
          </div>
        </section>
        <section className="space-y-2 rounded-[20px] bg-paper-raised p-4 ring-1 ring-line/60">
          <h2 className="text-sm font-semibold text-ink">Educational use</h2>
          <p className="text-sm leading-relaxed text-ink-soft">{SAFETY_BANNER_TEXT}</p>
          <p className="text-sm leading-relaxed text-ink-soft">{EDUCATIONAL_DISCLAIMER}</p>
        </section>
      </div>
    </DetailShell>
  );
}

function Group({ children }: { children: ReactNode }) {
  return <div className="divide-y divide-line/60 overflow-hidden rounded-[20px] bg-paper-raised ring-1 ring-line/60">{children}</div>;
}

function Row({ to, search, icon: Icon, label }: { to: "/profile" | "/privacy" | "/auth"; search?: { next: string; mode: "signin" }; icon: LucideIcon; label: string }) {
  return (
    <Link to={to} search={search as never} className="flex items-center gap-3 px-4 py-3.5 text-sm text-ink transition-colors hover:bg-muted">
      <Icon className="size-[18px] text-teal-400" strokeWidth={1.75} />
      <span className="flex-1">{label}</span>
      <ChevronRight className="size-4 text-ink-faint" />
    </Link>
  );
}

function AccountSection() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [deleting, setDeleting] = useState(false);

  if (loading || !user) return null;

  const signOut = async () => {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    toast.success("Signed out: see you soon.");
    void navigate({ to: "/auth", search: { mode: "signin" }, replace: true });
  };

  const onDelete = async () => {
    if (deleting) return;
    const confirmed = window.confirm(
      "Delete your neoviv account for good? Your profile, favorites and tracker history are removed permanently. This can't be undone.",
    );
    if (!confirmed) return;
    setDeleting(true);
    try {
      await deleteAccount({ data: undefined });
      queryClient.clear();
      window.localStorage.removeItem("neoviv.saved.v1");
      await supabase.auth.signOut({ scope: "local" });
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
      className="space-y-3 rounded-[20px] bg-paper-raised p-4 ring-1 ring-line/60"
    >
      <Eyebrow>Account</Eyebrow>
      <p className="truncate text-sm font-semibold text-ink">{user.email}</p>
      <div className="grid grid-cols-2 gap-2.5">
        <Button
          type="button"
          onClick={() => void signOut()}
          className="pressable flex items-center justify-center gap-1.5 rounded-xl border border-line bg-paper px-3 py-2.5 text-xs font-semibold text-ink-soft transition-colors hover:text-ink"
        >
          <LogOut className="size-3.5" />
          Sign out
        </Button>
        <Button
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
        </Button>
      </div>
    </section>
  );
}
