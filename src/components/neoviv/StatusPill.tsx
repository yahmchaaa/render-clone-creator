import type { LegalStatus } from "@/lib/data";
import { cn } from "@/lib/utils";

const VARIANTS: Record<LegalStatus, { label: string; className: string }> = {
  RUO: {
    label: "RUO",
    className: "border-amber-line bg-amber-tint text-amber-ink",
  },
  "FDA-Approved": {
    label: "FDA-Approved",
    className: "border-mint-line bg-mint-tint text-mint-ink",
  },
  "Not Reviewed": {
    label: "Not Reviewed",
    className: "border-line bg-muted text-ink-faint",
  },
};

/** Legal-status pill — exactly 3 variants, colors fixed by compliance spec. */
export function StatusPill({
  status,
  className,
}: {
  status: LegalStatus;
  className?: string;
}) {
  const v = VARIANTS[status];
  return (
    <span
      className={cn(
        "flex-none rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide whitespace-nowrap",
        v.className,
        className,
      )}
    >
      {v.label}
    </span>
  );
}
