import { Link } from "@tanstack/react-router";
import { BellPlus, BellRing, Bookmark, CalendarPlus, Loader2, MapPin, Plus, Syringe, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { Eyebrow } from "./chrome";
import { DropIcon } from "./DropIcon";
import { DailyDrop } from "./DailyDrop";
import { INFUSION_TYPES, PEPTIDES } from "@/lib/data";
import { useSaved } from "@/lib/saved";
import { useInfusionVisits } from "@/lib/visits";
import { Pagination } from "./Pagination";
import { usePageWindow } from "@/hooks/use-page-window";
import {
  cancelReminder,
  getPendingReminders,
  infusionReminderBody,
  isNativeApp,
  scheduleReminder,
  type PendingReminder,
} from "@/lib/native";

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

function toDateTimeLocal(date: Date): string {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}

function defaultReminderTime(): string {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  date.setHours(date.getHours() + 1, 0, 0, 0);
  return toDateTimeLocal(date);
}

function formatReminderDate(date: Date | null): string {
  if (!date || Number.isNaN(date.getTime())) return "Scheduled time unavailable";
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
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
      className="glass-card space-y-3 rounded-[22px] p-5"
    >
      <div className="flex items-center justify-between gap-2">
        <Eyebrow>Saved profiles</Eyebrow>
        <span className="text-xs text-ink-faint">{peptides.length}</span>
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
                <Bookmark className="size-3.5 flex-none text-teal-400" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-ink">{p.name}</span>
                  <span className="block truncate text-xs text-ink-faint">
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
        className="inline-flex items-center gap-1 text-xs font-semibold text-teal-400 underline underline-offset-2"
      >
        Open all bookmarks
      </Link>
    </section>
  );
}

