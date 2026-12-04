import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./auth";
import { tapHaptic } from "./native";

const KEY = "neoviv.saved.v1";
const EVENT = "neoviv:saved-changed";

function readLocal(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((c): c is string => typeof c === "string") : [];
  } catch {
    return [];
  }
}

function writeLocal(codes: string[]) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(codes));
  } catch {
    /* storage unavailable (private mode): cloud copy still holds */
  }
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Bookmarked peptide codes.
 *
 * Signed out: localStorage only (key `neoviv.saved.v1`), same as before.
 * Signed in: the account's `saved_peptides` rows are the source of truth, so
 * bookmarks follow the user across devices. Anything saved while signed out is
 * migrated up on first sign-in, and the local copy stays as an offline mirror.
 */
export function useSaved() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [saved, setSaved] = useState<string[]>([]);
  const userId = user?.id ?? null;
  const migratedFor = useRef<string | null>(null);

  // Local copy + cross-component/tab sync.
  useEffect(() => {
    setSaved(readLocal());
    const sync = () => setSaved(readLocal());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  // Pull the account's bookmarks and push up anything saved while signed out.
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;

    (async () => {
      const { data, error } = await supabase.from("saved_peptides").select("code");
      if (cancelled || error) return;
      const cloud = (data ?? []).map((row) => row.code);

      if (migratedFor.current !== userId) {
        migratedFor.current = userId;
        const pending = readLocal().filter((code) => !cloud.includes(code));
        if (pending.length > 0) {
          const { error: insertError } = await supabase
            .from("saved_peptides")
            .insert(pending.map((code) => ({ user_id: userId, code })));
          if (!insertError) cloud.push(...pending);
        }
      }

      if (!cancelled) writeLocal(cloud);
    })();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  const toggle = useCallback(
    (code: string) => {
      if (!userId) {
        toast("Favorites need a free account", {
          description: "Sign in to save peptides and find them on any device.",
          action: {
            label: "Sign in",
            onClick: () =>
              void navigate({ to: "/auth", search: { mode: "signin", next: window.location.pathname } }),
          },
        });
        return;
      }
      void tapHaptic();
      const current = readLocal();
      const isSaved = current.includes(code);
      const next = isSaved ? current.filter((c) => c !== code) : [...current, code];
      writeLocal(next);

      void (async () => {
        if (isSaved) {
          await supabase.from("saved_peptides").delete().eq("user_id", userId).eq("code", code);
        } else {
          await supabase
            .from("saved_peptides")
            .upsert({ user_id: userId, code }, { onConflict: "user_id,code", ignoreDuplicates: true });
        }
      })();
    },
    [userId, navigate],
  );

  return { saved: userId ? saved : [], toggle };
}
