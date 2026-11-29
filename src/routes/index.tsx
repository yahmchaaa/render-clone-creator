import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useAuth, WELCOMED_KEY } from "@/lib/auth";
import { ArrowRight, ChevronRight, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Eyebrow, TabShell } from "@/components/neoviv/chrome";
import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";
import { PeptideCard } from "@/components/neoviv/PeptideCard";
import { PeptideRow } from "@/components/neoviv/PeptideRow";
import { CATEGORIES, GLOSSARY, PEPTIDES, categorySlug, getFeatured } from "@/lib/data";
import { categoryImage, useRecent } from "@/lib/visuals";
import { Pagination } from "@/components/neoviv/Pagination";
import { usePageWindow } from "@/hooks/use-page-window";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "neoviv: a field guide for peptides" },
      {
        name: "description",
        content: "Plain-language peptide profiles, categories, and a glossary. Educational reference only, not medical advice.",
      },
      { property: "og:title", content: "neoviv: a field guide for peptides" },
      {
        property: "og:description",
        content: "Plain-language peptide profiles, categories, and a glossary. Educational reference only, not medical advice.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

function Home() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  useEffect(() => {
    if (!loading && !user && !window.localStorage.getItem(WELCOMED_KEY)) {
      void navigate({ to: "/welcome", replace: true });
    }
  }, [loading, user, navigate]);
  const [query, setQuery] = useState("");
  const q = query.trim().toLowerCase();
  const searching = q.length > 0;
  const recent = useRecent()
    .map((c) => PEPTIDES.find((p) => p.code === c))
    .filter((p): p is (typeof PEPTIDES)[number] => !!p);
  const name = (user?.user_metadata?.["full_name"] as string | undefined)?.split(" ")[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const results = useMemo(() => {
    if (!searching) return null;
    const peptides = PEPTIDES.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.fullName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q),
    );
    const categories = CATEGORIES.filter((c) => c.toLowerCase().includes(q));
    const terms = GLOSSARY.filter(
      (t) => t.term.toLowerCase().includes(q) || t.definition.toLowerCase().includes(q),
    );
    return { peptides, categories, terms };
  }, [q, searching]);

  return (
    <TabShell>
      <div className="space-y-10">
        <header className="hero-surface relative overflow-hidden rounded-[26px] border border-line/60 p-5 shadow-glass md:p-8">
          <div className="relative space-y-5">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-teal-300" suppressHydrationWarning>
                {greeting}{name ? `, ${name}` : ""}
              </p>
              <h1 className="max-w-xl font-display text-[38px] font-medium leading-[1.02] tracking-[-0.025em] text-ink md:text-5xl">
                What are you curious about?
              </h1>
            </div>
            <label className="premium-input flex max-w-2xl items-center gap-3 rounded-2xl px-4 py-3.5">
              <Search className="size-[18px] flex-none text-teal-300" strokeWidth={1.7} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search peptides, terms, categories"
                aria-label="Search peptides, terms, categories"
                className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
              />
            </label>
            <DisclaimerLine />
          </div>
        </header>

        {results ? (
          <SearchResults results={results} query={q} />
        ) : (
          <>
            <section aria-labelledby="featured-heading" className="space-y-4">
              <SectionTitle id="featured-heading" title="Featured" to="/peptides" />
              <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 md:-mx-8 md:px-8 lg:-mx-10 lg:px-10">
                {getFeatured().map((p) => (
                  <PeptideCard key={p.code} peptide={p} size="lg" className="w-[82%] flex-none snap-start min-[480px]:w-[68%] md:w-[46%] lg:w-[31.5%]" />
                ))}
              </div>
            </section>

            <section aria-labelledby="cat-heading" className="space-y-4">
              <SectionTitle id="cat-heading" title="Categories" />
              <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c}
                    to="/library/$category"
                    params={{ category: categorySlug(c) }}
                    className="pressable group relative block h-32 overflow-hidden rounded-[22px] border border-line/70 shadow-glass md:h-36"
                  >
                    <img
                      src={categoryImage(c)}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={960}
                      height={600}
                      className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-paper via-paper/45 to-transparent" />
                    <span className="absolute inset-x-4 bottom-3.5 flex items-end justify-between gap-2 text-left font-display text-xl font-semibold leading-[1.05] text-ink">
                      {c}
                      <ArrowRight className="mb-0.5 size-4 flex-none text-teal-300 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {recent.length > 0 && (
              <section aria-labelledby="recent-heading" className="space-y-4">
                <SectionTitle id="recent-heading" title="Recently viewed" />
                <div className="grid gap-3 md:grid-cols-2">
                  {recent.slice(0, 5).map((p, i) => (
                    <PeptideRow key={p.code} peptide={p} index={i} />
                  ))}
                </div>
              </section>
            )}

            <nav aria-label="More" className="glass-subtle flex flex-wrap justify-center gap-x-7 gap-y-3 rounded-[20px] px-5 py-4 text-sm text-ink-soft">
              <Link to="/infusions" className="transition-colors hover:text-teal-300">Infusions</Link>
              <Link to="/whats-inside" className="transition-colors hover:text-teal-300">What&apos;s inside</Link>
              <Link to="/glossary" search={{ term: undefined }} className="transition-colors hover:text-teal-300">Glossary</Link>
            </nav>
          </>
        )}
      </div>
    </TabShell>
  );
}

