import { createFileRoute, Link } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect } from "react";
import { BadgeCheck } from "lucide-react";
import { DetailShell, Eyebrow } from "@/components/neoviv/chrome";

export const Route = createFileRoute("/checkout/return")({
  head: () => ({
    meta: [
      { title: "Checkout complete: neoviv" },
      {
        name: "description",
        content: "Your neoviv membership purchase went through.",
      },
      { property: "og:title", content: "Checkout complete: neoviv" },
      { property: "og:description", content: "Your neoviv membership purchase went through." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  // session_id is substituted server-side by Stripe from its template.
  validateSearch: (search: Record<string, unknown>): { session_id?: string | undefined } => ({
    session_id: typeof search["session_id"] === "string" ? search["session_id"] : undefined,
  }),
  component: CheckoutReturn,
});

function CheckoutReturn() {
  const { session_id: sessionId } = Route.useSearch();
  const queryClient = useQueryClient();

  // Membership state just changed on the backend; refetch it.
  useEffect(() => {
    if (sessionId) void queryClient.invalidateQueries({ queryKey: ["subscription"] });
  }, [sessionId, queryClient]);

  return (
    <DetailShell label="Checkout">
      <div className="space-y-4 pt-4 text-center">
        <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-teal-tint">
          <BadgeCheck className="size-6 text-teal-700" />
        </span>
        <Eyebrow>
          <span>{sessionId ? "Payment received" : "Back from checkout"}</span>
        </Eyebrow>
        <h1 className="font-display text-2xl font-bold tracking-tight text-ink">
          {sessionId ? "You're all set" : "Checkout closed"}
        </h1>
        <p className="text-sm leading-relaxed text-ink-soft">
          {sessionId
            ? "Your membership is active: Droppy and the member deals are unlocked."
            : "No payment was completed. You can pick a plan on the membership page whenever you're ready."}
        </p>
        <Link
          to="/membership"
          className="flex items-center justify-center rounded-xl bg-teal-700 px-4 py-3 text-sm font-semibold text-onfill transition-colors hover:bg-teal-500"
        >
          Back to membership
        </Link>
      </div>
    </DetailShell>
  );
}
