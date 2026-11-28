import { useState } from "react";
import { pageWindow } from "@/lib/page-window";

/** Bounded pages: discard previous card DOM rather than accumulating every profile. */
export function usePageWindow<T>(items: readonly T[], resetKey: string) {
  const [selection, setSelection] = useState({ key: resetKey, page: 0 });
  if (selection.key !== resetKey) {
    // Remember the reset, so clearing a search cannot resurrect an old page.
    setSelection({ key: resetKey, page: 0 });
  }
  const window = pageWindow(items, selection.key === resetKey ? selection.page : 0);
  const setPage = (page: number) => setSelection({ key: resetKey, page });
  return { ...window, setPage };
}