import { createFileRoute } from "@tanstack/react-router";
import { DetailShell, Eyebrow } from "@/components/neoviv/chrome";
import { SUPPORT_EMAIL } from "@/lib/data";

const SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: "Contact us",
    body: [
      `Email ${SUPPORT_EMAIL} and we'll reply within 2 business days.`,
    ],
  },
  {
    heading: "Account and sign-in",
    body: [
      "Forgot your password? On the sign-in screen tap Forgot password and we'll email you a reset link.",
      "To delete your account, open Settings, scroll to Account, and tap Delete account. This permanently removes your sign-in and account-linked records.",
    ],
  },
  {
    heading: "Saved profiles and tracker",
    body: [
      "Favorites and your infusion history sync to your account when you're signed in. You can delete any history entry from My Tracker.",
    ],
  },
  {
    heading: "About the content",
    body: [
      "neoviv is an educational field guide. It is not medical advice, and many peptides covered are research compounds that are not FDA-approved. Talk to a licensed clinician before starting any treatment.",
      "Spotted an error in a profile? Email us with the page name and we'll review it.",
    ],
  },
];

export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [
      { title: "Support: neoviv" },
      {
        name: "description",
        content: "Get help with neoviv: contact, account, sign-in, and deleting your data.",
      },
    ],
  }),
  component: Support,
});

function Support() {
  return (
    <DetailShell label="Support">
      <div className="mx-auto w-full max-w-2xl space-y-7 pt-2">
        <header className="space-y-2">
          <Eyebrow>neoviv help</Eyebrow>
          <h1 className="font-display text-5xl font-medium leading-none tracking-[-0.03em] text-ink">
            Support
          </h1>
        </header>

        {SECTIONS.map((s) => (
          <section key={s.heading} className="space-y-2">
            <Eyebrow>{s.heading}</Eyebrow>
            <div className="glass-card space-y-2.5 rounded-[20px] p-5">
              {s.body.map((p) => (
                <p key={p.slice(0, 32)} className="text-sm leading-relaxed text-ink-soft">
                  {p}
                </p>
              ))}
            </div>
          </section>
        ))}

        <p className="text-center font-mono text-[11px] leading-relaxed tracking-wide text-ink-faint">
          Educational reference only, not medical advice.
        </p>
      </div>
    </DetailShell>
  );
}
