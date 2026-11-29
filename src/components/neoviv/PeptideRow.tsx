import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { Peptide } from "@/lib/data";
import { peptideImage } from "@/lib/visuals";
import { StatusPill } from "./StatusPill";

/** Compact peptide row with thumbnail, used in lists. */
export function PeptideRow({ peptide, index = 0 }: { peptide: Peptide; index?: number }) {
  return (
    <Link
      to="/peptide/$code"
      params={{ code: peptide.code }}
      style={{ "--rise-delay": `${Math.min(index, 10) * 40}ms` } as never}
      className="pressable glass-card animate-rise group flex min-w-0 items-center gap-3 rounded-[20px] p-3 pr-4 hover:border-teal-400/30"
    >
      <img
        src={peptideImage(peptide)}
        alt=""
        loading="lazy"
        decoding="async"
        width={96}
        height={96}
        className="size-14 flex-none rounded-2xl object-cover ring-1 ring-line/50 transition-transform duration-300 group-hover:scale-[1.03]"
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate font-display text-xl font-semibold leading-tight text-ink">{peptide.name}</span>
        <span className="mt-0.5 block truncate text-xs text-ink-soft">{peptide.category}</span>
      </span>
      <StatusPill status={peptide.legalStatus} className="hidden shrink-0 min-[390px]:flex" />
      <ChevronRight className="size-4 flex-none text-ink-faint transition-all group-hover:translate-x-0.5 group-hover:text-teal-300" />
    </Link>
  );
}
