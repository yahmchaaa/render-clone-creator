import { createFileRoute, Link } from "@tanstack/react-router";
import { DetailShell, Eyebrow } from "@/components/neoviv/chrome";
import { PeptideRow } from "@/components/neoviv/PeptideRow";
import { categoryImage } from "@/lib/visuals";
import { CATEGORIES, categorySlug, getByCategory } from "@/lib/data";

export const Route = createFileRoute("/library/$category")({
  head: ({ params }) => {
    const category = CATEGORIES.find((c) => categorySlug(c) === params.category);
    return {
      meta: [
        { title: `${category ?? "Category"} : neoviv` },
        {
          name: "description",
          content: `Peptide profiles in ${category ?? "this category"} : educational reference only.`,
        },
        { property: "og:title", content: `${category ?? "Category"} : neoviv` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: CategoryList,
});

function CategoryList() {
  const { category } = Route.useParams();
  const name = CATEGORIES.find((c) => categorySlug(c) === category);

  if (!name) {
    return (
      <DetailShell label="Library">
        <div className="py-16 text-center">
          <p className="text-sm text-ink-soft">That category doesn't exist.</p>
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

  const peptides = getByCategory(name);

  return (
    <DetailShell label="Library">
      <div className="space-y-5">
        <img src={categoryImage(name)} alt="" width={960} height={600} className="h-44 w-full rounded-[20px] object-cover ring-1 ring-line/60" />
        <div className="space-y-1">
          <Eyebrow>
            {peptides.length} {peptides.length === 1 ? "profile" : "profiles"}
          </Eyebrow>
          <h1 className="font-display text-[28px] font-semibold text-ink">{name}</h1>
        </div>
        <div className="space-y-2.5">
          {peptides.map((p, i) => (
            <PeptideRow key={p.code} peptide={p} index={i} />
          ))}
        </div>
      </div>
    </DetailShell>
  );
}
