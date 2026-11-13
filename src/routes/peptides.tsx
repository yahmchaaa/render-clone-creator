import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { TabShell } from "@/components/neoviv/chrome";
import { CATEGORIES, PEPTIDES } from "@/lib/data";

import { EDUCATIONAL_DISCLAIMER as DISCLAIMER } from "@/lib/education";
import { useSaved } from "@/lib/saved";
import { Button } from "@/components/ui/button";
import { StatusPill } from "@/components/neoviv/StatusPill";

/** Card copy dictated for specific peptides; everything else is derived
 * from the same profile content the app already shows. */
const CURATED: Record<string, { whatItIs: string; helps: string[] }> = {
  BPC: {
    whatItIs: "Synthetic peptide derived from a protein found in gastric juice.",
    helps: ["Tissue and tendon recovery", "Gut lining support", "Joint comfort after injury"],
  },
  TB: {
    whatItIs: "Synthetic version of a naturally occurring repair peptide.",
    helps: ["Muscle and soft-tissue recovery", "Flexibility", "Healing support"],
  },
  GHK: {
    whatItIs: "Naturally occurring copper-binding peptide.",
    helps: ["Skin firmness and collagen", "Hair and scalp support", "Wound healing"],
  },
  SEMA: {
    whatItIs: "GLP-1 receptor agonist peptide.",
    helps: ["Appetite control", "Medically supervised weight loss", "Blood sugar regulation"],
  },
  TIRZ: {
    whatItIs: "Dual GIP/GLP-1 receptor agonist peptide.",
    helps: ["Medically supervised weight loss", "Appetite and cravings control", "Blood sugar regulation"],
  },
  IPA: {
    whatItIs: "Growth-hormone-releasing peptide, often paired with CJC-1295.",
    helps: ["Lean muscle support", "Fat metabolism", "Deeper sleep and recovery"],
  },
};

interface PeptideCard {
  code: string;
  name: string;
  fullName: string;
  category: string;
  whatItIs: string;
  helps: string[];
}

/** First sentence of a profile's "what it is", cleaned of dash ranges. */
function firstSentence(text: string): string {
  const cut = text.indexOf(". ");
  const base = cut === -1 ? text : text.slice(0, cut + 1);
  return base.replace(/–/g, " to ").replace(/—/g, ",");
}

/** One card per peptide already in the library, nothing added, nothing dropped. */
const CARDS: PeptideCard[] = PEPTIDES.map((p) => {
  const curated = CURATED[p.code];
  return {
    code: p.code,
    name: p.name,
    fullName: p.fullName,
    category: p.category,
    whatItIs: curated?.whatItIs ?? firstSentence(p.whatItIs),
    helps: curated?.helps ?? p.commonlyResearchedFor.slice(0, 3),
  };
});

export const Route = createFileRoute("/peptides")({
  head: () => ({
    meta: [
      { title: "Peptides: what they are and how they may help: neoviv" },
      {
        name: "description",
        content:
          "Every peptide in the neoviv guide on one screen: what it is, how it may help, research, safety and regulatory status. Educational reference only, not medical advice.",
      },
      { property: "og:title", content: "Peptides: neoviv" },
      {
        property: "og:description",
        content:
          "What each peptide is and how it may help, in plain language. Educational reference only, not medical advice.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Peptides,
});

function Peptides() {
  const [query, setQuery] = useState("");
  const { saved } = useSaved();
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [category, setCategory] = useState<string>("All");

  const q = query.trim().toLowerCase();
  const shown = useMemo(
    () =>
      CARDS.filter((c) => {
        if (favoritesOnly && !saved.includes(c.code)) return false;
        if (category !== "All" && c.category !== category) return false;
        if (!q) return true;
        return (
          c.name.toLowerCase().includes(q) ||
          c.fullName.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.helps.some((h) => h.toLowerCase().includes(q))
        );
      }),
    [q, category, favoritesOnly, saved],
  );

  return (
    <TabShell eyebrow="Peptides">
      <div className="space-y-4">
        <header className="space-y-1">
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink">Peptides</h1>
          <p className="text-sm leading-snug text-ink-soft">
            {CARDS.length} profiles. What we know, what is still being studied, and what to consider.
          </p>
        </header>

        <LegalNote />

        <label className="flex items-center gap-2.5 rounded-xl border border-line bg-paper-raised px-3.5 py-3 shadow-sm focus-within:border-teal-400">
          <Search className="size-4 flex-none text-ink-faint" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or benefit, like gut or sleep"
            aria-label="Search peptides"
            className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
          />
        </label>

        <Button variant={favoritesOnly ? "secondary" : "outline"} aria-pressed={favoritesOnly} onClick={() => setFavoritesOnly(v => !v)}><Bookmark /> Favorites {saved.length}</Button>
        <div
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4"
          role="list"
          aria-label="Filter by category"
        >
          {["All", ...CATEGORIES].map((c) => (
            <Button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={
                category === c
                  ? "pressable flex-none rounded-full border border-teal-400 bg-teal-tint px-3.5 py-2 font-mono text-xs font-medium text-teal-700"
                  : "pressable flex-none rounded-full border border-line bg-paper-raised px-3.5 py-2 font-mono text-xs font-medium text-ink-faint hover:border-teal-300"
              }
            >
              {c}
            </Button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="py-8 text-center text-sm text-ink-faint">
            No peptides match that. Try a shorter word, or pick All.
          </p>
        ) : (
          <section aria-label="Peptide cards" className="space-y-2.5">
            {shown.map((c) => (
              <PeptideCardView key={c.code} card={c} />
            ))}
          </section>
        )}

        <LegalNote />
      </div>
    </TabShell>
  );
}

function LegalNote() {
  return (
    <p className="rounded-2xl border border-line bg-paper-raised px-3.5 py-3 text-[11px] leading-snug text-ink-soft">
      {DISCLAIMER}
    </p>
  );
}

function PeptideCardView({ card }: { card: PeptideCard }) {
  const {saved,toggle} = useSaved();
  const peptide = PEPTIDES.find(p => p.code === card.code);
  return (
    <article className="rounded-2xl border border-line bg-paper-raised p-3.5 shadow-sm">
      <div className="flex items-start justify-between gap-2">
        <Link
          to="/peptide/$code"
          params={{ code: card.code }}
          className="min-w-0 rounded-lg transition-colors hover:text-teal-700"
        >
          <span className="block text-sm font-bold text-ink">{card.name}</span>
          <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
            {card.category}
          </span>
        </Link>
        <Button variant="ghost" size="icon" aria-label={`${saved.includes(card.code) ? "Unsave" : "Save"} ${card.name}`} aria-pressed={saved.includes(card.code)} onClick={() => toggle(card.code)}><Bookmark className={saved.includes(card.code) ? "fill-primary text-primary" : "text-ink-faint"} /></Button>
      </div>

      {peptide && <StatusPill status={peptide.legalStatus} className="mt-3" />}
      <p className="mt-2 text-sm leading-snug text-ink-soft">{card.whatItIs}</p>

      <p className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.12em] text-teal-700">
        How it may help
      </p>
      <ul className="mt-1 space-y-1">
        {card.helps.map((h) => (
          <li key={h} className="flex items-start gap-2 text-sm leading-snug text-ink">
            <span className="mt-1.5 size-1 flex-none rounded-full bg-teal-700" aria-hidden="true" />
            {h}
          </li>
        ))}
      </ul>

      <Button asChild variant="outline" className="mt-4 w-full"><Link to="/peptide/$code" params={{code:card.code}}>Read full profile</Link></Button>
    </article>
  );
}


