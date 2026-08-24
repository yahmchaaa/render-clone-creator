import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";
import { DropIcon } from "./DropIcon";

/**
 * Paywall card shown in place of member-only content. The single
 * conversion surface for locked sections — keep it calm, not pushy.
 */
export function MemberGate({
  title,
  blurb,
}: {
  title: string;
  blurb?: string;
}) {
  return (
    <div className="space-y-3 rounded-2xl border border-teal-300/60 bg-teal-tint p-5 text-center shadow-sm">
      <span className="mx-auto flex size-10 items-center justify-center rounded-full bg-paper-raised shadow-sm">
        <Lock className="size-4 text-teal-700" />
      </span>
      <p className="font-display text-lg font-bold tracking-tight text-ink">
        {title}
      </p>
      <p className="text-sm leading-snug text-ink-soft">
        {blurb ??
          "Members get 30% off their first drip, member-only pricing, and the Drop newsletter."}
      </p>
      <Link
        to="/membership"
        className="flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-paper-raised transition-colors hover:bg-teal-500"
      >
        <DropIcon className="h-3.5 w-3" />
        Try 3 days free
      </Link>
      <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-faint">
        then $4.99/mo · cancel anytime
      </p>
    </div>
  );
}
