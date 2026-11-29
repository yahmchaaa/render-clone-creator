import { createFileRoute } from "@tanstack/react-router";
import { TabShell } from "@/components/neoviv/chrome";
import { InfusionHistory } from "@/components/neoviv/MemberDashboard";
import { SignInPrompt } from "@/components/neoviv/SignInPrompt";
import { useAuth } from "@/lib/auth";
import { DisclaimerLine } from "@/components/neoviv/DisclaimerLine";

export const Route = createFileRoute("/my-tracker")({
  head: () => ({
    meta: [
      { title: "My Tracker: neoviv" },
      { name: "description", content: "Optional personal infusion history, alongside the free neoviv educational guide." },
      { property: "og:title", content: "My Tracker: neoviv" },
      { property: "og:description", content: "Your optional infusion history." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: MyTracker,
});

function MyTracker() {
  const { user, loading } = useAuth();
  return (
    <TabShell eyebrow="Optional">
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <header className="space-y-1.5">
          <h1 className="font-display text-[42px] font-medium leading-none tracking-[-0.025em] text-ink md:text-5xl">My Tracker</h1>
          <p className="text-sm text-ink-soft">Your personal infusion history.</p>
        </header>
        {loading ? (
          <p className="glass-subtle rounded-[20px] p-5 text-sm text-ink-soft">Loading account…</p>
        ) : user ? (
          <InfusionHistory />
        ) : (
          <SignInPrompt title="Track your infusions" body="My Tracker is free with an account, so your history stays private and follows you across devices." next="/my-tracker" />
        )}
        <DisclaimerLine />
      </div>
    </TabShell>
  );
}
