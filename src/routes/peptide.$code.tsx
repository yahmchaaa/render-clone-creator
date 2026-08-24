import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { Bookmark, BookmarkCheck } from "lucide-react";
import { DetailShell, Eyebrow } from "@/components/neoviv/chrome";
import { DropIcon } from "@/components/neoviv/DropIcon";
import { MemberGate } from "@/components/neoviv/MemberGate";
import { SafetyBanner } from "@/components/neoviv/SafetyBanner";
import { SafetyCallout } from "@/components/neoviv/SafetyCallout";
import { StatusPill } from "@/components/neoviv/StatusPill";
import { getPeptide } from "@/lib/data";
import { useMembership } from "@/lib/membership";
import { useSaved } from "@/lib/saved";

export const Route = createFileRoute("/peptide/$code")({
  head: ({ params }) => {
    const p = getPeptide(params.code);
    return {
      meta: [
        { title: p ? `${p.name} — neoviv` : "Peptide — neoviv" },
        {
          name: "description",
          content: p
            ? `${p.whatItIs} Educational reference only — not medical advice.`
            : "Peptide profile — educational reference only.",
        },
        { property: "og:title", content: p ? `${p.name} — neoviv` : "neoviv" },
        {
          property: "og:description",
          content: p?.whatItIs ?? "Peptide profile — educational reference only.",
        },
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
  const membership = useMembership();
  const isSaved = peptide ? saved.includes(peptide.code) : false;

  if (!peptide) {
    return (
      <DetailShell label="Profile">
        <div className="py-16 text-center">
          <p className="text-sm text-ink-soft">That peptide profile doesn't exist.</p>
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

  return (
    <DetailShell
      label={peptide.category}
      action={
        <button
          type="button"
          onClick={() => toggle(peptide.code)}
          aria-label={isSaved ? "Remove from saved" : "Save this profile"}
          aria-pressed={isSaved}
          className="flex size-9 items-center justify-center rounded-lg text-teal-700 transition-colors hover:bg-teal-tint active:scale-90"
        >
          <span key={String(isSaved)} className="animate-pop flex">
            {isSaved ? (
              <BookmarkCheck className="size-5" />
            ) : (
              <Bookmark className="size-5" />
            )}
          </span>
        </button>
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

        {membership.isMember ? (
          <>
            <section aria-labelledby="researched-for" className="space-y-2">
              <Eyebrow>
                <span id="researched-for">Commonly researched for</span>
              </Eyebrow>
              <ul className="space-y-2">
                {peptide.commonlyResearchedFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <DropIcon className="mt-1 h-3 w-2.5 flex-none" />
                    <span className="text-sm leading-snug text-ink-soft">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="research-says" className="space-y-2">
              <Eyebrow>
                <span id="research-says">What the research says</span>
              </Eyebrow>
              <p className="text-sm leading-relaxed text-ink-soft">
                {peptide.researchSummary}
              </p>
            </section>
          </>
        ) : membership.status === "loading" ? (
          <div
            className="h-44 animate-pulse rounded-2xl bg-muted"
            aria-hidden="true"
          />
        ) : (
          <MemberGate
            title={`Unlock the full ${peptide.name} profile`}
            blurb="Studied uses and the full research summary — plus every other profile in the library, free for 3 days."
          />
        )}

        <SafetyCallout notes={peptide.safetyNotes} />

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
