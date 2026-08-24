import { useCallback, useEffect, useMemo, useState } from "react";

/**
 * Incremental "load more" pagination for long lists.
 *
 * `resetKey` should change whenever the list's semantics change (e.g. a
 * search query) so the visible count resets to the first page. Pass a
 * stable/memoized `items` array — list identity is intentionally not a
 * reset trigger, so filtering must be memoized by the caller.
 */
export function usePaged<T>(
  items: readonly T[],
  pageSize: number,
  resetKey?: unknown,
) {
  const [count, setCount] = useState(pageSize);

  useEffect(() => {
    setCount(pageSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- list identity
    // changes every render for inline filters; length + resetKey cover resets.
  }, [pageSize, resetKey, items.length]);

  const visible = useMemo(() => items.slice(0, count), [items, count]);
  const remaining = Math.max(0, items.length - visible.length);

  const loadMore = useCallback(
    () => setCount((c) => Math.min(c + pageSize, items.length)),
    [pageSize, items.length],
  );

  /** Grow the list so the item at `index` is rendered (e.g. deep links). */
  const reveal = useCallback(
    (index: number) => setCount((c) => Math.max(c, index + 1)),
    [],
  );

  return { visible, remaining, loadMore, reveal };
}
