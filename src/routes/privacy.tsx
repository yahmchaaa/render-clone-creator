import { createFileRoute } from "@tanstack/react-router";
import { DetailShell, Eyebrow } from "@/components/neoviv/chrome";
import { NEOVIV_URL, SUPPORT_EMAIL } from "@/lib/data";

const LAST_UPDATED = "August 24, 2026";

const SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: "What neoviv is",
    body: [
      "neoviv is an educational field guide to peptides and IV infusions, published by NeoViv. It is a reference app — it does not provide medical advice, diagnosis, or treatment, and it never asks you to enter health information.",
    ],
  },
  {
    heading: "What we collect",
    body: [
      "Account email and password (if you create an account) — used only to sign you in. You can also sign in with Google; we receive your name and email from Google and nothing else.",
      "Membership status — once paid membership launches, we store your subscription state (trial, active, canceled) so the app knows which deals to show you. Payment details are handled by our payments provider and never touch our servers.",
      "Saved profiles — your bookmarked peptides live in your device's local storage only. They are never uploaded to us.",
      "Droppy conversations — messages you send to Droppy are processed by our AI provider to generate an answer. Don't share personal or health details with Droppy; conversations aren't used to build a profile about you.",
    ],
  },
  {
    heading: "What we never do",
    body: [
      "We don't sell your data, share it with advertisers, or run third-party ad tracking.",
      "We don't collect health records, symptoms, or medical history — the app has nowhere to enter them, by design.",
      "We don't send marketing email unless you explicitly join the Drop newsletter.",
    ],
  },
  {
    heading: "Third-party services",
    body: [
      "We rely on a small number of processors to run the app: cloud hosting and authentication (to keep your account working), an AI provider (to power Droppy), and — once billing launches — a payments provider for membership checkout. Each processes only what's needed to provide its service.",
    ],
  },
  {
    heading: "Deleting your account and data",
    body: [
      "You can delete your account at any time, right in the app: open the Membership screen, scroll to Account, and tap Delete account. This permanently removes your sign-in and membership record.",
      `Prefer email? Write to ${SUPPORT_EMAIL} from your account address and we'll delete it for you.`,
    ],
  },
  {
    heading: "Changes to this policy",
    body: [
      "If we change how we handle data, we'll update this page and refresh the date above. Material changes will be flagged in the app before they take effect.",
    ],
  },
  {
    heading: "Contact",
    body: [
      `Questions about privacy or your data: ${SUPPORT_EMAIL}. For IV therapy services and bookings, see ${NEOVIV_URL}.`,
    ],
  },
];

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy policy — neoviv" },
      {
        name: "description",
        content:
          "How neoviv handles your data: what we collect, what we never do, and how to delete your account.",
      },
      { property: "og:title", content: "Privacy policy — neoviv" },
      {
        property: "og:description",
        content:
          "How neoviv handles your data: what we collect, what we never do, and how to delete your account.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <DetailShell label="Legal">
      <div className="space-y-6 pt-2">
        <header className="space-y-2">
          <Eyebrow>neoviv legal</Eyebrow>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">
            Privacy policy
          </h1>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">
            Last updated {LAST_UPDATED}
          </p>
        </header>

        {SECTIONS.map((s) => (
          <section
            key={s.heading}
            aria-labelledby={`privacy-${s.heading.toLowerCase().replaceAll(" ", "-")}`}
            className="space-y-2"
          >
            <Eyebrow>
              <span
                id={`privacy-${s.heading.toLowerCase().replaceAll(" ", "-")}`}
              >
                {s.heading}
              </span>
            </Eyebrow>
            <div className="space-y-2 rounded-2xl border border-line bg-paper-raised p-4 shadow-sm">
              {s.body.map((p) => (
                <p key={p.slice(0, 32)} className="text-sm leading-relaxed text-ink-soft">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}

        <p className="text-center font-mono text-[11px] leading-relaxed tracking-wide text-ink-faint">
          Educational reference only — not medical advice.
        </p>
      </div>
    </DetailShell>
  );
}