export function InfusionHistory() {
  const { visits, loading, add, remove } = useInfusionVisits();
  const { visible, page, pages, setPage } = usePageWindow(visits, String(visits.length));
  const [open, setOpen] = useState(false);
  const [slug, setSlug] = useState(INFUSION_TYPES[0]?.slug ?? "");
  const [date, setDate] = useState(todayISO());
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");
  const native = isNativeApp();
  const [pendingReminders, setPendingReminders] = useState<PendingReminder[]>([]);
  const [reminderDrip, setReminderDrip] = useState<string | null>(null);
  const [reminderAt, setReminderAt] = useState(defaultReminderTime);
  const [scheduling, setScheduling] = useState(false);

  const refreshReminders = useCallback(async () => {
    if (!native) return;
    try {
      setPendingReminders(await getPendingReminders());
    } catch {
      toast.error("Couldn't load pending reminders.");
    }
  }, [native]);

  useEffect(() => {
    void refreshReminders();
  }, [refreshReminders]);

  const openReminder = (dripName: string) => {
    setReminderDrip(dripName);
    setReminderAt(defaultReminderTime());
  };

  const submitReminder = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!reminderDrip) return;
    setScheduling(true);
    try {
      const date = new Date(reminderAt);
      await scheduleReminder("Infusion reminder", infusionReminderBody(reminderDrip), date);
      toast.success("Reminder scheduled.", { description: formatReminderDate(date) });
      setReminderDrip(null);
      await refreshReminders();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Couldn't schedule that reminder.");
    } finally {
      setScheduling(false);
    }
  };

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
      if (native) openReminder(drip.name);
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
      className="glass-card space-y-3 rounded-[22px] p-5"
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
            <span className="text-xs text-ink-faint">
              Which drip
            </span>
            <select
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="premium-input w-full rounded-xl px-3 py-2.5 text-sm text-ink focus:outline-none"
            >
              {INFUSION_TYPES.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-xs text-ink-faint">
              Date
            </span>
            <input
              type="date"
              value={date}
              max={todayISO()}
              onChange={(e) => setDate(e.target.value)}
              className="premium-input w-full rounded-xl px-3 py-2.5 text-sm text-ink focus:outline-none"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs text-ink-faint">
              Where (optional)
            </span>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Home, hotel, office"
              className="premium-input w-full rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-xs text-ink-faint">
              How you felt (optional)
            </span>
            <textarea
              value={notes}
              rows={2}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Energy the next morning, soreness, sleep"
              className="premium-input w-full resize-none rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:outline-none"
            />
          </label>
          <button
            type="submit"
            disabled={add.isPending}
            className="pressable flex w-full items-center justify-center gap-1.5 rounded-2xl bg-teal-500 px-3 py-3 text-sm font-semibold text-onfill transition-colors hover:bg-teal-400 disabled:opacity-50"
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

      {native && reminderDrip ? (
        <form onSubmit={(event) => void submitReminder(event)} className="space-y-2.5 rounded-xl border border-teal-400/25 bg-teal-tint/40 p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-sm font-semibold text-ink">
              <BellPlus className="size-4 text-teal-400" />
              Remind me about {reminderDrip}
            </span>
            <button type="button" onClick={() => setReminderDrip(null)} aria-label="Close reminder picker" className="pressable rounded-lg p-1 text-ink-faint hover:text-ink">
              <X className="size-4" />
            </button>
          </div>
          <label className="block space-y-1">
            <span className="text-xs text-ink-faint">Date and time</span>
            <input
              type="datetime-local"
              required
              value={reminderAt}
              min={toDateTimeLocal(new Date())}
              onChange={(event) => setReminderAt(event.target.value)}
              className="premium-input w-full rounded-xl px-3 py-2.5 text-sm text-ink focus:outline-none"
            />
          </label>
          <button
            type="submit"
            disabled={scheduling}
            className="pressable flex w-full items-center justify-center gap-1.5 rounded-xl bg-teal-500 px-3 py-2.5 text-sm font-semibold text-onfill hover:bg-teal-400 disabled:opacity-50"
          >
            {scheduling ? <Loader2 className="size-4 animate-spin" /> : <BellRing className="size-4" />}
            Schedule reminder
          </button>
        </form>
      ) : null}

      {native ? (
        <div className="space-y-2 rounded-xl border border-line bg-paper p-3.5">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 text-xs font-semibold text-ink">
              <BellRing className="size-3.5 text-teal-400" />
              Pending reminders
            </span>
            <span className="text-xs text-ink-faint">{pendingReminders.length}</span>
          </div>
          {pendingReminders.length === 0 ? (
            <p className="text-xs leading-snug text-ink-faint">No reminders scheduled.</p>
          ) : (
            <ul className="space-y-2">
              {pendingReminders.map((reminder) => (
                <li key={reminder.id} className="flex items-start gap-2 border-t border-line/60 pt-2 first:border-t-0 first:pt-0">
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs leading-snug text-ink-soft">{reminder.body}</span>
                    <span className="mt-0.5 block text-[11px] text-ink-faint">{formatReminderDate(reminder.date)}</span>
                  </span>
                  <button
                    type="button"
                    aria-label={`Cancel reminder: ${reminder.body}`}
                    onClick={() => {
                      void cancelReminder(reminder.id)
                        .then(async () => {
                          toast.success("Reminder cancelled.");
                          await refreshReminders();
                        })
                        .catch(() => toast.error("Couldn't cancel that reminder."));
                    }}
                    className="pressable flex-none rounded-lg p-1.5 text-ink-faint hover:bg-destructive-tint hover:text-destructive"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}

      {loading ? (
        <div className="flex h-16 items-center justify-center" aria-label="Loading history">
          <Loader2 className="size-4 animate-spin text-teal-400" />
        </div>
      ) : visits.length === 0 ? (
        <p className="text-sm leading-snug text-ink-soft">
          No infusions logged yet. Add one and you'll have a running record of what you had, when,
          and how it felt.
        </p>
      ) : (
        <ul className="space-y-2">
          {visible.map((v) => (
            <li
              key={v.id}
              className="flex items-start gap-2.5 rounded-xl border border-line bg-paper p-3"
            >
              <span className="mt-0.5 flex size-8 flex-none items-center justify-center rounded-lg bg-teal-tint">
                <Syringe className="size-3.5 text-teal-400" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-semibold text-ink">{v.drip_name}</span>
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
              <span className="flex flex-none items-center gap-0.5">
                {native ? (
                  <button
                    type="button"
                    aria-label={`Remind me about ${v.drip_name}`}
                    onClick={() => openReminder(v.drip_name)}
                    className="pressable rounded-lg p-1.5 text-ink-faint hover:bg-teal-tint hover:text-teal-400"
                  >
                    <BellPlus className="size-3.5" />
                  </button>
                ) : null}
                <button
                  type="button"
                  aria-label={`Remove ${v.drip_name} from history`}
                  onClick={() => {
                    void remove
                      .mutateAsync(v.id)
                      .then(() => toast.success("Removed."))
                      .catch(() => toast.error("Couldn't remove that, try again."));
                  }}
                  className="pressable rounded-lg p-1.5 text-ink-faint hover:bg-destructive-tint hover:text-destructive"
                >
                  <Trash2 className="size-3.5" />
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}

      {!loading && <Pagination page={page} pages={pages} onChange={setPage} />}

      <p className="flex items-start gap-1.5 text-xs leading-relaxed text-ink-faint">
        <DropIcon className="mt-0.5 h-2.5 w-2 flex-none" />
        Your log is private to your account and is a personal record, not a medical chart.
      </p>
    </section>
  );
}
