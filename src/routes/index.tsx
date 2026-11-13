import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useAuth, WELCOMED_KEY } from "@/lib/auth";
import { ChevronRight, FlaskConical, Search, BookOpen } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Eyebrow, TabShell } from "@/components/neoviv/chrome";
import { DailyDrop } from "@/components/neoviv/DailyDrop";
import { InfusionPromo } from "@/components/neoviv/InfusionPromo";
import { PeptideRow } from "@/components/neoviv/PeptideRow";
import { SafetyBanner } from "@/components/neoviv/SafetyBanner";
import { StatusPill } from "@/components/neoviv/StatusPill";
import { CATEGORIES, GLOSSARY, PEPTIDES, categorySlug, getFeatured } from "@/lib/data";
import insideHero from "@/assets/whats-inside-hero.jpg.asset.json";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/education";
import { vialPhoto } from "@/lib/vial-photos";

const HOME_VIALS = [
  "vita-complex",
  "glutathione",
  "mineral-blend",
  "methylcobalamin",
  "alpha-lipoic-acid",
  "myers-premix",
] as const;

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
      <div className="space-y-5">
        <header className="space-y-2 py-3"><p className="text-xs font-semibold text-teal-400">Your peptide field guide</p><h1 className="font-display text-3xl font-bold text-ink">A little more clarity.</h1><p className="text-sm text-ink-soft">Peptides, research and infusions. In plain English.</p></header>
        <SafetyBanner />

        <label className="flex items-center gap-2.5 rounded-xl border border-line bg-paper-raised px-3.5 py-3 shadow-sm focus-within:border-teal-400">
          <Search className="size-4 flex-none text-ink-faint" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search peptides, terms, categories…"
            aria-label="Search peptides, terms, categories"
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
          />
        </label>

        {results ? (
          <SearchResults results={results} />
        ) : (
          <>
            <div
              className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4"
              role="list"
              aria-label="Categories"
            >
              {CATEGORIES.map((c) => (
                <Link
                  key={c}
                  to="/library/$category"
                  params={{ category: categorySlug(c) }}
                  role="listitem"
                  className="pressable flex-none rounded-full border border-teal-300/60 bg-teal-tint px-3.5 py-2 font-mono text-xs font-medium text-teal-700 hover:border-teal-400"
                >
                  {c}
                </Link>
              ))}
            </div>

            <Link
              to="/peptides"
              className="pressable flex items-center gap-3 rounded-2xl border border-line bg-paper-raised p-3.5 shadow-sm transition-colors hover:border-teal-400"
            >
              <FlaskConical className="size-5 flex-none text-teal-700" />
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-ink">Every peptide, one screen</span>
                <span className="block truncate text-xs text-ink-faint">
                  What it is &amp; how it may help, all {PEPTIDES.length} of them
                </span>
              </span>
              <ChevronRight className="size-4 flex-none text-teal-700" />
            </Link>

            <Link
              to="/whats-inside"
              className="pressable block overflow-hidden rounded-2xl border border-line bg-paper-raised shadow-sm transition-colors hover:border-teal-400"
            >
              <img
                src={insideHero.url}
                alt="Compounded vials and an IV bag on a clinic tray"
                loading="lazy"
                className="h-36 w-full object-cover"
              />
              <div className="space-y-2.5 p-3.5">
                <span className="flex items-center gap-3">
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold text-ink">
                      What&apos;s actually in the bag
                    </span>
                    <span className="block text-xs text-ink-faint">
                      Real pharmacy kits, vials &amp; concentrations
                    </span>
                  </span>
                  <ChevronRight className="size-4 flex-none text-teal-700" />
                </span>
                <span className="flex items-center gap-2">
                  {HOME_VIALS.map((slug) => {
                    const src = vialPhoto(slug);
                    if (!src) return null;
                    return (
                      <img
                        key={slug}
                        src={src}
                        alt=""
                        loading="lazy"
                        className="size-11 flex-none rounded-lg bg-paper-sunk object-contain p-0.5"
                      />
                    );
                  })}
                </span>
              </div>
            </Link>

            <section aria-labelledby="featured-heading" className="space-y-3">
              <Eyebrow>
                <span id="featured-heading">Frequently looked up</span>
              </Eyebrow>
              <div className="space-y-2.5">
                {getFeatured().map((p, i) => (
                  <PeptideRow key={p.code} peptide={p} index={i} />
                ))}
              </div>
            </section>

            <div className="grid grid-cols-2 gap-3">
              <Link to="/saved" className="rounded-2xl border border-line bg-paper-raised p-4 text-sm font-semibold text-ink"><BookOpen className="mb-3 size-5 text-teal-400" />Your favorites</Link>
              <Link to="/glossary" search={{ term: undefined }} className="rounded-2xl border border-line bg-paper-raised p-4 text-sm font-semibold text-ink"><Search className="mb-3 size-5 text-coral-700" />Glossary</Link>
            </div>
            <DailyDrop />
            <InfusionPromo />
            <p className="text-xs leading-relaxed text-ink-faint">{EDUCATIONAL_DISCLAIMER}</p>
          </>
        )}
      </div>
    </TabShell>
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
