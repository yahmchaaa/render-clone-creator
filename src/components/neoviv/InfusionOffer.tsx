import { ArrowUpRight, BadgePercent, Mail, MessageCircle } from "lucide-react";
import { NEOVIV_URL } from "@/lib/data";

/**
 * 30%-off first-infusion offer. Signup happens on neoviv.app (text or
 * newsletter) — this card only promotes and links out.
 */
export function InfusionOffer() {
  return (
    <section
      aria-labelledby="first-drip-offer"
      className="space-y-3 rounded-2xl border border-teal-300/60 bg-teal-tint p-4"
    >
      <div className="flex items-center gap-1.5 font-display text-lg font-bold tracking-tight text-ink">
        <BadgePercent className="size-4 text-teal-700" />
        <span id="first-drip-offer">30% off your first drip</span>
      </div>
      <p className="text-sm leading-snug text-ink-soft">
        Text us or join the NeoViv newsletter and get 30% off your first
        infusion. Mention code{" "}
        <span className="font-mono text-xs font-semibold tracking-wide text-teal-700">
          NEODROP30
        </span>{" "}
        when you book on neoviv.app.
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href="sms:+13054843007?&body=NEODROP30"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-teal-700 px-3 py-3 text-sm font-semibold text-paper-raised transition-colors hover:bg-teal-500"
        >
          <MessageCircle className="size-4" />
          Text us
        </a>
        <a
          href={NEOVIV_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 rounded-xl border border-teal-700/40 bg-paper-raised px-3 py-3 text-sm font-semibold text-teal-700 transition-colors hover:border-teal-700"
        >
          <Mail className="size-4" />
          Newsletter
          <ArrowUpRight className="size-3.5" />
        </a>
      </div>
      <p className="text-center font-mono text-[10px] tracking-wide text-ink-faint">
        New clients · one per person · redeem on neoviv.app
      </p>
    </section>
  );
}
