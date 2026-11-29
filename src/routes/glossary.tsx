import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { LoadMore, TabShell } from "@/components/neoviv/chrome";
import { usePaged } from "@/hooks/use-paged";
import { GLOSSARY, termSlug } from "@/lib/data";
import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";
import { cn } from "@/lib/utils";

interface GlossarySearch {
  term?: string | undefined;
}

export const Route = createFileRoute("/glossary")({
  validateSearch: (search: Record<string, unknown>): GlossarySearch =>
    typeof search["term"] === "string" ? { term: search["term"] } : {},
  head: () => ({
    meta: [
      { title: "Glossary: neoviv" },
      {
        name: "description",
        content: "A–Z reference of peptide and research terms in plain language.",
      },
      { property: "og:title", content: "Glossary: neoviv" },
      {
        property: "og:description",
        content: "A–Z reference of peptide and research terms in plain language.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Glossary,
});

function Glossary() {
  const { term } = Route.useSearch();
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();

  const sorted = useMemo(() => [...GLOSSARY].sort((a, b) => a.term.localeCompare(b.term)), []);

  const filtered = useMemo(
    () =>
      q
        ? sorted.filter(
            (t) => t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q),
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
      <div className="mx-auto w-full max-w-3xl space-y-6">
        <div className="space-y-1.5">
          <h1 className="font-display text-[42px] font-medium leading-none tracking-[-0.025em] text-ink md:text-5xl">Glossary</h1>
          <p className="text-sm text-ink-soft">Key terms, A to Z</p>
        </div>

        <label className="premium-input flex items-center gap-3 rounded-2xl px-4 py-3.5">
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
          <p className="py-8 text-center text-sm text-ink-faint">No terms match that search.</p>
        ) : (
          <>
            <div className="glass-card divide-y divide-line/70 rounded-[22px] px-5">
              {visible.map((t) => (
                <div
                  key={t.term}
                  id={`term-${termSlug(t.term)}`}
                  className={cn(
                    "scroll-mt-24 rounded-xl py-4 transition-colors",
                    highlightSlug === termSlug(t.term) && "bg-teal-tint/70 px-2",
                  )}
                >
                  <h2 className="text-[15px] font-semibold text-ink">{t.term}</h2>
                  <p className="mt-1 text-sm leading-snug text-ink-soft">{t.definition}</p>
                </div>
              ))}
            </div>
            <LoadMore remaining={remaining} onLoadMore={loadMore} label="terms" />
          </>
        )}
        <DisclaimerLine />
      </div>
    </TabShell>
  );
}
