import { TriangleAlert } from "lucide-react";
import { DropIcon } from "./DropIcon";

/**
 * Safety & legal callout box — amber-tinted, bordered, with the
 * compliance bullets for a peptide profile.
 */
export function SafetyCallout({ notes }: { notes: string[] }) {
  return (
    <section className="rounded-2xl border border-amber-line bg-amber-tint p-4">
      <h2 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-ink">
        <TriangleAlert className="size-4" />
        Safety &amp; legal notes
      </h2>
      <ul className="mt-3 space-y-2.5">
        {notes.map((note) => (
          <li key={note} className="flex items-start gap-2.5">
            <DropIcon className="mt-0.5 h-3 w-2.5 flex-none" />
            <span className="text-sm leading-snug text-amber-ink">{note}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
