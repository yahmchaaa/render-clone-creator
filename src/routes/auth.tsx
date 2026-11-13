import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Capacitor } from "@capacitor/core";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { DetailShell } from "@/components/neoviv/chrome";
import { DropIcon } from "@/components/neoviv/DropIcon";
import { SocialButtons } from "@/components/neoviv/AuthButtons";
import { supabase } from "@/integrations/supabase/client";
import { friendlyAuthError, passwordStrength, useAuth, WELCOMED_KEY } from "@/lib/auth";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/education";

type Mode = "signin" | "signup" | "forgot";
interface AuthSearch {
  next?: string | undefined;
  mode?: Mode | undefined;
}

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): AuthSearch => {
    const next = search["next"];
    const mode = search["mode"];
    return {
      next: typeof next === "string" && next.startsWith("/") && !next.startsWith("//") ? next : undefined,
      mode: mode === "signin" || mode === "signup" || mode === "forgot" ? mode : undefined,
    };
  },
  head: () => ({
    meta: [
      { title: "Sign in or sign up: neoviv" },
      { name: "description", content: "Create a free neoviv account to save favorites and keep your tracker in sync." },
      { property: "og:title", content: "Sign in or sign up: neoviv" },
      { property: "og:description", content: "Create a free neoviv account to save favorites and keep your tracker in sync." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

const field =
  "w-full rounded-xl border border-line bg-paper-raised px-3.5 py-3 text-sm text-ink shadow-sm outline-none placeholder:text-ink-faint focus:border-teal-400";

function AuthPage() {
  const search = Route.useSearch();
  const next = search.next ?? "/";
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [mode, setMode] = useState<Mode>(search.mode ?? "signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [unverified, setUnverified] = useState(false);
  const [sent, setSent] = useState<null | "confirm" | "reset">(null);
  const [isNative, setIsNative] = useState(false);

  useEffect(() => {
    setIsNative(Capacitor.isNativePlatform());
    // Expired or invalid email links come back with an error in the URL hash.
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const desc = hash.get("error_description");
    if (desc) setError(desc.replace(/\+/g, " ") + ". Request a new link below.");
  }, []);

  useEffect(() => setMode(search.mode ?? "signin"), [search.mode]);

  useEffect(() => {
    if (!loading && user) {
      window.localStorage.setItem(WELCOMED_KEY, "1");
      void navigate({ to: next, replace: true });
    }
  }, [loading, user, navigate, next]);

  const switchMode = (m: Mode) => {
    setMode(m);
    setError(null);
    setUnverified(false);
    setSent(null);
  };

  const submit = async () => {
    if (busy) return;
    setBusy(true);
    setError(null);
    setUnverified(false);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (error) {
          if (error.code === "email_not_confirmed") setUnverified(true);
          throw error;
        }
      } else if (mode === "signup") {
        if (passwordStrength(password).score < 1) throw new Error("Use at least 8 characters for your password.");
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { emailRedirectTo: window.location.origin, data: { full_name: name.trim() } },
        });
        if (error) throw error;
        // With confirmation on, an existing email returns a user with no identities.
        if (data.user && data.user.identities?.length === 0) throw { code: "user_already_exists" };
        if (!data.session) setSent("confirm");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/reset-password`,
        });
        if (error) throw error;
        setSent("reset");
      }
    } catch (e) {
      setError(friendlyAuthError(e));
    } finally {
      setBusy(false);
    }
  };

  const resend = async () => {
    const { error } = await supabase.auth.resend({
      type: "signup",
      email: email.trim(),
      options: { emailRedirectTo: window.location.origin },
    });
    if (error) toast.error(friendlyAuthError(error));
    else toast.success("New confirmation email sent.");
  };

  const strength = passwordStrength(password);
  const title = mode === "signin" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset your password";

  return (
    <DetailShell label="Account">
      <div className="space-y-5 pt-2">
        <header className="space-y-2 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-teal-tint">
            <DropIcon className="h-6 w-5" />
          </span>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink">{title}</h1>
          <p className="text-sm leading-snug text-ink-soft">
            {mode === "forgot"
              ? "Enter your email and we'll send you a reset link."
              : "Save favorites and your tracker across devices. Everything is free."}
          </p>
        </header>

        {sent ? (
          <div className="space-y-3 rounded-2xl border border-teal-300/60 bg-teal-tint p-5 text-center">
            <p className="font-display text-lg font-bold text-ink">Check your inbox</p>
            <p className="text-sm leading-snug text-ink-soft">
              {sent === "confirm" ? "We sent a confirmation link to " : "We sent a password reset link to "}
              <span className="font-semibold text-ink">{email}</span>.
              {sent === "confirm" ? " Tap it to verify your email, then you're in." : " Tap it to choose a new password."}
            </p>
            {sent === "confirm" && (
              <button type="button" onClick={() => void resend()} className="text-sm font-semibold text-teal-700 underline underline-offset-4">
                Resend email
              </button>
            )}
            <button type="button" onClick={() => switchMode("signin")} className="block w-full text-sm font-semibold text-ink-soft underline underline-offset-4">
              Back to log in
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {!isNative && mode !== "forgot" && (
              <>
                <SocialButtons />
                <div className="flex items-center gap-3" aria-hidden="true">
                  <span className="h-px flex-1 bg-line" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">or email</span>
                  <span className="h-px flex-1 bg-line" />
                </div>
              </>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void submit();
              }}
              className="space-y-2.5"
            >
              {mode === "signup" && (
                <input aria-label="Name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" className={field} />
              )}
              <input aria-label="Email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={field} />
              {mode !== "forgot" && (
                <div className="relative">
                  <input
                    aria-label="Password"
                    type={show ? "text" : "password"}
                    required
                    minLength={mode === "signup" ? 8 : 6}
                    autoComplete={mode === "signin" ? "current-password" : "new-password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={mode === "signup" ? "Password (8+ characters)" : "Password"}
                    className={`${field} pr-11`}
                  />
                  <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-ink-faint">
                    {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                  </button>
                </div>
              )}
              {mode === "signup" && password && (
                <div className="space-y-1" aria-live="polite">
                  <div className="grid grid-cols-4 gap-1">
                    {[1, 2, 3, 4].map((i) => (
                      <span key={i} className={`h-1 rounded-full ${strength.score >= i ? (strength.score >= 3 ? "bg-teal-500" : "bg-coral-500") : "bg-line"}`} />
                    ))}
                  </div>
                  <p className="text-xs text-ink-faint">
                    {strength.label}. Mix upper and lower case, numbers and a symbol.
                  </p>
                </div>
              )}
              {mode === "signin" && (
                <button type="button" onClick={() => switchMode("forgot")} className="block text-xs font-semibold text-teal-700">
                  Forgot password?
                </button>
              )}
              {error && (
                <div role="alert" className="rounded-xl border border-coral-500/40 bg-coral-500/10 px-3 py-2.5 text-sm text-ink">
                  {error}
                  {unverified && (
                    <button type="button" onClick={() => void resend()} className="mt-1 block font-semibold text-teal-700 underline underline-offset-4">
                      Resend confirmation email
                    </button>
                  )}
                </div>
              )}
              <button type="submit" disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-onfill transition-colors hover:bg-teal-500 disabled:opacity-50">
                {busy && <Loader2 className="size-4 animate-spin" />}
                {mode === "signin" ? "Log in" : mode === "signup" ? "Create account" : "Send reset link"}
              </button>
            </form>

            <p className="text-center text-sm text-ink-soft">
              {mode === "signup" ? "Already have an account? " : mode === "signin" ? "New to neoviv? " : "Remembered it? "}
              <button type="button" onClick={() => switchMode(mode === "signup" ? "signin" : mode === "signin" ? "signup" : "signin")} className="font-semibold text-teal-700 underline underline-offset-4">
                {mode === "signin" ? "Sign up" : "Log in"}
              </button>
            </p>
          </div>
        )}

        <p className="text-center text-xs leading-relaxed text-ink-faint">{EDUCATIONAL_DISCLAIMER}</p>
        <p className="text-center font-mono text-[10px] tracking-wide text-ink-faint">
          <Link to="/privacy" className="underline underline-offset-2">Privacy policy</Link>
        </p>
      </div>
    </DetailShell>
  );
}
