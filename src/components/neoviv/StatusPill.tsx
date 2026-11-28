import type { LegalStatus } from "@/lib/data";
import { cn } from "@/lib/utils";

const VARIANTS: Record<LegalStatus, { label: string; className: string }> = {
  RUO: {
    label: "Research only",
    className: "border-amber-line bg-amber-tint text-amber-ink",
  },
  "FDA-Approved": {
    label: "FDA-approved",
    className: "border-mint-line bg-mint-tint text-mint-ink",
  },
  Clinical: {
    label: "Clinical trials",
    className: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  },
  "Not Reviewed": {
    label: "Not Reviewed",
    className: "border-line bg-muted text-ink-soft",
  },
};

/** Legal-status pill, 4 variants, colors fixed by compliance spec. */
export function StatusPill({ status, className }: { status: LegalStatus; className?: string }) {
  const v = VARIANTS[status];
  return (
    <span
      className={cn(
        "flex-none rounded-full border px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap",
        v.className,
        className,
      )}
    >
      {v.label}
    </span>
  );
}
