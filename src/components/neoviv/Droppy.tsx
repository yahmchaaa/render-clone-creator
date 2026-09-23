import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { Link } from "@tanstack/react-router";
import { Droplet, Loader2, Lock, SendHorizontal, X } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import { DropIcon } from "./DropIcon";
import { useMembership } from "@/lib/membership";
import { cn } from "@/lib/utils";

const STARTERS = ["What is BPC-157?", "Which drip after a festival?", "Peptides vs supplements?"];

/** Droppy, the floating AI guide available on every screen. */
export function Droppy() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const membership = useMembership();
  const gated = membership.status === "anonymous" || !membership.isMember;
  const transport = useMemo(() => new DefaultChatTransport({ api: "/api/droppy" }), []);
  const { messages, sendMessage, status, error } = useChat({ transport });
  const busy = status === "submitted" || status === "streaming";
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open]);

  const submit = (text: string) => {
    const value = text.trim();
    if (!value || busy) return;
    setInput("");
    void sendMessage({ text: value });
  };

  return (
    <>
      {open && (
        <section
          aria-label="Droppy assistant"
          className="fixed inset-x-4 bottom-24 z-50 mx-auto flex h-[62dvh] max-h-[540px] w-auto max-w-sm flex-col overflow-hidden rounded-2xl border border-line bg-paper-raised shadow-2xl sm:inset-x-auto sm:right-4 sm:w-full"
        >
          <header className="flex items-center gap-2.5 border-b border-line bg-teal-tint px-4 py-3">
            <span className="flex size-8 items-center justify-center rounded-full bg-paper-raised shadow-sm">
              <DropIcon className="h-4 w-3" />
            </span>
            <div className="flex-1 leading-tight">
              <p className="font-display text-sm font-bold text-ink">Droppy</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
                Your peptide sidekick
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close Droppy"
              className="flex size-8 items-center justify-center rounded-lg text-ink-soft transition-colors hover:bg-paper-raised"
            >
              <X className="size-4" />
            </button>
          </header>

          {gated && (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-teal-tint">
                <Lock className="size-5 text-teal-700" />
              </span>
              <p className="font-display text-base font-bold text-ink">Droppy is for members</p>
              <p className="text-sm leading-snug text-ink-soft">
                Unlimited answers from the AI guide, 30% off your first drip, and member drip
                pricing. Free for 3 days, then $4.99/mo, or $99.99 once for life. Built with
                healthcare pros in mind.
              </p>
              <Link
                to="/membership"
                className="mt-1 flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-semibold text-onfill transition-colors hover:bg-teal-500"
              >
                <DropIcon className="h-3.5 w-3" />
                See membership
              </Link>
            </div>
          )}
          {!gated && (
          <>
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-3.5 py-3">
            {messages.length === 0 && (
              <div className="space-y-3 pt-2">
                <p className="px-1 text-sm leading-snug text-ink-soft">
                  Hey, I'm Droppy. Ask me anything about peptides, infusions, or where to find
                  things in the guide.
                </p>
                <div className="flex flex-wrap gap-1.5 px-1">
                  {STARTERS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => submit(s)}
                      className="rounded-full border border-teal-300/60 bg-teal-tint px-3 py-1.5 text-xs font-medium text-teal-700 transition-colors hover:border-teal-400"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((m) => {
              const text = m.parts
                .filter((p) => p.type === "text")
                .map((p) => p.text)
                .join("");
              if (!text && m.role === "assistant") return null;
              return (
                <div
                  key={m.id}
                  className={cn(
                    "max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-snug",
                    m.role === "user"
                      ? "ml-auto bg-teal-700 text-onfill"
                      : "mr-auto border border-line bg-muted text-ink",
                  )}
                >
                  {m.role === "user" ? (
                    text
                  ) : (
                    <div className="droppy-md">
                      <ReactMarkdown>{text}</ReactMarkdown>
                    </div>
                  )}
                </div>
              );
            })}

            {busy && (
              <p className="mr-auto flex items-center gap-1.5 rounded-2xl border border-line bg-muted px-3.5 py-2.5 text-xs text-ink-faint">
                <Loader2 className="size-3 animate-spin" />
                Droppy is thinking…
              </p>
            )}

            {error && (
              <p className="rounded-xl border border-red-300/60 bg-red-50 px-3.5 py-2.5 text-xs leading-snug text-red-700">
                {error.message || "Droppy hit a snag: try again."}
              </p>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              submit(input);
            }}
            className="flex items-center gap-2 border-t border-line p-2.5"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Droppy…"
              aria-label="Message Droppy"
              className="w-full rounded-xl border border-line bg-paper px-3.5 py-2.5 text-sm text-ink outline-none placeholder:text-ink-faint focus:border-teal-400"
            />
            <button
              type="submit"
              disabled={busy || !input.trim()}
              aria-label="Send message"
              className="flex size-10 flex-none items-center justify-center rounded-xl bg-teal-700 text-onfill transition-colors hover:bg-teal-500 disabled:opacity-40"
            >
              <SendHorizontal className="size-4" />
            </button>
          </form>
          </>
          )}
        </section>
      )}

      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Ask Droppy"
          aria-expanded={false}
          className="fixed bottom-24 right-4 z-50 flex size-13 items-center justify-center rounded-full bg-coral-500 p-3 shadow-lg transition-all hover:scale-105 hover:bg-coral-700 active:scale-95"
        >
          <span className="animate-bob flex">
            <Droplet className="size-5 text-onfill" />
          </span>
        </button>
      )}
    </>
  );
}
