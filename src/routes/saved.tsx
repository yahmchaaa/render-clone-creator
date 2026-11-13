import { createFileRoute } from "@tanstack/react-router";
import { Eyebrow, TabShell } from "@/components/neoviv/chrome";
import { DropIcon } from "@/components/neoviv/DropIcon";
import { PeptideRow } from "@/components/neoviv/PeptideRow";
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
    <TabShell eyebrow="Saved">
      <div className="space-y-5">
        <div className="space-y-1">
          <Eyebrow>Bookmarks</Eyebrow>
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink">Saved</h1>
        </div>

        {!loading && !user ? (
          <SignInPrompt title="Save your favorites" body="Create a free account to bookmark peptides and see them on any device." next="/saved" />
        ) : peptides.length === 0 ? (
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-line bg-paper-raised px-6 py-16 text-center shadow-sm">
            <DropIcon className="h-9 w-7" />
            <p className="max-w-xs text-sm leading-relaxed text-ink-soft">
              Nothing saved yet, tap the bookmark on any peptide profile to add it here.
            </p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {peptides.map((p, i) => (
              <PeptideRow key={p.code} peptide={p} index={i} />
            ))}
          </div>
        )}
      </div>
    </TabShell>
  );
}
