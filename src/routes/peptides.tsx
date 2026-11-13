import { createFileRoute, Link } from "@tanstack/react-router";
import { Bookmark, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { TabShell } from "@/components/neoviv/chrome";
import { CATEGORIES, PEPTIDES } from "@/lib/data";

import { useSaved } from "@/lib/saved";
import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";
import { PeptideCard as Card } from "@/components/neoviv/PeptideCard";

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
    <TabShell eyebrow="Library">
      <div className="space-y-5">
        <header className="space-y-1">
          <h1 className="font-display text-[28px] font-semibold text-ink">Library</h1>
          <p className="text-sm text-ink-faint">{CARDS.length} plain-English peptide profiles</p>
        </header>

        <label className="flex items-center gap-3 rounded-2xl bg-paper-raised px-4 py-3.5 ring-1 ring-line/60 focus-within:ring-teal-400">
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

        <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5" role="list" aria-label="Filter by category">
          <button
            type="button"
            aria-pressed={favoritesOnly}
            onClick={() => setFavoritesOnly((v) => !v)}
            className={chip(favoritesOnly)}
          >
            <Bookmark className="mr-1 inline size-3.5" />
            Favorites {saved.length}
          </button>
          {["All", ...CATEGORIES].map((c) => (
            <button key={c} type="button" onClick={() => setCategory(c)} aria-pressed={category === c} className={chip(category === c)}>
              {c}
            </button>
          ))}
        </div>

        {shown.length === 0 ? (
          <p className="py-8 text-center text-sm text-ink-faint">
            No peptides match that. Try a shorter word, or pick All.
          </p>
        ) : (
          <section aria-label="Peptide cards" className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {shown.map((c) => (
              <PeptideCardView key={c.code} card={c} />
            ))}
          </section>
        )}

        <DisclaimerLine />
      </div>
    </TabShell>
  );
}

function chip(active: boolean) {
  return active
    ? "pressable flex-none rounded-full bg-teal-500 px-3.5 py-2 text-xs font-medium text-onfill"
    : "pressable flex-none rounded-full bg-paper-raised px-3.5 py-2 text-xs font-medium text-ink-soft ring-1 ring-line/60";
}

function PeptideCardView({ card }: { card: PeptideCard }) {
  const { saved, toggle } = useSaved();
  const peptide = PEPTIDES.find((p) => p.code === card.code);
  if (!peptide) return null;
  const on = saved.includes(card.code);
  return (
    <div className="relative">
      <Card peptide={peptide} line={card.whatItIs} />
      <button
        type="button"
        aria-label={`${on ? "Unsave" : "Save"} ${card.name}`}
        aria-pressed={on}
        onClick={() => toggle(card.code)}
        className="absolute right-3 top-3 flex size-9 items-center justify-center rounded-full bg-paper/70 backdrop-blur transition-transform active:scale-90"
      >
        <Bookmark className={on ? "size-4 fill-teal-400 text-teal-400" : "size-4 text-ink"} />
      </button>
    </div>
  );
}
