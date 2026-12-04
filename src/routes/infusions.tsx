import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeftRight,
  ArrowUpRight,
  CalendarCheck,
  Check,
  ChevronDown,
  Clock3,
  Dumbbell,
  FlaskConical,
  MapPin,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  X,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { DetailShell, Eyebrow, LoadMore } from "@/components/neoviv/chrome";
import { DropIcon } from "@/components/neoviv/DropIcon";
import { BookingCard } from "@/components/neoviv/BookingCard";
import { MeetDroppy } from "@/components/neoviv/MeetDroppy";
import { usePaged } from "@/hooks/use-paged";
import {
  DRIP_GUIDES,
  INFUSION_PILLARS,
  INFUSION_SAFETY_NOTE,
  INFUSION_STEPS,
  INFUSION_TYPE_CATEGORIES,
  INFUSION_TYPES,
  type InfusionType,
} from "@/lib/data";
import { cn } from "@/lib/utils";
import { dripPhoto } from "@/lib/drip-photos";
import { vialPhoto } from "@/lib/vial-photos";
import { ShareButton } from "@/components/neoviv/ShareButton";

/** A few real pharmacy vials as a teaser for the "what's inside" screen. */
const PREVIEW_VIALS: string[] = [
  "vita-complex",
  "glutathione",
  "mineral-blend",
  "methylcobalamin",
  "alpha-lipoic-acid",
  "myers-premix",
];

/** Icon order matches INFUSION_PILLARS / INFUSION_STEPS in @/lib/data. */
const PILLAR_ICONS = [Dumbbell, Zap, Sparkles, RotateCcw];
const STEP_ICONS = [CalendarCheck, MapPin, Clock3];

