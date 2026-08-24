import { createServerFn } from "@tanstack/react-start";

/**
 * Starts the membership checkout. Wired to the payments provider in a
 * follow-up step — until then it reports that checkout isn't live yet.
 */
export const createCheckoutSession = createServerFn({ method: "POST" }).handler(
  async () => {
    throw new Error("Checkout isn't switched on yet — check back shortly.");
  },
);
