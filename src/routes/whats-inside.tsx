import { createFileRoute } from "@tanstack/react-router";
import { ChevronDown, FlaskConical, Search, ShieldAlert } from "lucide-react";
import { useMemo, useState } from "react";
import heroAsset from "@/assets/whats-inside-hero.jpg.asset.json";
import { DetailShell, Eyebrow, LoadMore } from "@/components/neoviv/chrome";
import { usePaged } from "@/hooks/use-paged";
import {
  INGREDIENT_GROUPS,
  IV_INGREDIENTS,
  IV_KITS,
  PHARMACY_NOTE,
  type IvIngredient,
  type IvKit,
} from "@/lib/pharmacy";
import { cn } from "@/lib/utils";
import { vialPhoto } from "@/lib/vial-photos";

export const Route = createFileRoute("/whats-inside")({
  head: () => ({
    meta: [
      { title: "What's actually in the bag — neoviv" },
      {
        name: "description",
        content:
          "The real compounded IV kits, premixes, and single ingredients clinics draw from — contents, concentrations, and what each one is in there for.",
      },
      { property: "og:title", content: "What's actually in the bag — neoviv" },
      {
        property: "og:description",
        content:
          "IV kits and ingredients decoded: label contents, concentrations, routes, and plain-language reasons each vial is in the bag.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WhatsInside,
});

const GROUP_FILTERS = ["All", ...INGREDIENT_GROUPS] as const;

function matchesQuery(text: string[], q: string): boolean {
  const haystack = text.join(" ").toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((w) => haystack.includes(w));
}

function WhatsInside() {
  const [tab, setTab] = useState<"kits" | "ingredients">("kits");
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState<string>("All");
  const [openKit, setOpenKit] = useState<string | null>(null);
  const [openIng, setOpenIng] = useState<string | null>(null);

  const q = query.trim();

  const kits = useMemo(
    () =>
      q
        ? IV_KITS.filter((k) =>
            matchesQuery([k.name, k.overview, ...k.tags, ...k.contents], q),
          )
        : IV_KITS,
    [q],
  );

  const ingredients = useMemo(() => {
    const byGroup =
      group === "All"
        ? IV_INGREDIENTS
        : IV_INGREDIENTS.filter((i) => i.group === group);
    return q
      ? byGroup.filter((i) =>
          matchesQuery(
            [i.name, i.aka, i.group, i.what, i.concentration, ...i.points],
            q,
          ),
        )
      : byGroup;
  }, [group, q]);

  const {
    visible: visibleIngredients,
    remaining: ingredientsRemaining,
    loadMore: loadMoreIngredients,
  } = usePaged(ingredients, 6, `${group}|${q}`);

  return (
    <DetailShell label="What's inside">
      <div className="space-y-6">
        <header className="space-y-3">
          <Eyebrow>Pharmacy reference</Eyebrow>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
            What's actually in the bag.
          </h1>
          <p className="text-sm leading-relaxed text-ink-soft">
            Not marketing names — the real compounded kits, premixes, and vials
            clinics draw from, with label contents, concentrations, and the
            reason each one is in there.
          </p>
          <img
            src={heroAsset.url}
            alt="Glass medical vials beside an IV bag on a dark surface"
            width={1200}
            height={800}
            className="aspect-[3/2] w-full rounded-2xl border border-line object-cover"
          />
        </header>

        <p className="flex gap-2 rounded-xl border border-line bg-paper-raised px-3.5 py-3 text-xs leading-relaxed text-ink-soft">
          <ShieldAlert className="mt-0.5 size-4 shrink-0 text-coral-700" />
          <span>{PHARMACY_NOTE}</span>
        </p>

        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ["kits", `Kits & premixes (${IV_KITS.length})`],
                ["ingredients", `Ingredients (${IV_INGREDIENTS.length})`],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setTab(key)}
                className={cn(
                  "pressable rounded-xl border px-3 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] transition-colors",
                  tab === key
                    ? "border-teal-500 bg-teal-600 text-onfill"
                    : "border-line bg-paper-raised text-ink-soft",
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <label className="flex items-center gap-2 rounded-xl border border-line bg-paper-raised px-3 py-2.5">
            <Search className="size-4 shrink-0 text-ink-faint" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search a kit, vial, or ingredient…"
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-ink-faint"
            />
          </label>

          {tab === "ingredients" && (
            <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
              {GROUP_FILTERS.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => setGroup(g)}
                  className={cn(
                    "pressable shrink-0 rounded-full border px-3 py-1.5 font-mono text-[11px] font-medium transition-colors",
                    group === g
                      ? "border-teal-500 bg-teal-tint text-teal-700"
                      : "border-line bg-paper-raised text-ink-faint",
                  )}
                >
                  {g}
                </button>
              ))}
            </div>
          )}
        </div>

        {tab === "kits" ? (
          <section className="space-y-2.5">
            {kits.map((kit) => (
              <KitCard
                key={kit.slug}
                kit={kit}
                open={openKit === kit.slug}
                onToggle={() =>
                  setOpenKit((s) => (s === kit.slug ? null : kit.slug))
                }
              />
            ))}
            {kits.length === 0 && <EmptyState />}
          </section>
        ) : (
          <section className="space-y-2.5">
            {visibleIngredients.map((ing) => (
              <IngredientCard
                key={ing.slug}
                ing={ing}
                open={openIng === ing.slug}
                onToggle={() =>
                  setOpenIng((s) => (s === ing.slug ? null : ing.slug))
                }
              />
            ))}
            {ingredients.length === 0 ? (
              <EmptyState />
            ) : (
              <LoadMore
                remaining={ingredientsRemaining}
                onLoadMore={loadMoreIngredients}
                label="ingredients"
              />
            )}
          </section>
        )}
      </div>
    </DetailShell>
  );
}

function EmptyState() {
  return (
    <p className="rounded-xl border border-dashed border-line px-3.5 py-6 text-center text-sm text-ink-faint">
      Nothing matches that search yet.
    </p>
  );
}

function KitCard({
  kit,
  open,
  onToggle,
}: {
  kit: IvKit;
  open: boolean;
  onToggle: () => void;
}) {
  const photo = vialPhoto(kit.slug);
  return (
    <article className="animate-rise overflow-hidden rounded-2xl border border-line bg-paper-raised">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-start gap-3 px-3.5 py-3 text-left"
      >
        {photo ? (
          <img
            src={photo}
            alt={`${kit.name} vial`}
            width={56}
            height={56}
            loading="lazy"
            className="mt-0.5 size-14 shrink-0 rounded-lg bg-muted object-contain p-1"
          />
        ) : (
          <span className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg bg-teal-tint">
            <FlaskConical className="size-4 text-teal-700" />
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block font-display text-base font-semibold text-ink">
            {kit.name}
          </span>
          <span className="mt-0.5 block text-xs leading-relaxed text-ink-soft">
            {kit.overview}
          </span>
          <span className="mt-1.5 flex flex-wrap gap-1.5">
            {kit.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-line px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint"
              >
                {t}
              </span>
            ))}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "mt-1 size-4 shrink-0 text-ink-faint transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      {open && (
        <div className="space-y-3 border-t border-line px-3.5 py-3">
          <div>
            <Eyebrow>Kit contents</Eyebrow>
            <ul className="mt-1.5 space-y-1">
              {kit.contents.map((c) => (
                <li key={c} className="font-mono text-[11px] text-ink-soft">
                  {c}
                </li>
              ))}
            </ul>
          </div>
          {kit.why.map((block) => (
            <div key={block.label}>
              <p className="text-xs font-semibold text-ink">{block.label}</p>
              <ul className="mt-1 space-y-1">
                {block.points.map((p) => (
                  <li
                    key={p}
                    className="flex gap-2 text-xs leading-relaxed text-ink-soft"
                  >
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-teal-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {kit.yields && (
            <p className="font-mono text-[11px] text-ink-faint">
              Yields ~{kit.yields}
            </p>
          )}
          {kit.precautions && (
            <p className="rounded-lg border border-coral-line bg-coral-tint px-3 py-2 text-xs leading-relaxed text-ink-soft">
              <span className="font-semibold text-coral-700">Precautions: </span>
              {kit.precautions}
            </p>
          )}
        </div>
      )}
    </article>
  );
}

function IngredientCard({
  ing,
  open,
  onToggle,
}: {
  ing: IvIngredient;
  open: boolean;
  onToggle: () => void;
}) {
  const photo = vialPhoto(ing.slug);
  return (
    <article className="animate-rise overflow-hidden rounded-2xl border border-line bg-paper-raised">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-start gap-3 px-3.5 py-3 text-left"
      >
        {photo && (
          <img
            src={photo}
            alt={`${ing.name} vial`}
            width={56}
            height={56}
            loading="lazy"
            className="mt-0.5 size-14 shrink-0 rounded-lg bg-muted object-contain p-1"
          />
        )}
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="font-display text-base font-semibold text-ink">
              {ing.name}
            </span>
            <span className="rounded-full bg-muted px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
              {ing.group}
            </span>
          </span>
          <span className="mt-0.5 block text-xs text-ink-faint">{ing.aka}</span>
          <span className="mt-1 block text-xs leading-relaxed text-ink-soft">
            {ing.what}
          </span>
        </span>
        <ChevronDown
          className={cn(
            "mt-1 size-4 shrink-0 text-ink-faint transition-transform",
            open && "rotate-180",
          )}
        />
      </button>
      {open && (
        <div className="space-y-3 border-t border-line px-3.5 py-3">
          <ul className="space-y-1">
            {ing.points.map((p) => (
              <li
                key={p}
                className="flex gap-2 text-xs leading-relaxed text-ink-soft"
              >
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-teal-500" />
                {p}
              </li>
            ))}
          </ul>
          <dl className="grid grid-cols-1 gap-2 rounded-lg bg-muted px-3 py-2">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                Concentration
              </dt>
              <dd className="text-xs text-ink-soft">{ing.concentration}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                Route
              </dt>
              <dd className="text-xs text-ink-soft">{ing.route}</dd>
            </div>
          </dl>
          {ing.caution && (
            <p className="rounded-lg border border-coral-line bg-coral-tint px-3 py-2 text-xs leading-relaxed text-ink-soft">
              <span className="font-semibold text-coral-700">Heads up: </span>
              {ing.caution}
            </p>
          )}
        </div>
      )}
    </article>
  );
}
