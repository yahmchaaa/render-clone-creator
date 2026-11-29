import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { DetailShell } from "@/components/neoviv/chrome";
import { supabase } from "@/integrations/supabase/client";
import { friendlyAuthError, passwordStrength } from "@/lib/auth";

export const Route = createFileRoute("/reset-password")({
  head: () => ({
    meta: [
      { title: "Choose a new password: neoviv" },
      { name: "description", content: "Set a new password for your neoviv account." },
      { property: "og:title", content: "Choose a new password: neoviv" },
      { property: "og:description", content: "Set a new password for your neoviv account." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResetPassword,
});

function ResetPassword() {
  const navigate = useNavigate();
  const [ready, setReady] = useState<"wait" | "ok" | "bad">("wait");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const isRecovery = window.location.hash.includes("type=recovery");
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setReady("ok");
    });
    void supabase.auth.getSession().then(({ data: s }) => {
      if (s.session && isRecovery) setReady("ok");
    });
    const t = window.setTimeout(() => setReady((r) => (r === "wait" ? (isRecovery ? "ok" : "bad") : r)), 2500);
    return () => {
      data.subscription.unsubscribe();
      window.clearTimeout(t);
    };
  }, []);

  const submit = async () => {
    setBusy(true);
    setError(null);
    if (passwordStrength(password).score < 1) {
      setError("Use at least 8 characters for your password.");
      setBusy(false);
      return;
    }
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setError(friendlyAuthError(error));
    toast.success("Password updated. You're signed in.");
    void navigate({ to: "/", replace: true });
  };

  const s = passwordStrength(password);
  return (
    <DetailShell label="Account">
      <div className="mx-auto w-full max-w-md space-y-6 pt-2">
        <h1 className="font-display text-[42px] font-medium leading-[0.98] tracking-[-0.025em] text-ink">Choose a new password</h1>
        {ready === "bad" ? (
          <p className="text-sm text-ink-soft">
            This reset link is invalid or has expired. Go to Log in, tap "Forgot password?" and request a new one.
          </p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); void submit(); }} className="space-y-2.5">
            <div className="relative">
              <input aria-label="New password" type={show ? "text" : "password"} required minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="New password (8+ characters)" className="premium-input w-full rounded-2xl px-4 py-3.5 pr-11 text-sm text-ink outline-none" />
              <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-ink-faint">
                {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {password && <p className="text-xs text-ink-faint">{s.label}</p>}
            {error && <p role="alert" className="text-sm text-coral-500">{error}</p>}
            <button type="submit" disabled={busy || ready !== "ok"} className="pressable flex w-full items-center justify-center gap-2 rounded-2xl bg-teal-500 px-4 py-3.5 text-sm font-semibold text-onfill hover:bg-teal-400 disabled:opacity-50">
              {busy && <Loader2 className="size-4 animate-spin" />}Update password
            </button>
          </form>
        )}
        <div className="flex justify-center"><DisclaimerLine /></div>
      </div>
    </DetailShell>
  );
}
