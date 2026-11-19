import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useAuth, WELCOMED_KEY } from "@/lib/auth";
import { ChevronRight, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Eyebrow, TabShell } from "@/components/neoviv/chrome";
import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";
import { PeptideCard } from "@/components/neoviv/PeptideCard";
import { PeptideRow } from "@/components/neoviv/PeptideRow";
import { CATEGORIES, GLOSSARY, PEPTIDES, categorySlug, getFeatured } from "@/lib/data";
import { categoryImage, useRecent } from "@/lib/visuals";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "neoviv: a field guide for peptides" },
      {
        name: "description",
        content:
          "Plain-language peptide profiles, categories, and a glossary. Educational reference only, not medical advice.",
      },
      { property: "og:title", content: "neoviv: a field guide for peptides" },
      {
        property: "og:description",
        content:
          "Plain-language peptide profiles, categories, and a glossary. Educational reference only, not medical advice.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Home,
});

function Home() {
  const navigate = useNavigate();
  const { user, loading } = useAuth();
  // First launch: show the welcome screen (sign up, log in or browse as guest).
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
      <div className="space-y-8">
        <header className="space-y-4">
          <div className="space-y-1">
            <p className="text-sm text-ink-faint" suppressHydrationWarning>
              {greeting}
              {name ? `, ${name}` : ""}
            </p>
            <h1 className="font-display text-[28px] font-semibold leading-tight text-ink">
              What are you curious about?
            </h1>
          </div>
          <label className="flex items-center gap-3 rounded-2xl bg-paper-raised px-4 py-3.5 ring-1 ring-line/60 transition-shadow focus-within:ring-teal-400">
            <Search className="size-4 flex-none text-ink-faint" />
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
        </header>

        {results ? (
          <SearchResults results={results} />
        ) : (
          <>
            <section aria-labelledby="featured-heading" className="space-y-3">
              <SectionTitle id="featured-heading" title="Featured" to="/peptides" />
              <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2">
                {getFeatured().map((p) => (
                  <PeptideCard key={p.code} peptide={p} size="lg" className="w-[78%] flex-none snap-start" />
                ))}
              </div>
            </section>

            <section aria-labelledby="cat-heading" className="space-y-3">
              <SectionTitle id="cat-heading" title="Categories" />
              <div className="grid grid-cols-2 gap-3">
                {CATEGORIES.map((c) => (
                  <Link
                    key={c}
                    to="/library/$category"
                    params={{ category: categorySlug(c) }}
                    className="pressable relative block h-28 overflow-hidden rounded-[20px] ring-1 ring-line/60"
                  >
                    <img
                      src={categoryImage(c)}
                      alt=""
                      loading="lazy"
                      width={960}
                      height={600}
                      className="absolute inset-0 size-full object-cover"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-paper/90 via-paper/30 to-transparent" />
                    <span className="absolute inset-x-3 bottom-2.5 text-sm font-semibold leading-tight text-ink">
                      {c}
                    </span>
                  </Link>
                ))}
              </div>
            </section>

            {recent.length > 0 && (
              <section aria-labelledby="recent-heading" className="space-y-3">
                <SectionTitle id="recent-heading" title="Recently viewed" />
                <div className="space-y-2.5">
                  {recent.slice(0, 5).map((p, i) => (
                    <PeptideRow key={p.code} peptide={p} index={i} />
                  ))}
                </div>
              </section>
            )}

            <nav aria-label="More" className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-soft">
              <Link to="/infusions" className="hover:text-teal-400">Infusions</Link>
              <Link to="/whats-inside" className="hover:text-teal-400">What&apos;s inside</Link>
              <Link to="/glossary" search={{ term: undefined }} className="hover:text-teal-400">Glossary</Link>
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
      <h2 id={id} className="font-display text-lg font-semibold text-ink">{title}</h2>
      {to && (
        <Link to={to} className="flex items-center text-sm text-teal-400">
          See all <ChevronRight className="size-4" />
        </Link>
      )}
    </div>
  );
}

function SearchResults({
  results,
}: {
  results: {
    peptides: typeof PEPTIDES;
    categories: readonly string[];
    terms: typeof GLOSSARY;
  };
}) {
  const empty =
    results.peptides.length === 0 && results.categories.length === 0 && results.terms.length === 0;

  if (empty) {
    return (
      <p className="py-8 text-center text-sm text-ink-faint">
        No matches, try a peptide name, category, or glossary term.
      </p>
    );
  }

  return (
    <div className="space-y-5">
      {results.peptides.length > 0 && (
        <section className="space-y-3">
          <Eyebrow>Peptides</Eyebrow>
          <div className="space-y-2.5">
            {results.peptides.map((p, i) => (
              <PeptideRow key={p.code} peptide={p} index={i} />
            ))}
          </div>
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
                className="rounded-full border border-teal-300/60 bg-teal-tint px-3.5 py-2 font-mono text-xs font-medium text-teal-700"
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
          <div className="divide-y divide-line rounded-2xl border border-line bg-paper-raised px-3.5 shadow-sm">
            {results.terms.map((t) => (
              <Link key={t.term} to="/glossary" search={{ term: t.term }} className="block py-3">
                <span className="font-mono text-xs font-semibold text-teal-700">{t.term}</span>
                <span className="mt-0.5 block text-xs leading-snug text-ink-soft">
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
