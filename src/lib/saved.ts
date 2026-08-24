import { useCallback, useEffect, useState } from "react";

const KEY = "neoviv.saved.v1";
const EVENT = "neoviv:saved-changed";

function readSaved(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const parsed: unknown = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((c): c is string => typeof c === "string")
      : [];
  } catch {
    return [];
  }
}

/**
 * Bookmarked peptide codes persisted to localStorage (no auth for v1).
 * Syncs across components via a custom event and across tabs via `storage`.
 */
export function useSaved() {
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    setSaved(readSaved());
    const sync = () => setSaved(readSaved());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggle = useCallback((code: string) => {
    const current = readSaved();
    const next = current.includes(code)
      ? current.filter((c) => c !== code)
      : [...current, code];
    window.localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  }, []);

  return { saved, toggle };
}
