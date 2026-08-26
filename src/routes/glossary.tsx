import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Eyebrow, LoadMore, TabShell } from "@/components/neoviv/chrome";
import { usePaged } from "@/hooks/use-paged";
import { GLOSSARY, termSlug } from "@/lib/data";
import { cn } from "@/lib/utils";

interface GlossarySearch {
  term?: string | undefined;
}

export const Route = createFileRoute("/glossary")({
  validateSearch: (search: Record<string, unknown>): GlossarySearch =>
    typeof search["term"] === "string" ? { term: search["term"] } : {},
  head: () => ({
    meta: [
      { title: "Glossary : neoviv" },
      {
        name: "description",
        content: "A–Z reference of peptide and research terms in plain language.",
      },
      { property: "og:title", content: "Glossary : neoviv" },
      {
        property: "og:description",
        content: "A–Z reference of peptide and research terms in plain language.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Glossary,
});

function Glossary() {
  const { term } = Route.useSearch();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const sorted = useMemo(
    () => [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term)),
    [],
  );

  const filtered = useMemo(
    () =>
      q
        ? sorted.filter(
            (t) =>
              t.term.toLowerCase().includes(q) ||
              t.definition.toLowerCase().includes(q),
          )
        : sorted,
    [q, sorted],
  );

  const { visible, remaining, loadMore, reveal } = usePaged(filtered, 12, q);

  const highlightSlug = term ? termSlug(term) : null;
  const highlightIndex = highlightSlug
    ? filtered.findIndex((t) => termSlug(t.term) === highlightSlug)
    : -1;

  // Deep-link from a peptide detail page: page far enough to render the term…
  useEffect(() => {
    if (highlightIndex >= 0) reveal(highlightIndex);
  }, [highlightIndex, reveal]);

  // …then scroll to it once it's mounted.
  useEffect(() => {
    if (!highlightSlug) return;
    const el = document.getElementById(`term-${highlightSlug}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [highlightSlug, visible]);

  return (
    <TabShell eyebrow="Glossary">
      <div className="space-y-5">
        <div className="space-y-1">
          <Eyebrow>A–Z</Eyebrow>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink">
            Glossary
          </h1>
        </div>

        <label className="flex items-center gap-2.5 rounded-xl border border-line bg-paper-raised px-3.5 py-3 shadow-sm focus-within:border-teal-400">
          <Search className="size-4 flex-none text-ink-faint" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search terms…"
            aria-label="Search glossary terms"
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
          />
        </label>

        {filtered.length === 0 ? (
          <p className="py-8 text-center text-sm text-ink-faint">
            No terms match that search.
          </p>
        ) : (
          <>
            <div className="divide-y divide-line rounded-2xl border border-line bg-paper-raised px-4 shadow-sm">
              {visible.map((t) => (
                <div
                  key={t.term}
                  id={`term-${termSlug(t.term)}`}
                  className={cn(
                    "scroll-mt-24 rounded-lg py-3.5 transition-colors",
                    highlightSlug === termSlug(t.term) && "bg-teal-tint/70 px-2",
                  )}
                >
                  <h2 className="font-mono text-sm font-semibold text-teal-700">
                    {t.term}
                  </h2>
                  <p className="mt-1 text-sm leading-snug text-ink-soft">
                    {t.definition}
                  </p>
                </div>
              ))}
            </div>
            <LoadMore
              remaining={remaining}
              onLoadMore={loadMore}
              label="terms"
            />
          </>
        )}
      </div>
    </TabShell>
  );
}
