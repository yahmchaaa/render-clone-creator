import { createFileRoute } from "@tanstack/react-router";
import { TabShell } from "@/components/neoviv/chrome";
import { DropIcon } from "@/components/neoviv/DropIcon";
import { PeptideCard } from "@/components/neoviv/PeptideCard";
import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";
import { PEPTIDES } from "@/lib/data";
import { useSaved } from "@/lib/saved";
import { useAuth } from "@/lib/auth";
import { SignInPrompt } from "@/components/neoviv/SignInPrompt";

export const Route = createFileRoute("/saved")({
  head: () => ({
    meta: [
      { title: "Saved: neoviv" },
      {
        name: "description",
        content: "Your bookmarked peptide profiles.",
      },
      { property: "og:title", content: "Saved: neoviv" },
      { property: "og:description", content: "Your bookmarked peptide profiles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Saved,
});

function Saved() {
  const { saved } = useSaved();
  const { user, loading } = useAuth();
  const peptides = PEPTIDES.filter((p) => saved.includes(p.code));

  return (
    <TabShell eyebrow="Favorites">
      <div className="space-y-5">
        <div className="space-y-1">
          <h1 className="font-display text-[28px] font-semibold text-ink">Favorites</h1>
          <p className="text-sm text-ink-faint">Profiles you've saved</p>
        </div>

        {!loading && !user ? (
          <SignInPrompt title="Save your favorites" body="Create a free account to bookmark peptides and see them on any device." next="/saved" />
        ) : peptides.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-2xl bg-paper-raised px-6 py-16 text-center ring-1 ring-line/60">
            <DropIcon className="h-9 w-7" />
            <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
              Nothing saved yet, tap the bookmark on any peptide profile to add it here.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {peptides.map((p) => (
              <PeptideCard key={p.code} peptide={p} />
            ))}
          </div>
        )}
        <DisclaimerLine />
      </div>
    </TabShell>
  );
}
