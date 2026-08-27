import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Capacitor } from "@capacitor/core";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { DetailShell } from "@/components/neoviv/chrome";
import { DropIcon } from "@/components/neoviv/DropIcon";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";

interface AuthSearch {
  next?: string | undefined;
}

export const Route = createFileRoute("/auth")({
  validateSearch: (search: Record<string, unknown>): AuthSearch => {
    const next = search["next"];
    return typeof next === "string" &&
      next.startsWith("/") &&
      !next.startsWith("//")
      ? { next }
      : {};
  },
  head: () => ({
    meta: [
      { title: "Sign in: neoviv" },
      {
        name: "description",
        content:
          "Sign in to neoviv to start your 3-day free trial and unlock the full peptide field guide.",
      },
      { property: "og:title", content: "Sign in: neoviv" },
      {
        property: "og:description",
        content:
          "Sign in to neoviv to start your 3-day free trial and unlock the full peptide field guide.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const { next = "/" } = Route.useSearch();
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">("signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [confirmSent, setConfirmSent] = useState(false);
  // Native shells (iOS/Android) can't complete the Google redirect flow inside
  // the embedded webview — hide the option there and default to email/password.
  const [isNative, setIsNative] = useState(false);

  useEffect(() => {
    setIsNative(Capacitor.isNativePlatform());
  }, []);

  useEffect(() => {
    if (!loading && user) {
      void navigate({ to: next, replace: true });
    }
  }, [loading, user, navigate, next]);

  const submitEmail = async () => {
    if (busy) return;
    setBusy(true);
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: window.location.origin },
        });
        if (error) throw error;
        setConfirmSent(true);
      }
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    } finally {
      setBusy(false);
    }
  };

  const signInWithGoogle = async () => {
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) {
      toast.error("Google sign-in didn't work. Try email instead.");
    }
    // On success the helper redirects / sets the session itself.
  };

  return (
    <DetailShell label="Account">
      <div className="space-y-5 pt-2">
        <header className="space-y-2 text-center">
          <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-teal-tint">
            <DropIcon className="h-6 w-5" />
          </span>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink">
            {mode === "signin" ? "Welcome back" : "Create your account"}
          </h1>
          <p className="text-sm leading-snug text-ink-soft">
            One account for your membership trial, saved profiles, and Droppy.
          </p>
        </header>

        {confirmSent ? (
          <div className="space-y-3 rounded-2xl border border-teal-300/60 bg-teal-tint p-5 text-center">
            <p className="font-display text-lg font-bold text-ink">
              Check your inbox
            </p>
            <p className="text-sm leading-snug text-ink-soft">
              We sent a confirmation link to{" "}
              <span className="font-semibold text-ink">{email}</span>. Confirm
              it, then come back and sign in.
            </p>
            <button
              type="button"
              onClick={() => {
                setConfirmSent(false);
                setMode("signin");
              }}
              className="text-sm font-semibold text-teal-700 underline underline-offset-4"
            >
              Back to sign in
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {!isNative && (
              <>
                <button
                  type="button"
                  onClick={() => void signInWithGoogle()}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-paper-raised px-4 py-3 text-sm font-semibold text-ink shadow-sm transition-colors hover:bg-muted"
                >
                  <GoogleMark />
                  Continue with Google
                </button>

                <div className="flex items-center gap-3" aria-hidden="true">
                  <span className="h-px flex-1 bg-line" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                    or email
                  </span>
                  <span className="h-px flex-1 bg-line" />
                </div>
              </>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                void submitEmail();
              }}
              className="space-y-2.5"
            >
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-line bg-paper-raised px-3.5 py-3 text-sm text-ink shadow-sm outline-none placeholder:text-ink-faint focus:border-teal-400"
              />
              <input
                type="password"
                required
                minLength={6}
                autoComplete={
                  mode === "signin" ? "current-password" : "new-password"
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password (6+ characters)"
                className="w-full rounded-xl border border-line bg-paper-raised px-3.5 py-3 text-sm text-ink shadow-sm outline-none placeholder:text-ink-faint focus:border-teal-400"
              />
              <button
                type="submit"
                disabled={busy}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-onfill transition-colors hover:bg-teal-500 disabled:opacity-50"
              >
                {busy && <Loader2 className="size-4 animate-spin" />}
                {mode === "signin" ? "Sign in" : "Create account"}
              </button>
            </form>

            <p className="text-center text-sm text-ink-soft">
              {mode === "signin"
                ? "New to neoviv? "
                : "Already have an account? "}
              <button
                type="button"
                onClick={() =>
                  setMode(mode === "signin" ? "signup" : "signin")
                }
                className="font-semibold text-teal-700 underline underline-offset-4"
              >
                {mode === "signin" ? "Create one" : "Sign in"}
              </button>
            </p>
          </div>
        )}

        <p className="text-center font-mono text-[10px] leading-relaxed tracking-wide text-ink-faint">
          Educational reference only, not medical advice.{" "}
          <Link to="/privacy" className="underline underline-offset-2">
            Privacy policy
          </Link>
        </p>
      </div>
    </DetailShell>
  );
}

function GoogleMark() {
  return (
    <svg
      className="size-4"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
    >
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47a5.57 5.57 0 0 1-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09A11.99 11.99 0 0 0 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29A7.2 7.2 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29a11.99 11.99 0 0 0 0 10.76l3.98-3.09Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42A11.98 11.98 0 0 0 12 0 11.99 11.99 0 0 0 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75Z"
      />
    </svg>
  );
}