function SectionTitle({ id, title, to }: { id: string; title: string; to?: "/peptides" }) {
  return (
    <div className="flex items-center justify-between">
      <h2 id={id} className="font-display text-[28px] font-semibold leading-none text-ink">{title}</h2>
      {to && (
        <Link to={to} className="group flex items-center text-xs font-semibold text-teal-300">
          See all <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}

function SearchResults({
  results,
  query,
}: {
  query: string;
  results: {
    peptides: typeof PEPTIDES;
    categories: readonly string[];
    terms: typeof GLOSSARY;
  };
}) {
  const { visible, page, pages, setPage } = usePageWindow(results.peptides, query);
  const empty = results.peptides.length === 0 && results.categories.length === 0 && results.terms.length === 0;

  if (empty) {
    return (
      <p className="glass-subtle rounded-[20px] py-10 text-center text-sm text-ink-soft">
        No matches, try a peptide name, category, or glossary term.
      </p>
    );
  }

  return (
    <div className="space-y-7">
      {results.peptides.length > 0 && (
        <section className="space-y-3">
          <Eyebrow>Peptides</Eyebrow>
          <div className="grid gap-3 md:grid-cols-2">
            {visible.map((p, i) => (
              <PeptideRow key={p.code} peptide={p} index={i} />
            ))}
          </div>
          <Pagination page={page} pages={pages} onChange={setPage} />
        </section>
      )}

      {results.categories.length > 0 && (
        <section className="space-y-3">
          <Eyebrow>Categories</Eyebrow>
          <div className="flex flex-wrap gap-2">
            {results.categories.map((c) => (
              <Link
                key={c}
                to="/library/$category"
                params={{ category: categorySlug(c) }}
                className="pressable rounded-full border border-teal-400/25 bg-teal-tint px-4 py-2 text-xs font-semibold text-teal-300 hover:border-teal-400/60"
              >
                {c}
              </Link>
            ))}
          </div>
        </section>
      )}

      {results.terms.length > 0 && (
        <section className="space-y-3">
          <Eyebrow>Glossary</Eyebrow>
          <div className="glass-card divide-y divide-line/70 rounded-[22px] px-4">
            {results.terms.map((t) => (
              <Link key={t.term} to="/glossary" search={{ term: t.term }} className="group block py-4">
                <span className="font-display text-xl font-semibold text-teal-300">{t.term}</span>
                <span className="mt-1 block text-xs leading-relaxed text-ink-soft group-hover:text-ink">
                  {t.definition}
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
