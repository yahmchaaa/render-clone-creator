import { Link } from "@tanstack/react-router";
import { Bookmark, CalendarPlus, Loader2, MapPin, Plus, Syringe, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Eyebrow } from "./chrome";
import { DropIcon } from "./DropIcon";
import { DailyDrop } from "./DailyDrop";
import { INFUSION_TYPES, PEPTIDES } from "@/lib/data";
import { useSaved } from "@/lib/saved";
import { useInfusionVisits } from "@/lib/visits";

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * Signed-in member dashboard: saved profiles, logged infusion history, and the
 * Daily Drop. Membership status itself is rendered by the /membership page.
 */
export function MemberDashboard() {
  return (
    <div className="space-y-4">
      <SavedSummary />
      <InfusionHistory />
      <DailyDrop />
    </div>
  );
}

function SavedSummary() {
  const { saved } = useSaved();
  const peptides = PEPTIDES.filter((p) => saved.includes(p.code));

  return (
    <section
      aria-label="Saved profiles"
      className="space-y-3 rounded-2xl border border-line bg-paper-raised p-4 shadow-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <Eyebrow>Saved profiles</Eyebrow>
        <span className="font-mono text-[11px] text-ink-faint">{peptides.length}</span>
      </div>

      {peptides.length === 0 ? (
        <p className="text-sm leading-snug text-ink-soft">
          Nothing saved yet. Tap the bookmark on any profile and it follows your account across
          devices.
        </p>
      ) : (
        <ul className="space-y-1.5">
          {peptides.slice(0, 5).map((p) => (
            <li key={p.code}>
              <Link
                to="/peptide/$code"
                params={{ code: p.code }}
                className="pressable flex items-center gap-2.5 rounded-xl border border-line bg-paper px-3 py-2.5"
              >
                <Bookmark className="size-3.5 flex-none text-teal-700" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-ink">{p.name}</span>
                  <span className="block truncate font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                    {p.category}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}

      <Link
        to="/saved"
        className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 underline underline-offset-2"
      >
        Open all bookmarks
      </Link>
    </section>
  );
}

export function InfusionHistory() {
  const { visits, loading, add, remove } = useInfusionVisits();
  const [open, setOpen] = useState(false);
  const [slug, setSlug] = useState(INFUSION_TYPES[0]?.slug ?? "");
  const [date, setDate] = useState(todayISO());
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    const drip = INFUSION_TYPES.find((t) => t.slug === slug);
    if (!drip) return;
    try {
      await add.mutateAsync({
        dripSlug: drip.slug,
        dripName: drip.name,
        visitedOn: date,
        location,
        notes,
      });
      toast.success("Infusion logged.");
      setOpen(false);
      setLocation("");
      setNotes("");
      setDate(todayISO());
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Couldn't save that, try again.");
    }
  };

  return (
    <section
      aria-label="Infusion history"
      className="space-y-3 rounded-2xl border border-line bg-paper-raised p-4 shadow-sm"
    >
      <div className="flex items-center justify-between gap-2">
        <Eyebrow>Infusion history</Eyebrow>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="pressable inline-flex items-center gap-1 rounded-full border border-line bg-paper px-2.5 py-1 text-[11px] font-semibold text-ink-soft hover:text-ink"
        >
          {open ? <X className="size-3" /> : <Plus className="size-3" />}
          {open ? "Cancel" : "Log a drip"}
        </button>
      </div>

      {open ? (
        <form onSubmit={(e) => void submit(e)} className="space-y-2.5 rounded-xl bg-paper p-3">
          <label className="block space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
              Which drip
            </span>
            <select
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full rounded-lg border border-line bg-paper-raised px-2.5 py-2 text-sm text-ink focus:border-teal-500 focus:outline-none"
            >
              {INFUSION_TYPES.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
              Date
            </span>
            <input
              type="date"
              value={date}
              max={todayISO()}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-lg border border-line bg-paper-raised px-2.5 py-2 text-sm text-ink focus:border-teal-500 focus:outline-none"
            />
          </label>
          <label className="block space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
              Where (optional)
            </span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Home, hotel, office"
              className="w-full rounded-lg border border-line bg-paper-raised px-2.5 py-2 text-sm text-ink placeholder:text-ink-faint focus:border-teal-500 focus:outline-none"
            />
          </label>
          <label className="block space-y-1">
            <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
              How you felt (optional)
            </span>
            <textarea
              value={notes}
              rows={2}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Energy the next morning, soreness, sleep"
              className="w-full resize-none rounded-lg border border-line bg-paper-raised px-2.5 py-2 text-sm text-ink placeholder:text-ink-faint focus:border-teal-500 focus:outline-none"
            />
          </label>
          <button
            type="submit"
            disabled={add.isPending}
            className="pressable flex w-full items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3 py-2.5 text-sm font-semibold text-onfill transition-colors hover:bg-teal-500 disabled:opacity-50"
          >
            {add.isPending ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <CalendarPlus className="size-4" />
            )}
            Save to history
          </button>
        </form>
      ) : null}

      {loading ? (
        <div className="flex h-16 items-center justify-center" aria-label="Loading history">
          <Loader2 className="size-4 animate-spin text-teal-700" />
        </div>
      ) : visits.length === 0 ? (
        <p className="text-sm leading-snug text-ink-soft">
          No infusions logged yet. Add one and you'll have a running record of what you had, when,
          and how it felt.
        </p>
      ) : (
        <ul className="space-y-2">
          {visits.map((v) => (
            <li
              key={v.id}
              className="flex items-start gap-2.5 rounded-xl border border-line bg-paper p-3"
            >
              <span className="mt-0.5 flex size-8 flex-none items-center justify-center rounded-lg bg-teal-tint">
                <Syringe className="size-3.5 text-teal-700" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-bold text-ink">{v.drip_name}</span>
                <span className="mt-0.5 flex flex-wrap items-center gap-x-2 font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
                  <span>{formatDate(v.visited_on)}</span>
                  {v.location ? (
                    <span className="inline-flex items-center gap-0.5">
                      <MapPin className="size-2.5" />
                      {v.location}
                    </span>
                  ) : null}
                </span>
                {v.notes ? (
                  <span className="mt-1 block text-xs leading-snug text-ink-soft">{v.notes}</span>
                ) : null}
              </span>
              <button
                type="button"
                aria-label={`Remove ${v.drip_name} from history`}
                onClick={() => {
                  void remove
                    .mutateAsync(v.id)
                    .then(() => toast.success("Removed."))
                    .catch(() => toast.error("Couldn't remove that, try again."));
                }}
                className="pressable flex-none rounded-lg p-1.5 text-ink-faint hover:text-red-500"
              >
                <Trash2 className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}

      <p className="flex items-start gap-1.5 font-mono text-[10px] leading-relaxed tracking-wide text-ink-faint">
        <DropIcon className="mt-0.5 h-2.5 w-2 flex-none" />
        Your log is private to your account and is a personal record, not a medical chart.
      </p>
    </section>
  );
}
