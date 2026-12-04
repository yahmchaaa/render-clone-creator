import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { useEffect, type ReactNode } from "react";
import { DetailShell } from "@/components/neoviv/chrome";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { peptideImage, recordView } from "@/lib/visuals";
import { SafetyCallout } from "@/components/neoviv/SafetyCallout";
import { StatusPill } from "@/components/neoviv/StatusPill";
import { SAFETY_BANNER_TEXT, getPeptide } from "@/lib/data";
import { profileFacts } from "@/lib/profile-facts";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/education";
import { useSaved } from "@/lib/saved";
import { BookingCard } from "@/components/neoviv/BookingCard";
import { ShareButton } from "@/components/neoviv/ShareButton";
import { summary } from "@/components/neoviv/PeptideCard";

export const Route = createFileRoute("/peptide/$code")({
  head: ({ params }) => {
    const p = getPeptide(params.code);
    if (!p) {
      return {
        meta: [
          { title: "Profile not found: neoviv" },
          {
            name: "description",
            content: "This peptide profile doesn't exist in the neoviv guide.",
          },
          { name: "robots", content: "noindex" },
          { property: "og:title", content: "Profile not found: neoviv" },
          { property: "og:description", content: "This peptide profile doesn't exist in the neoviv guide." },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ],
      };
    }
    return {
      meta: [
        { title: `${p.name}: neoviv` },
        {
          name: "description",
          content: `${p.whatItIs} Educational reference only, not medical advice.`,
        },
        { property: "og:title", content: `${p.name}: neoviv` },
        { property: "og:description", content: p.whatItIs },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },

  component: PeptideDetail,
});

function PeptideDetail() {
  const { code } = useParams({ from: "/peptide/$code" });
  const peptide = getPeptide(code);
  const { saved, toggle } = useSaved();
  const isSaved = peptide ? saved.includes(peptide.code) : false;
  useEffect(() => {
    if (peptide) recordView(peptide.code);
  }, [peptide]);

  if (!peptide) {
    return (
      <DetailShell label="Profile">
        <div className="py-16 text-center">
          <h1 className="font-display text-xl font-semibold text-ink">Profile not found</h1>
          <p className="mt-2 text-sm text-ink-soft">That peptide profile doesn't exist.</p>
          <Link to="/library" className="mt-3 inline-block text-sm font-semibold text-teal-400 underline underline-offset-4">
            Browse the Library
          </Link>
        </div>
      </DetailShell>
    );
  }

  const facts = profileFacts(peptide);
  const sections: { id: string; title: string; body: ReactNode }[] = [
    { id: "what", title: "What it is", body: <p>{peptide.whatItIs}</p> },
    { id: "how", title: "How it works", body: <p>{facts.mechanism}</p> },
    {
      id: "benefits",
      title: "Potential benefits",
      body: (
        <div className="space-y-3">
          <ul className="space-y-2">
            {peptide.commonlyResearchedFor.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span className="mt-2 size-1.5 flex-none rounded-full bg-teal-400" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          <p>{peptide.researchSummary}</p>
        </div>
      ),
    },
    {
      id: "side",
      title: "Side effects",
      body: (
        <ul className="list-disc space-y-2 pl-4">
          {facts.sideEffects.map((e) => <li key={e}>{e}</li>)}
        </ul>
      ),
    },
    { id: "consider", title: "Considerations", body: <SafetyCallout notes={peptide.safetyNotes} /> },
    {
      id: "reg",
      title: "Regulatory status",
      body: (
        <div className="space-y-2">
          <p>{facts.regulatory}</p>
          <p className="text-ink-faint">Half-life: {facts.halfLife}</p>
        </div>
      ),
    },
    {
      id: "source",
      title: "Source",
      body: facts.source ? (
        <a href={facts.source} target="_blank" rel="noopener noreferrer" className="text-teal-400 underline underline-offset-4">
          FDA prescribing information
        </a>
      ) : (
        <p>Summarized from published research reviewed for this guide. A primary label source is not available for this profile.</p>
      ),
    },
  ];

  return (
    <DetailShell
      label={peptide.category}
      action={
        <span className="flex items-center gap-0.5">
          <ShareButton
            title={`${peptide.name}: neoviv`}
            text={summary(peptide.whatItIs)}
            url={() => `${window.location.origin}/peptide/${encodeURIComponent(peptide.code)}`}
          />
          <button
            type="button"
            onClick={() => toggle(peptide.code)}
            aria-label={isSaved ? "Remove from saved" : "Save this profile"}
            aria-pressed={isSaved}
            className="flex size-9 items-center justify-center rounded-full text-teal-400 transition-colors hover:bg-teal-tint active:scale-90"
          >
            <span key={String(isSaved)} className="animate-pop flex">
              {isSaved ? <BookmarkCheck className="size-5" /> : <Bookmark className="size-5" />}
            </span>
          </button>
        </span>
      }
    >
      <div className="space-y-6">
        <img
          src={peptideImage(peptide)}
          alt={`${peptide.name} vial`}
          loading="lazy"
          decoding="async"
          width={960}
          height={600}
          className="animate-rise h-56 w-full rounded-[26px] border border-line/60 object-cover shadow-glass md:h-80"
        />
        <header className="space-y-2">
          <h1 className="font-display text-[42px] font-medium leading-none tracking-[-0.025em] text-ink md:text-5xl">{peptide.name}</h1>
          {peptide.fullName !== peptide.name && <p className="text-sm text-ink-faint">{peptide.fullName}</p>}
          <div className="flex flex-wrap items-center gap-2">
            <StatusPill status={peptide.legalStatus} className="px-2.5 py-1 text-[11px]" />
            <span className="text-[11px] text-ink-faint">Educational only, not medical advice</span>
          </div>
        </header>

        <Accordion type="multiple" defaultValue={["what"]} className="glass-card overflow-hidden rounded-[22px] px-5">
          {sections.map((s) => (
            <AccordionItem key={s.id} value={s.id} className="border-line/60 last:border-b-0">
              <AccordionTrigger className="py-4 text-[15px] font-semibold text-ink hover:no-underline">
                {s.title}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-ink-soft">{s.body}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {peptide.relatedTerms.length > 0 && (
          <section className="space-y-2.5">
            <h2 className="text-sm font-semibold text-ink">Related terms</h2>
            <div className="flex flex-wrap gap-2">
              {peptide.relatedTerms.map((t) => (
                <Link key={t} to="/glossary" search={{ term: t }} className="pressable rounded-full border border-line bg-paper-raised/70 px-3.5 py-2 text-xs text-ink-soft hover:border-teal-400/40 hover:text-teal-300">
                  {t}
                </Link>
              ))}
            </div>
          </section>
        )}

        <BookingCard />

        <div className="glass-subtle space-y-2 rounded-[20px] p-4 text-xs leading-relaxed text-ink-soft">
          <p>{SAFETY_BANNER_TEXT}</p>
          <p>{EDUCATIONAL_DISCLAIMER}</p>
        </div>
      </div>
    </DetailShell>
  );
}
