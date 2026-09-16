import { BellRing, Check, Loader2, Mail } from "lucide-react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Eyebrow } from "./chrome";
import { DropIcon } from "./DropIcon";
import { factForDate } from "@/lib/facts";
import { NEOVIV_URL } from "@/lib/data";
import { useAuth } from "@/lib/auth";
import { useNewsletter } from "@/lib/newsletter";

/**
 * The Daily Drop: today's peptide or infusion fact, plus signup for the same
 * fact by email every morning. Educational only, never a sales pitch.
 */
export function DailyDrop({ compact = false }: { compact?: boolean }) {
  const fact = useMemo(() => factForDate(), []);
  const { user } = useAuth();
  const { subscription, isSubscribed, subscribe, setStatus } = useNewsletter();
  const [email, setEmail] = useState("");

  const join = async (event: React.FormEvent) => {
    event.preventDefault();
    const address = email || user?.email || "";
    try {
      const { alreadySubscribed } = await subscribe.mutateAsync({ email: address });
      toast.success(
        alreadySubscribed
          ? "You're already on the list. A fact lands every morning."
          : "You're in. Your first fact arrives tomorrow morning.",
      );
      setEmail("");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Couldn't sign you up, try again.");
    }
  };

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
        <div className="border-t border-line pt-3">
          {isSubscribed ? (
            <div className="space-y-2">
              <p className="flex items-center gap-1.5 text-sm font-semibold text-ink">
                <Check className="size-4 text-teal-700" />
                Daily facts are on
              </p>
              <p className="text-xs leading-snug text-ink-soft">
                Going to {subscription?.email}. One fact each morning about peptides, infusions, and
                what NeoViv actually does at {NEOVIV_URL.replace("https://", "")}.
              </p>
              <button
                type="button"
                onClick={() => {
                  void setStatus
                    .mutateAsync("paused")
                    .then(() => toast.success("Daily facts paused."))
                    .catch(() => toast.error("Couldn't pause, try again."));
                }}
                className="pressable text-xs font-semibold text-ink-faint underline underline-offset-2 hover:text-ink"
              >
                Pause daily facts
              </button>
            </div>
          ) : subscription?.status === "paused" ? (
            <button
              type="button"
              onClick={() => {
                void setStatus
                  .mutateAsync("subscribed")
                  .then(() => toast.success("Daily facts back on."))
                  .catch(() => toast.error("Couldn't resume, try again."));
              }}
              className="pressable flex w-full items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-onfill transition-colors hover:bg-teal-500"
            >
              <BellRing className="size-4" />
              Turn daily facts back on
            </button>
          ) : (
            <form onSubmit={(e) => void join(e)} className="space-y-2">
              <p className="text-xs leading-snug text-ink-soft">
                Get one fact like this every morning: peptides, infusion ingredients, and how NeoViv
                works. Free, and you can stop anytime.
              </p>
              <div className="flex gap-2">
                <label className="sr-only" htmlFor="daily-drop-email">
                  Email address
                </label>
                <input
                  id="daily-drop-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  required
                  placeholder={user?.email ?? "you@email.com"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="min-w-0 flex-1 rounded-xl border border-line bg-paper px-3 py-2.5 text-sm text-ink placeholder:text-ink-faint focus:border-teal-500 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={subscribe.isPending}
                  className="pressable flex flex-none items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3.5 py-2.5 text-sm font-semibold text-onfill transition-colors hover:bg-teal-500 disabled:opacity-50"
                >
                  {subscribe.isPending ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <Mail className="size-4" />
                  )}
                  Join
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </section>
  );
}
