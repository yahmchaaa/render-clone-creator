import { createFileRoute } from "@tanstack/react-router";
import {
  Activity,
  ArrowUpRight,
  CalendarCheck,
  Clock3,
  Droplets,
  MapPin,
  Plane,
  ShieldPlus,
  Sparkles,
  Zap,
} from "lucide-react";
import { DetailShell, Eyebrow } from "@/components/neoviv/chrome";
import { DropIcon } from "@/components/neoviv/DropIcon";
import {
  INFUSION_BENEFITS,
  INFUSION_INTRO,
  INFUSION_SAFETY_NOTE,
  INFUSION_STEPS,
  NEOVIV_URL,
} from "@/lib/data";

/** Icon order matches INFUSION_BENEFITS / INFUSION_STEPS in @/lib/data. */
const BENEFIT_ICONS = [Droplets, Zap, Activity, ShieldPlus, Plane, Sparkles];
const STEP_ICONS = [CalendarCheck, MapPin, Clock3];

export const Route = createFileRoute("/infusions")({
  head: () => ({
    meta: [
      { title: "IV infusions, explained — neoviv" },
      {
        name: "description",
        content:
          "What an IV infusion does, why IV delivery absorbs so well, and how a nurse-led NeoViv visit fits your day across South Florida.",
      },
      { property: "og:title", content: "IV infusions, explained — neoviv" },
      {
        property: "og:description",
        content:
          "What an IV infusion does, why IV delivery absorbs so well, and how NeoViv brings nurse-led IV therapy to your door.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Infusions,
});

function Infusions() {
  return (
    <DetailShell label="Infusions">
      <div className="space-y-6">
        <header className="space-y-2">
          <Eyebrow>From the team behind this guide</Eyebrow>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
            IV infusions, explained
          </h1>
          <p className="text-sm leading-relaxed text-ink-soft">
            {INFUSION_INTRO}
          </p>
        </header>

        <section aria-labelledby="infusion-benefits" className="space-y-2.5">
          <Eyebrow>
            <span id="infusion-benefits">What infusions do</span>
          </Eyebrow>
          <div className="grid grid-cols-2 gap-2.5">
            {INFUSION_BENEFITS.map((b, i) => {
              const Icon = BENEFIT_ICONS[i] ?? Droplets;
              return (
                <div
                  key={b.title}
                  className="rounded-2xl border border-line bg-paper-raised p-3.5 shadow-sm"
                >
                  <Icon className="size-4 text-teal-700" />
                  <p className="mt-2 text-sm leading-tight font-bold text-ink">
                    {b.title}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-ink-soft">
                    {b.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section aria-labelledby="how-it-works" className="space-y-2.5">
          <Eyebrow>
            <span id="how-it-works">How a NeoViv visit works</span>
          </Eyebrow>
          <ol className="space-y-2.5">
            {INFUSION_STEPS.map((s, i) => {
              const Icon = STEP_ICONS[i] ?? Droplets;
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
