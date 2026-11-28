import { ArrowUpRight, CalendarDays } from "lucide-react";
import { NEOVIV_URL } from "@/lib/data";

/** Restrained external link to NeoViv's own IV booking site. */
export function BookingCard() {
  return (
    <aside aria-label="Book with Neoviv" className="glass-subtle flex items-center gap-3.5 rounded-[20px] p-4">
      <span className="flex size-10 flex-none items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-tint text-teal-300">
        <CalendarDays className="size-[18px]" strokeWidth={1.6} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-xl font-semibold leading-tight text-ink">Book with Neoviv</span>
        <span className="mt-0.5 block text-xs leading-relaxed text-ink-soft">Explore IV therapy and concierge appointments.</span>
      </span>
      <a
        href={NEOVIV_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="pressable flex flex-none items-center gap-1 rounded-full border border-line bg-paper-raised/70 px-3 py-2 text-[11px] font-semibold text-teal-300 hover:border-teal-400/50 hover:bg-teal-tint"
      >
        Visit
        <ArrowUpRight className="size-3.5" />
      </a>
    </aside>
  );
}
