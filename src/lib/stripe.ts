import { loadStripe, Stripe } from "@stripe/stripe-js";

// Declared locally so this client module has no server-tree imports.
// Values pass through server-function inputs without issue.
type StripeEnv = "sandbox" | "live";

const clientToken = import.meta.env["VITE_PAYMENTS_CLIENT_TOKEN"];

// Derive environment from the token PREFIX, not its mere presence.
function deriveEnvironment(): StripeEnv | null {
  if (clientToken?.startsWith("pk_test_")) return "sandbox";
  if (clientToken?.startsWith("pk_live_")) return "live";
  return null;
}

function paymentsEnvironment(): StripeEnv {
  const env = deriveEnvironment();
  if (!env) {
    throw new Error(
      "Payments aren't set up for this build yet. Complete go-live in the payments dashboard to enable checkout.",
    );
  }
  return env;
}

/** Safe for hooks that run on every page: returns null instead of throwing. */
export function currentEnvironment(): StripeEnv | null {
  return deriveEnvironment();
}

export function getStripeEnvironment(): StripeEnv {
  return paymentsEnvironment();
}

export function getStripe(): Promise<Stripe | null> {
  const env = paymentsEnvironment();
  if (!stripePromise) {
    stripePromise = loadStripe(clientToken as string);
  }
  return stripePromise;
}

let stripePromise: Promise<Stripe | null> | null = null;
