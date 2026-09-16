import { useMemo } from "react";
import { Eyebrow } from "./chrome";
import { DropIcon } from "./DropIcon";
import { factForDate } from "@/lib/facts";

/**
 * The Daily Drop: today's peptide or infusion fact. A new one every day,
 * in-app only. Educational only, never a sales pitch.
 */
export function DailyDrop({ compact = false }: { compact?: boolean }) {
  const fact = useMemo(() => factForDate(), []);

  return (
    <section
      aria-label="The Daily Drop"
      className="space-y-3 rounded-2xl border border-line bg-paper-raised p-4 shadow-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <Eyebrow>
          <span className="inline-flex items-center gap-1.5">
            <DropIcon className="h-3 w-2.5" />
            The Daily Drop
          </span>
        </Eyebrow>
        <span className="rounded-full border border-line bg-paper px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
          {fact.tag}
        </span>
      </div>

      <div className="space-y-1.5">
        <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-ink">
          {fact.title}
        </h3>
        <p className="text-sm leading-relaxed text-ink-soft">{fact.body}</p>
      </div>

      {compact ? null : (
        <p className="border-t border-line pt-3 text-xs leading-snug text-ink-faint">
          A new fact lands here every day: peptides, infusion ingredients, and how NeoViv works.
        </p>
      )}
    </section>
  );
}
