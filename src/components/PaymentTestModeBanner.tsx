const clientToken = import.meta.env["VITE_PAYMENTS_CLIENT_TOKEN"];

/**
 * Renders nothing once real payments are live. Shows a test-mode note in
 * the preview and a go-live notice if payments aren't configured.
 */
export function PaymentTestModeBanner() {
  if (!clientToken) {
    return (
      <div className="rounded-xl border border-red-300/60 bg-red-50 px-4 py-2.5 text-center text-xs font-medium text-red-700">
        Real payments aren't switched on for this build yet: finish go-live in the payments
        dashboard to accept money.
      </div>
    );
  }
  if (clientToken.startsWith("pk_test_")) {
    return (
      <div className="rounded-xl border border-coral-300/60 bg-coral-500/10 px-4 py-2.5 text-center text-xs font-medium text-ink-soft">
        Test mode: purchases in this preview use test payments, no real money moves.{" "}
        <a
          href="https://docs.lovable.dev/features/payments#test-and-live-environments"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2"
        >
          Read more
        </a>
      </div>
    );
  }
  return null;
}
