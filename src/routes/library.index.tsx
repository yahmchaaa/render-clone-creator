import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Eyebrow, LoadMore, TabShell } from "@/components/neoviv/chrome";
import { usePaged } from "@/hooks/use-paged";
import { CATEGORIES, LAST_UPDATED, PEPTIDES, categoryCount, categorySlug } from "@/lib/data";

export const Route = createFileRoute("/library/")({
  head: () => ({
    meta: [
      { title: "Library: neoviv" },
      {
        name: "description",
        content: "Browse all peptide profiles by category.",
      },
      { property: "og:title", content: "Library: neoviv" },
      {
        property: "og:description",
        content: "Browse all peptide profiles by category.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Library,
});

function Library() {
  const { visible, remaining, loadMore } = usePaged(CATEGORIES, 6);
  return (
    <TabShell eyebrow="Library">
      <div className="space-y-5">
        <div className="space-y-1">
          <Eyebrow>Browse</Eyebrow>
          <h1 className="font-display text-[42px] font-medium leading-none tracking-[-0.025em] text-ink">Library</h1>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {visible.map((c) => (
            <Link
              key={c}
              to="/library/$category"
              params={{ category: categorySlug(c) }}
              className="pressable glass-card flex min-h-28 flex-col justify-between gap-4 rounded-[20px] p-4 hover:border-teal-400/40"
            >
              <span className="h-1 w-6 rounded-full bg-teal-500" aria-hidden="true" />
              <span>
                <span className="block text-sm leading-tight font-bold text-ink">{c}</span>
                <span className="mt-1 block font-mono text-[11px] text-ink-faint">
                  {categoryCount(c)} {categoryCount(c) === 1 ? "profile" : "profiles"}
                </span>
              </span>
            </Link>
          ))}
        </div>

        <LoadMore remaining={remaining} onLoadMore={loadMore} label="categories" />

        <p className="pt-2 text-center font-mono text-[11px] tracking-wide text-ink-faint">
          {PEPTIDES.length} peptide profiles · Updated {LAST_UPDATED}
        </p>
        <div className="flex justify-center"><DisclaimerLine /></div>
      </div>
    </TabShell>
  );
}
