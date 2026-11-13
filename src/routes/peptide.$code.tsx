import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { DetailShell, Eyebrow } from "@/components/neoviv/chrome";
import { DropIcon } from "@/components/neoviv/DropIcon";
import { SafetyBanner } from "@/components/neoviv/SafetyBanner";
import { SafetyCallout } from "@/components/neoviv/SafetyCallout";
import { StatusPill } from "@/components/neoviv/StatusPill";
import { getPeptide } from "@/lib/data";
import { profileFacts } from "@/lib/profile-facts";
import { EDUCATIONAL_DISCLAIMER } from "@/lib/education";
import { Button } from "@/components/ui/button";
import { useSaved } from "@/lib/saved";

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
        ],
      };
    }
    return {
      meta: [
        { title: `${p.name} : neoviv` },
        {
          name: "description",
          content: `${p.whatItIs} Educational reference only, not medical advice.`,
        },
        { property: "og:title", content: `${p.name} : neoviv` },
        { property: "og:description", content: p.whatItIs },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary" },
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

  if (!peptide) {
    return (
      <DetailShell label="Profile">
        <div className="py-16 text-center">
          <h1 className="font-display text-xl font-bold tracking-tight text-ink">
            Profile not found
          </h1>
          <p className="mt-2 text-sm text-ink-soft">That peptide profile doesn't exist.</p>

          <Link
            to="/library"
            className="mt-3 inline-block text-sm font-semibold text-teal-700 underline underline-offset-4"
          >
            Browse the Library
          </Link>
        </div>
      </DetailShell>
    );
  }

  const facts = profileFacts(peptide);
  return (
    <DetailShell
      label={peptide.category}
      action={
        <Button
          type="button"
          onClick={() => toggle(peptide.code)}
          aria-label={isSaved ? "Remove from saved" : "Save this profile"}
          aria-pressed={isSaved}
          className="flex size-9 items-center justify-center rounded-lg text-teal-700 transition-colors hover:bg-teal-tint active:scale-90"
        >
          <span key={String(isSaved)} className="animate-pop flex">
            {isSaved ? <BookmarkCheck className="size-5" /> : <Bookmark className="size-5" />}
          </span>
        </Button>
      }
    >
      <div className="space-y-6">
        <SafetyBanner />

        <header className="space-y-2">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-teal-700">
            {peptide.category}
          </p>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
            {peptide.name}
          </h1>
          {peptide.fullName !== peptide.name && (
            <p className="text-sm text-ink-faint">{peptide.fullName}</p>
          )}
          <div className="pt-1">
            <StatusPill status={peptide.legalStatus} className="px-2.5 py-1 text-[11px]" />
          </div>
        </header>

        <section aria-labelledby="what-it-is" className="space-y-2">
          <Eyebrow>
            <span id="what-it-is">What it is</span>
          </Eyebrow>
          <p className="text-sm leading-relaxed text-ink-soft">{peptide.whatItIs}</p>
        </section>

        <section className="space-y-2" aria-labelledby="mechanism"><Eyebrow><span id="mechanism">How it works</span></Eyebrow><p className="text-sm leading-relaxed text-ink-soft">{facts.mechanism}</p></section>
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2"><div className="space-y-2"><Eyebrow>Half-life</Eyebrow><p className="text-sm leading-relaxed text-ink-soft">{facts.halfLife}</p></div><div className="space-y-2"><Eyebrow>Regulatory status</Eyebrow><p className="text-sm leading-relaxed text-ink-soft">{facts.regulatory}</p></div></section>
        <section aria-labelledby="researched-for" className="space-y-2">
          <Eyebrow>
            <span id="researched-for">Potential benefits / researched uses</span>
          </Eyebrow>
          <ul className="space-y-2">
            {peptide.commonlyResearchedFor.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <DropIcon className="mt-1 h-3 w-2.5 flex-none" />
                <span className="text-sm leading-snug text-ink-soft">{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="research-says" className="space-y-2">
          <Eyebrow>
            <span id="research-says">Research status and evidence</span>
          </Eyebrow>
          <p className="text-sm leading-relaxed text-ink-soft">{peptide.researchSummary}</p>
        </section>

        <section className="space-y-2"><Eyebrow>Reported side effects</Eyebrow><ul className="list-disc space-y-2 pl-4 text-sm leading-relaxed text-ink-soft">{facts.sideEffects.map(effect => <li key={effect}>{effect}</li>)}</ul></section>
        <section className="space-y-2"><Eyebrow>Considerations</Eyebrow><SafetyCallout notes={peptide.safetyNotes} /></section>
        {facts.source && <a href={facts.source} target="_blank" rel="noopener noreferrer" className="text-sm text-teal-400 underline">FDA prescribing information</a>}
        <p className="text-xs leading-relaxed text-ink-faint">{EDUCATIONAL_DISCLAIMER}</p>

        {peptide.relatedTerms.length > 0 && (
          <section aria-labelledby="related-terms" className="space-y-2.5">
            <Eyebrow>
              <span id="related-terms">Related glossary terms</span>
            </Eyebrow>
            <div className="flex flex-wrap gap-2">
              {peptide.relatedTerms.map((t) => (
                <Link
                  key={t}
                  to="/glossary"
                  search={{ term: t }}
                  className="rounded-lg border border-line bg-muted px-2.5 py-1.5 font-mono text-xs font-medium text-ink-soft transition-colors hover:border-teal-300 hover:text-teal-700"
                >
                  {t}
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </DetailShell>
  );
}
