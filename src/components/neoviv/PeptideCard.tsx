import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import type { Peptide } from "@/lib/data";
import { peptideImage } from "@/lib/visuals";
import { cn } from "@/lib/utils";
import { StatusPill } from "./StatusPill";

export function summary(text: string): string {
  const cut = text.indexOf(". ");
  return cut === -1 ? text : text.slice(0, cut + 1);
}

/** Image-led glass peptide card. `size="lg"` for the featured carousel. */
export function PeptideCard({
  peptide,
  line,
  size = "md",
  className,
}: {
  peptide: Peptide;
  line?: string;
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <Link
      to="/peptide/$code"
      params={{ code: peptide.code }}
      className={cn(
        "pressable glass-card group block overflow-hidden rounded-[22px] hover:border-teal-400/35 hover:shadow-float",
        className,
      )}
    >
      <div className="relative overflow-hidden">
        <img
          src={peptideImage(peptide)}
          alt=""
          loading="lazy"
          decoding="async"
          width={960}
          height={600}
          className={cn(
            "w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]",
            size === "lg" ? "h-44 md:h-52" : "h-32 md:h-40",
          )}
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-paper-raised/35 to-transparent" />
      </div>
      <div className="space-y-2.5 p-4 md:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-display text-[22px] font-semibold leading-none text-ink">{peptide.name}</span>
          <StatusPill status={peptide.legalStatus} />
        </div>
        <p className="line-clamp-2 min-h-10 text-[13px] leading-relaxed text-ink-soft">{line ?? summary(peptide.whatItIs)}</p>
        <span className="flex items-center justify-between border-t border-line/50 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-faint transition-colors group-hover:text-teal-300">
          {peptide.category}
          <ArrowUpRight className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
