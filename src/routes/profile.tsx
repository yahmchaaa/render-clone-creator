import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { DetailShell } from "@/components/neoviv/chrome";
import { SignInPrompt } from "@/components/neoviv/SignInPrompt";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "Your profile: neoviv" },
      { name: "description", content: "Your neoviv name and email." },
      { property: "og:title", content: "Your profile: neoviv" },
      { property: "og:description", content: "Your neoviv name and email." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Profile,
});

function Profile() {
  const { user, loading } = useAuth();
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!user) return;
    void supabase.from("profiles").select("display_name").eq("id", user.id).maybeSingle().then(({ data }) => {
      setName(data?.display_name ?? (user.user_metadata?.["full_name"] as string | undefined) ?? "");
    });
  }, [user]);

  const save = async () => {
    if (!user) return;
    setBusy(true);
    const { error } = await supabase.from("profiles").upsert({ id: user.id, display_name: name.trim() || null });
    setBusy(false);
    if (error) toast.error("Couldn't save your name. Try again.");
    else toast.success("Profile saved.");
  };

  return (
    <DetailShell label="Profile">
      <div className="mx-auto w-full max-w-md space-y-6">
        <h1 className="font-display text-[42px] font-medium leading-none tracking-[-0.025em] text-ink">Profile</h1>
        {loading ? (
          <p className="text-sm text-ink-faint">Loading account…</p>
        ) : !user ? (
          <SignInPrompt title="No account yet" body="Create a free account to keep a profile, favorites and your tracker." next="/profile" />
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); void save(); }} className="glass-card space-y-4 rounded-[22px] p-5">
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-ink-soft">Name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} maxLength={80} autoComplete="name" className="premium-input w-full rounded-2xl px-4 py-3 text-sm text-ink outline-none" />
            </label>
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-ink-soft">Email</span>
              <p className="truncate rounded-xl border border-line bg-paper px-3.5 py-3 text-sm text-ink-soft">{user.email}</p>
            </div>
            <button type="submit" disabled={busy} className="pressable flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-500 px-4 py-3.5 text-sm font-semibold text-onfill hover:bg-teal-400 disabled:opacity-50">
              {busy && <Loader2 className="size-4 animate-spin" />}Save
            </button>
          </form>
        )}
        <Link to="/membership" className="block text-center text-sm font-semibold text-teal-400">Settings</Link>
        <div className="flex justify-center"><DisclaimerLine /></div>
      </div>
    </DetailShell>
  );
}
