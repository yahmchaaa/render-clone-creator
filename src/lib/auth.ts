import { useSyncExternalStore } from "react";
import type { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export interface AuthState {
  session: Session | null;
  user: User | null;
  loading: boolean;
}

/**
 * One shared auth store for the whole app. Previously every component called
 * getSession() itself; when the auth lock was busy (token refresh) those calls
 * could stall and leave screens on "Loading account…" forever. Now there is a
 * single listener, and loading is forced to resolve after 1.5s at most.
 */
let state: AuthState = { session: null, user: null, loading: true };
const listeners = new Set<() => void>();
let started = false;
const SERVER_STATE: AuthState = { session: null, user: null, loading: true };

function set(session: Session | null) {
  state = { session, user: session?.user ?? null, loading: false };
  listeners.forEach((l) => l());
}

function start() {
  if (started || typeof window === "undefined") return;
  started = true;
  const timeout = window.setTimeout(() => {
    if (state.loading) set(null);
  }, 1500);
  supabase.auth.onAuthStateChange((_event, session) => {
    window.clearTimeout(timeout);
    set(session);
  });
  supabase.auth
    .getSession()
    .then(({ data }) => {
      window.clearTimeout(timeout);
      set(data.session);
    })
    .catch(() => set(null));
}

function subscribe(cb: () => void) {
  start();
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export function useAuth(): AuthState {
  return useSyncExternalStore(subscribe, () => state, () => SERVER_STATE);
}

/** Turns backend auth errors into plain, friendly messages. */
export function friendlyAuthError(error: unknown): string {
  const e = error as { code?: string; message?: string } | null;
  const code = e?.code ?? "";
  const msg = (e?.message ?? "").toLowerCase();
  if (code === "invalid_credentials" || msg.includes("invalid login"))
    return "That email and password don't match. Try again or reset your password.";
  if (code === "email_not_confirmed" || msg.includes("not confirmed"))
    return "Please confirm your email first. Check your inbox for the link.";
  if (code === "user_already_exists" || code === "email_exists" || msg.includes("already registered"))
    return "An account with this email already exists. Try logging in instead.";
  if (code === "weak_password" || msg.includes("weak") || msg.includes("pwned"))
    return "That password is too easy to guess. Try a longer one with numbers and symbols.";
  if (code === "over_email_send_rate_limit" || msg.includes("rate limit"))
    return "Too many emails sent. Wait a few minutes and try again.";
  if (code === "same_password") return "Pick a password different from your current one.";
  return e?.message || "Something went wrong. Please try again.";
}

/** 0-4 score for the strength hint. */
export function passwordStrength(pw: string): { score: number; label: string } {
  let s = 0;
  if (pw.length >= 8) s++;
  if (pw.length >= 12) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  const labels = ["Too weak", "Weak", "Okay", "Strong", "Very strong"];
  return { score: s, label: pw ? labels[s]! : "" };
}

export const WELCOMED_KEY = "neoviv.welcomed.v1";
