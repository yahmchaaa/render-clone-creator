import { Link } from "@tanstack/react-router";
import type { Peptide } from "@/lib/data";
import { categoryImage } from "@/lib/visuals";
import { cn } from "@/lib/utils";
import { StatusPill } from "./StatusPill";

export function summary(text: string): string {
  const cut = text.indexOf(". ");
  return cut === -1 ? text : text.slice(0, cut + 1);
}

/** Image-on-top peptide card. `size="lg"` for the featured carousel. */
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
        "pressable group block overflow-hidden rounded-[20px] bg-paper-raised shadow-[0_8px_24px_-12px_rgb(0_0_0/0.6)] ring-1 ring-line/60",
        className,
      )}
    >
      <img
        src={categoryImage(peptide.category)}
        alt=""
        loading="lazy"
        width={960}
        height={600}
        className={cn(
          "w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]",
          size === "lg" ? "h-40" : "h-28",
        )}
      />
      <div className="space-y-1.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="truncate font-display text-base font-semibold text-ink">{peptide.name}</span>
          <StatusPill status={peptide.legalStatus} />
        </div>
        <p className="line-clamp-2 text-sm text-ink-faint">{line ?? summary(peptide.whatItIs)}</p>
      </div>
    </Link>
  );
}
