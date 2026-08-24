import { Link } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";
import type { Peptide } from "@/lib/data";
import { StatusPill } from "./StatusPill";

/** Shared peptide row — used on Home, Library, category lists, and Saved. */
export function PeptideRow({
  peptide,
  index = 0,
}: {
  peptide: Peptide;
  index?: number;
}) {
  return (
    <Link
      to="/peptide/$code"
      params={{ code: peptide.code }}
      style={{ "--rise-delay": `${Math.min(index, 10) * 45}ms` } as never}
      className="pressable animate-rise flex items-center gap-3 rounded-2xl border border-line bg-paper-raised p-3.5 shadow-sm hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md"
    >
      <span className="flex-none rounded-md bg-teal-tint px-2 py-1 font-mono text-[11px] font-semibold text-teal-700">
        {peptide.code}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-ink">
          {peptide.name}
        </span>
        <span className="block truncate text-xs text-ink-faint">
          {peptide.category}
        </span>
      </span>
      <StatusPill status={peptide.legalStatus} />
      <ChevronRight className="size-4 flex-none text-ink-faint" />
    </Link>
  );
}
