import { createFileRoute } from "@tanstack/react-router";
import { createClient } from "@supabase/supabase-js";
import type { StripeEnv, createStripeClient } from "@/lib/stripe.server";
import { verifyWebhook } from "@/lib/stripe.server";
import { PRICE_MEMBER_LIFETIME } from "@/lib/billing";

// Defer client construction until first use so env var availability is not
// assumed at module load time.
let _supabase: ReturnType<typeof createClient> | null = null;
function getSupabase() {
  if (!_supabase) {
    _supabase = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
    );
  }
  return _supabase;
}

async function getStripe(env: StripeEnv) {
  // Local import keeps the gateway client out of module scope.
  const mod = (await import("@/lib/stripe.server")) as {
    createStripeClient: typeof createStripeClient;
  };
  return mod.createStripeClient(env);
}

function isoFromUnix(seconds: number | null | undefined): string | null {
  return seconds ? new Date(seconds * 1000).toISOString() : null;
}

/** Keep the single per-user row current: latest subscription wins. */
async function upsertSubscription(subscription: any, env: StripeEnv) {
  const userId = subscription.metadata?.userId;
  if (!userId) {
    console.error("No userId in subscription metadata");
    return;
  }

  const item = subscription.items?.data?.[0];
  const priceId =
    item?.price?.lookup_key || item?.price?.metadata?.lovable_external_id || item?.price?.id;
  const periodStart = item?.current_period_start ?? subscription.current_period_start;
  const periodEnd = item?.current_period_end ?? subscription.current_period_end;

  await getSupabase()
    .from("subscriptions")
    .upsert(
      {
        user_id: userId,
        plan: "monthly",
        provider: "stripe",
        provider_customer_id: subscription.customer,
        provider_subscription_id: subscription.id,
        price_id: priceId ?? null,
        status: subscription.status,
        trial_ends_at: isoFromUnix(subscription.trial_end),
        current_period_end: isoFromUnix(periodEnd),
        cancel_at_period_end: subscription.cancel_at_period_end || false,
        environment: env,
      },
      { onConflict: "user_id" },
    );
}

async function markSubscriptionCanceled(subscription: any, env: StripeEnv) {
  // Match on the subscription id only: if the user has since upgraded
  // (row now tracks a newer object), the canceled one must not clobber it.
  await getSupabase()
    .from("subscriptions")
    .update({ status: "canceled", cancel_at_period_end: false })
    .eq("provider_subscription_id", subscription.id)
    .eq("environment", env);
}

/** Lifetime unlock: one-time payment grants member access forever. */
async function fulfillLifetime(session: any, env: StripeEnv) {
  const userId = session.metadata?.userId;
  if (!userId) {
    console.error("Lifetime checkout without userId metadata");
    return;
  }
  const stripe = await getStripe(env);
  const items = await stripe.checkout.sessions.listLineItems(session.id, { limit: 5 });
  const lookupKey = items.data?.[0]?.price?.lookup_key;
  if (lookupKey !== PRICE_MEMBER_LIFETIME) return;

  await getSupabase()
    .from("subscriptions")
    .upsert(
      {
        user_id: userId,
        plan: "lifetime",
        provider: "stripe",
        provider_customer_id: session.customer,
        provider_subscription_id: session.id,
        price_id: PRICE_MEMBER_LIFETIME,
        status: "active",
        trial_ends_at: null,
        // Never expires: entitlement logic treats lifetime by plan.
        current_period_end: null,
        cancel_at_period_end: false,
        environment: env,
      },
      { onConflict: "user_id" },
    );

  // Upgrade rule: a monthly member buying lifetime replaces their monthly
  // plan. Cancel the old subscription immediately so they aren't billed
  // again; access continues under the lifetime row above.
  if (session.customer) {
    const active = await stripe.subscriptions.list({
      customer: session.customer,
      status: "active",
      limit: 10,
    });
    for (const sub of active.data) {
      if (sub.metadata?.userId === userId) {
        await stripe.subscriptions.cancel(sub.id, { invoice_now: false, prorate: false });
      }
    }
  }
}

async function handleWebhook(req: Request, env: StripeEnv) {
  const event = await verifyWebhook(req, env);

  switch (event.type) {
    case "customer.subscription.created":
      await upsertSubscription(event.data.object, env);
      break;
    case "customer.subscription.updated":
      await upsertSubscription(event.data.object, env);
      break;
    case "customer.subscription.deleted":
      await markSubscriptionCanceled(event.data.object, env);
      break;
    case "checkout.session.completed": {
      const session = event.data.object;
      // "unpaid" means a delayed payment method is still settling; card
      // payments and zero-total checkouts are final here.
      if (session.payment_status !== "unpaid" && session.mode === "payment") {
        await fulfillLifetime(session, env);
      }
      break;
    }
    default:
      console.log("Unhandled event:", event.type);
  }
}

export const Route = createFileRoute("/api/public/payments/webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const rawEnv = new URL(request.url).searchParams.get("env");
        if (rawEnv !== "sandbox" && rawEnv !== "live") {
          console.error("Webhook received with invalid env parameter:", rawEnv);
          return Response.json({ received: true, ignored: "invalid env" });
        }
        const env: StripeEnv = rawEnv;
        try {
          await handleWebhook(request, env);
          return Response.json({ received: true });
        } catch (e) {
          console.error("Webhook error:", e);
          return new Response("Webhook error", { status: 400 });
        }
      },
    },
  },
});