export const Route = createFileRoute("/infusions")({
  head: () => ({
    meta: [
      { title: "IV infusions, explained: neoviv" },
      {
        name: "description",
        content:
          "Every IV drip on the US market, Myers' Cocktail, NAD+, glutathione, recovery, glow, and more, search them, compare them side by side, and learn what each one does.",
      },
      { property: "og:title", content: "IV infusions, explained: neoviv" },
      {
        property: "og:description",
        content:
          "Every IV drip on the US market, explained in plain language, search by ingredient, compare drips side by side, and see what each one does.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Infusions,
});

const DRIP_MENU_FILTERS = ["All", ...INFUSION_TYPE_CATEGORIES] as const;
const MAX_COMPARE = 3;

function matchesDripQuery(d: InfusionType, q: string): boolean {
  const haystack = [d.name, d.aka, d.category, d.tagline, ...d.inside].join(" ").toLowerCase();
  return q
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

function Infusions() {
  const [openGuide, setOpenGuide] = useState<string | null>(null);
  const [dripFilter, setDripFilter] = useState<string>("All");
  const [dripQuery, setDripQuery] = useState("");
  const [openDrip, setOpenDrip] = useState<string | null>(null);
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const filteredDrips = useMemo(() => {
    const byCategory =
      dripFilter === "All"
        ? INFUSION_TYPES
        : INFUSION_TYPES.filter((d) => d.category === dripFilter);
    const q = dripQuery.trim();
    return q ? byCategory.filter((d) => matchesDripQuery(d, q)) : byCategory;
  }, [dripFilter, dripQuery]);

  const {
    visible: visibleDrips,
    remaining: dripsRemaining,
    loadMore: loadMoreDrips,
  } = usePaged(filteredDrips, 6, `${dripFilter}|${dripQuery.trim()}`);

  const compareDrips = useMemo(
    () =>
      compareSlugs
        .map((slug) => INFUSION_TYPES.find((d) => d.slug === slug))
        .filter((d): d is InfusionType => Boolean(d)),
    [compareSlugs],
  );

  const toggleCompare = (slug: string) => {
    setCompareSlugs((prev) =>
      prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : prev.length >= MAX_COMPARE
          ? prev
          : [...prev, slug],
    );
  };

  return (
    <DetailShell label="Infusions">
      <div className="space-y-6">
        <header className="space-y-2">
          <Eyebrow>NeoViv IV therapy</Eyebrow>
          <h1 className="font-display text-5xl font-medium leading-none tracking-[-0.03em] text-ink">Drip smarter.</h1>
          <p className="text-sm leading-relaxed text-ink-soft">
            An IV infusion skips the line, your digestive system, and delivers fluids, vitamins, and
            aminos straight to your bloodstream. Translation: faster recovery, real energy, and glow
            you can't filter.
          </p>
        </header>

        <section aria-labelledby="infusion-pillars" className="space-y-2.5">
          <Eyebrow>
            <span id="infusion-pillars">What a drip does for you</span>
          </Eyebrow>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {INFUSION_PILLARS.map((p, i) => {
              const Icon = PILLAR_ICONS[i] ?? DropIcon;
              return (
                <div
                  key={p.title}
                  className="glass-card rounded-[20px] p-4"
                >
                  <Icon className="size-4 text-teal-700" />
                  <p className="mt-2 text-sm leading-tight font-bold text-ink">{p.title}</p>
                  <p className="mt-1 text-xs leading-snug text-ink-soft">{p.detail}</p>
                </div>
              );
            })}
          </div>
        </section>

        <Link
          to="/whats-inside"
          className="pressable block rounded-2xl border border-teal-300/60 bg-teal-tint px-3.5 py-3"
        >
          <span className="flex items-center gap-3">
            <FlaskConical className="size-5 shrink-0 text-teal-700" />
            <span className="min-w-0 flex-1">
              <span className="block text-sm font-bold text-ink">What's actually in the bag</span>
              <span className="block text-xs leading-snug text-ink-soft">
                Real compounded kits, premixes, and vials, contents, concentrations, and why each
                one is in there.
              </span>
            </span>
            <ArrowUpRight className="size-4 shrink-0 text-teal-700" />
          </span>
          <span className="mt-2.5 flex gap-2 overflow-hidden">
            {PREVIEW_VIALS.map((slug) => {
              const src = vialPhoto(slug);
              return src ? (
                <img
                  key={slug}
                  src={src}
                  alt=""
                  width={48}
                  height={48}
                  loading="lazy"
                  decoding="async"
                  className="size-12 shrink-0 rounded-lg bg-paper-raised object-contain p-1"
                />
              ) : null;
            })}
          </span>
        </Link>

        <section aria-labelledby="drip-menu" className="space-y-2.5">
          <Eyebrow>
            <span id="drip-menu">The drip menu · {INFUSION_TYPES.length} types</span>
          </Eyebrow>
          <p className="text-xs leading-snug text-ink-soft">
            Every major infusion on the US market, search by name or ingredient, tap a drip for the
            full story, or pick up to {MAX_COMPARE} to compare side by side.
          </p>

          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-ink-faint"
              aria-hidden="true"
            />
            <input
              type="search"
              value={dripQuery}
              onChange={(e) => {
                setDripQuery(e.target.value);
                setOpenDrip(null);
              }}
              placeholder="Search drips or ingredients: try “glutathione”"
              aria-label="Search drips by name or ingredient"
              className="premium-input w-full rounded-2xl py-3.5 pr-4 pl-11 text-sm text-ink placeholder:text-ink-faint"
            />
          </div>

          <div
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
            role="group"
            aria-label="Filter drips by goal"
          >
            {DRIP_MENU_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setDripFilter(f);
                  setOpenDrip(null);
                }}
                aria-pressed={dripFilter === f}
                className={cn(
                  "pressable flex-none rounded-full border px-3.5 py-2 font-mono text-xs font-medium transition-colors",
                  dripFilter === f
                    ? "border-teal-700 bg-teal-700 text-onfill"
                    : "border-teal-300/60 bg-teal-tint text-teal-700 hover:border-teal-400",
                )}
              >
                {f}
              </button>
            ))}
          </div>

          {filteredDrips.length === 0 ? (
            <p className="glass-subtle rounded-[20px] p-5 text-center text-sm text-ink-soft">
              No drips match “{dripQuery.trim()}”, try an ingredient like “magnesium” or “B12”.
            </p>
          ) : (
            <div className="space-y-2.5">
              {visibleDrips.map((d, i) => {
                const open = openDrip === d.slug;
                const selected = compareSlugs.includes(d.slug);
                const compareFull = !selected && compareSlugs.length >= MAX_COMPARE;
                return (
                  <article
                    key={d.slug}
                    id={`drip-${d.slug}`}
                    style={{ animationDelay: `${Math.min(i, 5) * 60}ms` }}
                    className={cn(
                      "glass-card animate-rise rounded-[20px] transition-all",
                      selected ? "border-teal-500" : "border-line",
                    )}
                  >
                    <div className="flex items-start gap-2 p-3.5">
                      <button
                        type="button"
                        onClick={() => setOpenDrip(open ? null : d.slug)}
                        aria-expanded={open}
                        className="flex min-w-0 flex-1 items-start gap-3 text-left"
                      >
                        {dripPhoto(d.slug) && (
                          <img
                            src={dripPhoto(d.slug)}
                            alt={`${d.name} infusion`}
                            width={768}
                            height={512}
                            loading="lazy"
                            decoding="async"
                            className="size-14 flex-none rounded-lg border border-line object-cover"
                          />
                        )}
                        <span className="min-w-0 flex-1">
                          <span className="flex flex-wrap items-baseline gap-x-2">
                            <span className="text-sm font-bold text-ink">{d.name}</span>
                            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-teal-700">
                              {d.aka}
                            </span>
                          </span>
                          <span className="mt-0.5 block text-xs leading-snug text-ink-soft">
                            {d.tagline}
                          </span>
                          <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                            <span>{d.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{d.session}</span>
                          </span>
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleCompare(d.slug)}
                        disabled={compareFull}
                        aria-pressed={selected}
                        aria-label={
                          selected ? `Remove ${d.name} from compare` : `Add ${d.name} to compare`
                        }
                        title={compareFull ? `Compare holds up to ${MAX_COMPARE} drips` : undefined}
                        className={cn(
                          "pressable mt-0.5 flex size-7 flex-none items-center justify-center rounded-full border transition-colors",
                          selected
                            ? "border-teal-700 bg-teal-700 text-onfill"
                            : "border-teal-300/60 bg-teal-tint text-teal-700 hover:border-teal-400",
                          compareFull && "opacity-40",
                        )}
                      >
                        {selected ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setOpenDrip(open ? null : d.slug)}
                        aria-expanded={open}
                        aria-label={open ? `Collapse ${d.name}` : `Expand ${d.name}`}
                        className="mt-1 flex-none"
                      >
                        <ChevronDown
                          className={cn(
                            "size-4 text-teal-700 transition-transform",
                            open && "rotate-180",
                          )}
                        />
                      </button>
                    </div>
                    {open && (
                      <div className="space-y-3 border-t border-line px-3.5 py-3.5">
                        <div>
                          <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">
                            What's inside
                          </h2>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {d.inside.map((ing) => (
                              <span
                                key={ing}
                                className="rounded-full border border-teal-300/60 bg-teal-tint px-2.5 py-1 font-mono text-[10px] font-medium text-teal-700"
                              >
                                {ing}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">
                            What it does
                          </h2>
                          <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                            {d.whatItDoes}
                          </p>
                        </div>
                        <div>
                          <h2 className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">
                            Good for
                          </h2>
                          <div className="mt-1.5 flex flex-wrap gap-1.5">
                            {d.goodFor.map((g) => (
                              <span
                                key={g}
                                className="rounded-full border border-line bg-paper px-2.5 py-1 text-[11px] text-ink-soft"
                              >
                                {g}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="flex justify-end border-t border-line/60 pt-2">
                          <ShareButton
                            showLabel
                            title={`${d.name} IV infusion: neoviv`}
                            text={d.tagline}
                            url={() => `${window.location.origin}/infusions#drip-${d.slug}`}
                          />
                        </div>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}

          <LoadMore remaining={dripsRemaining} onLoadMore={loadMoreDrips} label="drips" />

          {/* Spacer so the floating compare bar never covers the last card. */}
          {compareSlugs.length > 0 && <div className="h-16" aria-hidden="true" />}
        </section>

        <section aria-labelledby="how-it-works" className="space-y-2.5">
          <Eyebrow>
            <span id="how-it-works">How a NeoViv visit works</span>
          </Eyebrow>
          <ol className="grid gap-3 md:grid-cols-3">
            {INFUSION_STEPS.map((s, i) => {
              const Icon = STEP_ICONS[i] ?? DropIcon;
              return (
                <li
                  key={s.title}
                  className="glass-card flex items-start gap-3 rounded-[20px] p-4"
                >
                  <span className="flex size-9 flex-none items-center justify-center rounded-lg bg-teal-tint">
                    <Icon className="size-4 text-teal-700" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold text-ink">
                      {i + 1}. {s.title}
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-ink-soft">
                      {s.detail}
                    </span>
                  </span>
                </li>
              );
            })}
          </ol>
        </section>

        <section aria-labelledby="drip-guides" className="space-y-2.5">
          <Eyebrow>
            <span id="drip-guides">Drip deep-dives</span>
          </Eyebrow>

          <div className="space-y-2.5">
            {DRIP_GUIDES.map((g) => {
              const open = openGuide === g.slug;
              return (
                <article
                  key={g.slug}
                  className="glass-card rounded-[20px]"
                >
                  <button
                    type="button"
                    onClick={() => setOpenGuide(open ? null : g.slug)}
                    aria-expanded={open}
                    className="flex w-full items-start gap-3 p-3.5 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-ink">{g.title}</span>
                      <span className="mt-0.5 block text-xs leading-snug text-ink-soft">
                        {g.teaser}
                      </span>
                      <span className="mt-1 block font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                        {g.minutes}
                      </span>
                    </span>
                    <ChevronDown
                      className={cn(
                        "mt-0.5 size-4 flex-none text-teal-700 transition-transform",
                        open && "rotate-180",
                      )}
                    />
                  </button>
                  {open && (
                    <div className="space-y-3 border-t border-line px-3.5 py-3.5">
                      {g.sections.map((s) => (
                        <div key={s.heading}>
                          <h2 className="text-sm font-bold text-ink">{s.heading}</h2>
                          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{s.body}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </section>

        <MeetDroppy compact />

        <BookingCard />

        <p className="mx-auto max-w-2xl text-center text-xs leading-relaxed text-ink-soft">
          {INFUSION_SAFETY_NOTE}
        </p>
      </div>

      {compareSlugs.length > 0 && !compareOpen && (
        <div className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md">
          <div className="glass-card animate-rise flex items-center gap-2.5 rounded-[20px] border-teal-400/30 p-2.5 shadow-float">
            <span className="flex size-9 flex-none items-center justify-center rounded-xl bg-teal-tint">
              <ArrowLeftRight className="size-4 text-teal-700" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs leading-tight font-bold text-ink">
                {compareSlugs.length} of {MAX_COMPARE} selected
              </span>
              <span className="block truncate font-mono text-[10px] text-ink-faint">
                {compareDrips.map((d) => d.name).join(" · ")}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setCompareSlugs([])}
              className="pressable rounded-lg px-2 py-2 font-mono text-[10px] font-medium uppercase tracking-wide text-ink-faint hover:text-ink"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              disabled={compareSlugs.length < 2}
              className="pressable rounded-xl bg-teal-700 px-3.5 py-2.5 text-xs font-semibold text-onfill transition-colors hover:bg-teal-500 disabled:opacity-40"
            >
              Compare
            </button>
          </div>
        </div>
      )}

      {compareOpen && (
        <CompareSheet
          drips={compareDrips}
          onRemove={(slug) =>
            setCompareSlugs((prev) => {
              const next = prev.filter((s) => s !== slug);
              if (next.length < 2) setCompareOpen(false);
              return next;
            })
          }
          onClose={() => setCompareOpen(false)}
        />
      )}
    </DetailShell>
  );
}

function CompareSheet({
  drips,
  onRemove,
  onClose,
}: {
  drips: InfusionType[];
  onRemove: (slug: string) => void;
  onClose: () => void;
}) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Compare drips side by side"
      className="fixed inset-0 z-50 flex flex-col justify-end bg-scrim/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="animate-rise mx-auto flex max-h-[88dvh] w-full max-w-md flex-col overflow-hidden rounded-t-3xl border-t border-line bg-paper shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-line px-4 py-3">
          <span className="flex items-center gap-2">
            <ArrowLeftRight className="size-4 text-teal-700" />
            <span className="font-display text-base font-bold tracking-tight text-ink">
              Side by side
            </span>
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close compare view"
            className="pressable flex size-8 items-center justify-center rounded-full border border-line text-ink-soft hover:text-ink"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex-1 overflow-x-auto overflow-y-auto">
          <div
            className="grid gap-2.5 p-4"
            style={{
              gridTemplateColumns: `repeat(${drips.length}, minmax(11rem, 1fr))`,
            }}
          >
            {drips.map((d) => (
              <article
                key={d.slug}
                className="glass-card flex flex-col gap-3 rounded-[20px] p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm leading-tight font-bold text-ink">{d.name}</p>
                    <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-teal-700">
                      {d.aka}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(d.slug)}
                    aria-label={`Remove ${d.name} from compare`}
                    className="pressable flex size-6 flex-none items-center justify-center rounded-full border border-line text-ink-faint hover:text-ink"
                  >
                    <X className="size-3" />
                  </button>
                </div>

                <div>
                  <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">
                    Session length
                  </h3>
                  <p className="mt-1 text-sm font-bold text-ink">{d.session}</p>
                  <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                    {d.category}
                  </p>
                </div>

                <div>
                  <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">
                    What's inside
                  </h3>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {d.inside.map((ing) => (
                      <span
                        key={ing}
                        className="rounded-full border border-teal-300/60 bg-teal-tint px-2 py-0.5 font-mono text-[10px] font-medium text-teal-700"
                      >
                        {ing}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">
                    What it does
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">{d.whatItDoes}</p>
                </div>

                <div>
                  <h3 className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-faint">
                    Good for
                  </h3>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {d.goodFor.map((g) => (
                      <span
                        key={g}
                        className="rounded-full border border-line bg-paper px-2 py-0.5 text-[10px] text-ink-soft"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <p className="border-t border-line px-4 py-3 text-center font-mono text-[10px] leading-relaxed tracking-wide text-ink-faint">
          Educational, not medical advice, a NeoViv nurse helps you pick at booking.
        </p>
      </div>
    </div>
  );
}
