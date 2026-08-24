import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  CalendarCheck,
  ChevronDown,
  Clock3,
  Dumbbell,
  Lock,
  MapPin,
  RotateCcw,
  Sparkles,
  Zap,
} from "lucide-react";
import { useMemo, useState } from "react";
import { DetailShell, Eyebrow, LoadMore } from "@/components/neoviv/chrome";
import { DropIcon } from "@/components/neoviv/DropIcon";
import { InfusionOffer } from "@/components/neoviv/InfusionOffer";
import { MemberGate } from "@/components/neoviv/MemberGate";
import { usePaged } from "@/hooks/use-paged";
import {
  DRIP_GUIDES,
  INFUSION_PILLARS,
  INFUSION_SAFETY_NOTE,
  INFUSION_STEPS,
  INFUSION_TYPE_CATEGORIES,
  INFUSION_TYPES,
  NEOVIV_URL,
} from "@/lib/data";
import { useMembership } from "@/lib/membership";
import { cn } from "@/lib/utils";

/** Icon order matches INFUSION_PILLARS / INFUSION_STEPS in @/lib/data. */
const PILLAR_ICONS = [Dumbbell, Zap, Sparkles, RotateCcw];
const STEP_ICONS = [CalendarCheck, MapPin, Clock3];

export const Route = createFileRoute("/infusions")({
  head: () => ({
    meta: [
      { title: "IV infusions, explained — neoviv" },
      {
        name: "description",
        content:
          "Every IV drip on the US market — Myers' Cocktail, NAD+, glutathione, recovery, glow, and more — what each one does, in plain language.",
      },
      { property: "og:title", content: "IV infusions, explained — neoviv" },
      {
        property: "og:description",
        content:
          "Every IV drip on the US market, explained in plain language — what's inside, what it does, and who it's for.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Infusions,
});

const DRIP_MENU_FILTERS = ["All", ...INFUSION_TYPE_CATEGORIES] as const;

function Infusions() {
  const membership = useMembership();
  const [openGuide, setOpenGuide] = useState<string | null>(null);
  const [dripFilter, setDripFilter] = useState<string>("All");
  const [openDrip, setOpenDrip] = useState<string | null>(null);

  const filteredDrips = useMemo(
    () =>
      dripFilter === "All"
        ? INFUSION_TYPES
        : INFUSION_TYPES.filter((d) => d.category === dripFilter),
    [dripFilter],
  );
  const {
    visible: visibleDrips,
    remaining: dripsRemaining,
    loadMore: loadMoreDrips,
  } = usePaged(filteredDrips, 6, dripFilter);

  return (
    <DetailShell label="Infusions">
      <div className="space-y-6">
        <header className="space-y-2">
          <Eyebrow>NeoViv IV therapy</Eyebrow>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
            Drip smarter.
          </h1>
          <p className="text-sm leading-relaxed text-ink-soft">
            An IV infusion skips the line — your digestive system — and delivers
            fluids, vitamins, and aminos straight to your bloodstream.
            Translation: faster recovery, real energy, and glow you can't
            filter.
          </p>
        </header>

        <section aria-labelledby="infusion-pillars" className="space-y-2.5">
          <Eyebrow>
            <span id="infusion-pillars">What a drip does for you</span>
          </Eyebrow>
          <div className="grid grid-cols-2 gap-2.5">
            {INFUSION_PILLARS.map((p, i) => {
              const Icon = PILLAR_ICONS[i] ?? DropIcon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-line bg-paper-raised p-3.5 shadow-sm"
                >
                  <Icon className="size-4 text-teal-700" />
                  <p className="mt-2 text-sm leading-tight font-bold text-ink">
                    {p.title}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-ink-soft">
                    {p.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="drip-menu" className="space-y-2.5">
          <Eyebrow>
            <span id="drip-menu">The drip menu · {INFUSION_TYPES.length} types</span>
          </Eyebrow>
          <p className="text-xs leading-snug text-ink-soft">
            Every major infusion on the US market — tap one to see what's
            inside, what it does, and who reaches for it.
          </p>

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
                    ? "border-teal-700 bg-teal-700 text-paper-raised"
                    : "border-teal-300/60 bg-teal-tint text-teal-700 hover:border-teal-400",
                )}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="space-y-2.5">
            {visibleDrips.map((d, i) => {
              const open = openDrip === d.slug;
              return (
                <article
                  key={d.slug}
                  style={{ animationDelay: `${Math.min(i, 5) * 60}ms` }}
                  className="animate-rise rounded-2xl border border-line bg-paper-raised shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenDrip(open ? null : d.slug)}
                    aria-expanded={open}
                    className="flex w-full items-start gap-3 p-3.5 text-left"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline gap-x-2">
                        <span className="text-sm font-bold text-ink">
                          {d.name}
                        </span>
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
                    <ChevronDown
                      className={cn(
                        "mt-0.5 size-4 flex-none text-teal-700 transition-transform",
                        open && "rotate-180",
                      )}
                    />
                  </button>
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
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          <LoadMore
            remaining={dripsRemaining}
            onLoadMore={loadMoreDrips}
            label="drips"
          />
        </section>

        <section aria-labelledby="how-it-works" className="space-y-2.5">
          <Eyebrow>
            <span id="how-it-works">How a NeoViv visit works</span>
          </Eyebrow>
          <ol className="space-y-2.5">
            {INFUSION_STEPS.map((s, i) => {
              const Icon = STEP_ICONS[i] ?? DropIcon;
              return (
                <li
                  key={s.title}
                  className="flex items-start gap-3 rounded-2xl border border-line bg-paper-raised p-3.5 shadow-sm"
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
            <span id="drip-guides">Members · Drip deep-dives</span>
          </Eyebrow>

          {membership.isMember ? (
            <div className="space-y-2.5">
              {DRIP_GUIDES.map((g) => {
                const open = openGuide === g.slug;
                return (
                  <article
                    key={g.slug}
                    className="rounded-2xl border border-line bg-paper-raised shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenGuide(open ? null : g.slug)}
                      aria-expanded={open}
                      className="flex w-full items-start gap-3 p-3.5 text-left"
                    >
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-bold text-ink">
                          {g.title}
                        </span>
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
                            <h2 className="text-sm font-bold text-ink">
                              {s.heading}
                            </h2>
                            <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                              {s.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          ) : membership.status === "loading" ? (
            <div
              className="h-44 animate-pulse rounded-2xl bg-muted"
              aria-hidden="true"
            />
          ) : (
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                {DRIP_GUIDES.map((g) => (
                  <div
                    key={g.slug}
                    className="rounded-2xl border border-line bg-paper-raised p-3.5 shadow-sm"
                  >
                    <Lock className="size-3.5 text-ink-faint" />
                    <p className="mt-2 text-sm leading-tight font-bold text-ink">
                      {g.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs leading-snug text-ink-soft">
                      {g.teaser}
                    </p>
                  </div>
                ))}
              </div>
              <MemberGate
                title="Drip deep-dives are members-only"
                blurb="Recovery, NAD+ energy, glow, and the morning-after reset — full guides, free for 3 days."
              />
            </div>
          )}
        </section>

        <InfusionOffer />

        <div className="space-y-3 rounded-2xl border border-teal-300/60 bg-teal-tint p-4">
          <div className="flex items-center gap-1.5 font-display text-lg font-bold tracking-tight text-ink">
            <DropIcon className="h-4 w-3" />
            IV therapy, brought to your door.
          </div>
          <p className="text-sm leading-snug text-ink-soft">
            NeoViv nurses deliver private IV hydration to homes, hotels, gyms,
            and events across South Florida — from Miami to Palm Beach. Explore
            treatments and book your first visit on the NeoViv site.
          </p>
          <a
            href={NEOVIV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-paper-raised transition-colors hover:bg-teal-500"
          >
            Visit neoviv.app
            <ArrowUpRight className="size-4" />
          </a>
        </div>

        <p className="text-center font-mono text-[11px] leading-relaxed tracking-wide text-ink-faint">
          {INFUSION_SAFETY_NOTE}
        </p>
      </div>
    </DetailShell>
  );
}
