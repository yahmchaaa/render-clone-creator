import { createFileRoute } from "@tanstack/react-router";
import { Bookmark, Search, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import { TabShell } from "@/components/neoviv/chrome";
import { CATEGORIES, PEPTIDES } from "@/lib/data";
import { useSaved } from "@/lib/saved";
import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";
import { MeetDroppy } from "@/components/neoviv/MeetDroppy";
import { PeptideCard as Card } from "@/components/neoviv/PeptideCard";
import { Pagination } from "@/components/neoviv/Pagination";
import { usePageWindow } from "@/hooks/use-page-window";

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

function firstSentence(text: string): string {
  const cut = text.indexOf(". ");
  const base = cut === -1 ? text : text.slice(0, cut + 1);
  return base.replace(/–/g, " to ").replace(/—/g, ",");
}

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
        content: "Every peptide in the neoviv guide on one screen: what it is, how it may help, research, safety and regulatory status. Educational reference only, not medical advice.",
      },
      { property: "og:title", content: "Peptides: neoviv" },
      {
        property: "og:description",
        content: "What each peptide is and how it may help, in plain language. Educational reference only, not medical advice.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Peptides,
});

function Peptides() {
  const [query, setQuery] = useState("");
  const { saved, toggle } = useSaved();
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
  const { visible, page, pages, start, setPage } = usePageWindow(shown, `${q}|${category}|${favoritesOnly}|${saved.join(",")}`);

  return (
    <TabShell eyebrow="Library">
      <div className="space-y-6">
        <header className="flex items-end justify-between gap-5">
          <div className="space-y-1.5">
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-teal-300">Explore the collection</p>
            <h1 className="font-display text-[42px] font-medium leading-none tracking-[-0.025em] text-ink md:text-5xl">Library</h1>
            <p className="text-sm text-ink-soft">{CARDS.length} plain-English peptide profiles</p>
          </div>
          <span className="hidden size-11 items-center justify-center rounded-2xl border border-line bg-paper-raised/60 text-teal-300 sm:flex">
            <SlidersHorizontal className="size-[18px]" strokeWidth={1.6} />
          </span>
        </header>

        <div className="space-y-3 md:sticky md:top-[70px] md:z-30 md:rounded-[24px] md:border md:border-line/50 md:bg-paper/85 md:p-3 md:backdrop-blur-2xl">
          <label className="premium-input flex items-center gap-3 rounded-2xl px-4 py-3.5">
            <Search className="size-[18px] flex-none text-teal-300" strokeWidth={1.7} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or benefit, like gut or sleep"
              aria-label="Search peptides"
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
            />
          </label>

          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 md:mx-0 md:px-0" role="group" aria-label="Filter by category">
            <button
              type="button"
              aria-pressed={favoritesOnly}
              onClick={() => setFavoritesOnly((v) => !v)}
              className={chip(favoritesOnly)}
            >
              <Bookmark className="mr-1.5 inline size-3.5" strokeWidth={1.8} />
              Favorites {saved.length}
            </button>
            {["All", ...CATEGORIES].map((c) => (
              <button key={c} type="button" onClick={() => setCategory(c)} aria-pressed={category === c} className={chip(category === c)}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <p aria-live="polite" className="text-xs text-ink-faint">Showing {shown.length ? `${start + 1}–${start + visible.length} of ${shown.length}` : "0"} {shown.length === 1 ? "profile" : "profiles"}</p>

        {shown.length === 0 ? (
          <p className="glass-subtle rounded-[20px] py-10 text-center text-sm text-ink-soft">
            No peptides match that. Try a shorter word, or pick All.
          </p>
        ) : (
          <section aria-label="Peptide cards" className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {visible.map((c) => (
              <PeptideCardView key={c.code} card={c} saved={saved.includes(c.code)} onToggle={toggle} />
            ))}
          </section>
        )}

        <Pagination page={page} pages={pages} onChange={setPage} />

        <div className="mx-auto max-w-2xl"><MeetDroppy compact /></div>
      </div>
    </TabShell>
  );
}

function chip(active: boolean) {
  return active
    ? "pressable flex-none rounded-full border border-teal-300/25 bg-teal-500 px-4 py-2.5 text-xs font-semibold text-onfill shadow-sm"
    : "pressable flex-none rounded-full border border-line bg-paper-raised/65 px-4 py-2.5 text-xs font-semibold text-ink-soft backdrop-blur-xl hover:border-teal-400/40 hover:text-teal-300";
}

function PeptideCardView({ card, saved: on, onToggle }: { card: PeptideCard; saved: boolean; onToggle: (code: string) => void }) {
  const peptide = PEPTIDES.find((p) => p.code === card.code);
  if (!peptide) return null;
  return (
    <div className="relative">
      <Card peptide={peptide} line={card.whatItIs} />
      <button
        type="button"
        aria-label={`${on ? "Unsave" : "Save"} ${card.name}`}
        aria-pressed={on}
        onClick={() => onToggle(card.code)}
        className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full border border-line/60 bg-paper/75 text-ink shadow-sm backdrop-blur-xl transition-all hover:border-teal-400/50 hover:text-teal-300 active:scale-90"
      >
        <Bookmark className={on ? "size-4 fill-teal-400 text-teal-400" : "size-4"} strokeWidth={1.8} />
      </button>
    </div>
  );
}
