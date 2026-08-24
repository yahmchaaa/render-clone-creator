import { createFileRoute, Link } from "@tanstack/react-router";
import { Eyebrow, LoadMore, TabShell } from "@/components/neoviv/chrome";
import { usePaged } from "@/hooks/use-paged";
import {
  CATEGORIES,
  LAST_UPDATED,
  PEPTIDES,
  categoryCount,
  categorySlug,
} from "@/lib/data";

export const Route = createFileRoute("/library/")({
  head: () => ({
    meta: [
      { title: "Library — neoviv" },
      {
        name: "description",
        content: "Browse all peptide profiles by category.",
      },
      { property: "og:title", content: "Library — neoviv" },
      {
        property: "og:description",
        content: "Browse all peptide profiles by category.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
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
          <h1 className="font-display text-2xl font-bold tracking-tight text-ink">
            Library
          </h1>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {visible.map((c) => (
            <Link
              key={c}
              to="/library/$category"
              params={{ category: categorySlug(c) }}
              className="flex min-h-24 flex-col justify-between gap-4 rounded-2xl border border-line bg-paper-raised p-3.5 shadow-sm transition-colors hover:border-teal-300"
            >
              <span
                className="h-1 w-6 rounded-full bg-teal-500"
                aria-hidden="true"
              />
              <span>
                <span className="block text-sm leading-tight font-bold text-ink">
                  {c}
                </span>
                <span className="mt-1 block font-mono text-[11px] text-ink-faint">
                  {categoryCount(c)}{" "}
                  {categoryCount(c) === 1 ? "profile" : "profiles"}
                </span>
              </span>
            </Link>
          ))}
        </div>

        <LoadMore
          remaining={remaining}
          onLoadMore={loadMore}
          label="categories"
        />

        <p className="pt-2 text-center font-mono text-[11px] tracking-wide text-ink-faint">
          {PEPTIDES.length} peptide profiles · Updated {LAST_UPDATED}
        </p>
      </div>
    </TabShell>
  );
}
