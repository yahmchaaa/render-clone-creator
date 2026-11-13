import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { Peptide } from "@/lib/data";
import { categoryImage } from "@/lib/visuals";
import { StatusPill } from "./StatusPill";

/** Compact peptide row with thumbnail, used in lists. */
export function PeptideRow({ peptide, index = 0 }: { peptide: Peptide; index?: number }) {
  return (
    <Link
      to="/peptide/$code"
      params={{ code: peptide.code }}
      style={{ "--rise-delay": `${Math.min(index, 10) * 40}ms` } as never}
      className="pressable animate-rise flex items-center gap-3 rounded-[18px] bg-paper-raised p-2.5 pr-4 shadow-[0_6px_20px_-12px_rgb(0_0_0/0.6)] ring-1 ring-line/60"
    >
      <img
        src={categoryImage(peptide.category)}
        alt=""
        loading="lazy"
        width={96}
        height={96}
        className="size-12 flex-none rounded-xl object-cover"
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-ink">{peptide.name}</span>
        <span className="block truncate text-xs text-ink-faint">{peptide.category}</span>
      </span>
      <StatusPill status={peptide.legalStatus} />
      <ChevronRight className="size-4 flex-none text-ink-faint" />
    </Link>
  );
}
