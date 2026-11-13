import { useSyncExternalStore } from "react";
import { categorySlug } from "./data";

const images = import.meta.glob("../assets/categories/*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;

/** Category hero illustration; peptides use their category's image. */
export function categoryImage(category: string): string | undefined {
  return images[`../assets/categories/${categorySlug(category)}.webp`];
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
