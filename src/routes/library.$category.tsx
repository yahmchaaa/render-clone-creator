import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";
import { createFileRoute, Link } from "@tanstack/react-router";
import { DetailShell, Eyebrow } from "@/components/neoviv/chrome";
import { PeptideRow } from "@/components/neoviv/PeptideRow";
import { categoryImage } from "@/lib/visuals";
import { CATEGORIES, categorySlug, getByCategory } from "@/lib/data";
import { Pagination } from "@/components/neoviv/Pagination";
import { usePageWindow } from "@/hooks/use-page-window";

export const Route = createFileRoute("/library/$category")({
  head: ({ params }) => {
    const category = CATEGORIES.find((c) => categorySlug(c) === params.category);
    return {
      meta: [
        { title: `${category ?? "Category"}: neoviv` },
        {
          name: "description",
          content: `Peptide profiles in ${category ?? "this category"}. Educational reference only.`,
        },
        { property: "og:title", content: `${category ?? "Category"}: neoviv` },
        { property: "og:description", content: `Explore ${category ?? "peptide"} profiles in the neoviv educational guide.` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CategoryList,
});

function CategoryList() {
  const { category } = Route.useParams();
  const name = CATEGORIES.find((c) => categorySlug(c) === category);
  const peptides = name ? getByCategory(name) : [];
  const { visible, page, pages, setPage } = usePageWindow(peptides, category);

  if (!name) {
    return (
      <DetailShell label="Library">
        <div className="py-16 text-center">
          <h1 className="font-display text-3xl font-medium text-ink">Category not found</h1>
          <p className="mt-2 text-sm text-ink-soft">That category doesn't exist.</p>
          <Link
            to="/library"
            className="mt-3 inline-block text-sm font-semibold text-teal-700 underline underline-offset-4"
          >
            Back to Library
          </Link>
        </div>
      </DetailShell>
    );
  }

  return (
    <DetailShell label="Library">
      <div className="space-y-5">
        <img src={categoryImage(name)} alt="" loading="eager" fetchPriority="high" decoding="async" width={960} height={600} className="h-52 w-full rounded-[26px] border border-line/60 object-cover shadow-glass md:h-72" />
        <div className="space-y-1">
          <Eyebrow>
            {peptides.length} {peptides.length === 1 ? "profile" : "profiles"}
          </Eyebrow>
          <h1 className="font-display text-[42px] font-medium leading-none tracking-[-0.025em] text-ink md:text-5xl">{name}</h1>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {visible.map((p, i) => (
            <PeptideRow key={p.code} peptide={p} index={i} />
          ))}
        </div>
        <Pagination page={page} pages={pages} onChange={setPage} />
        <DisclaimerLine />
      </div>
    </DetailShell>
  );
}
