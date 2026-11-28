import { useSyncExternalStore } from "react";
import { categorySlug } from "./data";

const images = import.meta.glob("../assets/vials/*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;

/** Category tile: a group-of-vials photo. */
export function categoryImage(category: string): string | undefined {
  const fallback: Record<string, string> = { "Hormone & Reproductive": "Libido & Sexual Health", "Prescription Medicines": "Immune & Vitality" };
  return (
    images[`../assets/vials/group-${categorySlug(category)}.webp`] ??
    images[`../assets/vials/group-${categorySlug(fallback[category] ?? "Healing & Recovery")}.webp`]
  );
}

/** Per-peptide vial photo keyed by catalog code; falls back to the category shot. */
export function peptideImage(peptide: { code: string; category: string }): string | undefined {
  return images[`../assets/vials/${peptide.code.toLowerCase()}.webp`] ?? categoryImage(peptide.category);
}

/* Recently viewed profiles (device-local, max 8). */
const KEY = "neoviv.recent.v1";
const listeners = new Set<() => void>();
let cache: string[] | null = null;
function read(): string[] {
  if (cache) return cache;
  try {
    cache = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
  } catch {
    cache = [];
  }
  return cache!;
}
const EMPTY: string[] = [];
export function recordView(code: string) {
  const next = [code, ...read().filter((c) => c !== code)].slice(0, 8);
  cache = next;
  window.localStorage.setItem(KEY, JSON.stringify(next));
  listeners.forEach((l) => l());
}
export function useRecent(): string[] {
  return useSyncExternalStore(
    (l) => (listeners.add(l), () => listeners.delete(l)),
    read,
    () => EMPTY,
  );
}
