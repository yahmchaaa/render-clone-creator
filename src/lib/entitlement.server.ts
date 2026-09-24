import { createClient } from "@supabase/supabase-js";
import { isEntitledRow, type EntitlementRow } from "@/lib/billing";

type PaymentsEnv = "sandbox" | "live";

/** Which payments environment this build talks to (test vs live). */
export function paymentsEnvironment(): PaymentsEnv | null {
  const token =
    (import.meta.env["VITE_PAYMENTS_CLIENT_TOKEN"] as string | undefined) ??
    process.env["VITE_PAYMENTS_CLIENT_TOKEN"];
  if (token?.startsWith("pk_test_")) return "sandbox";
  if (token?.startsWith("pk_live_")) return "live";
  return null;
}

interface Verified {
  userId: string;
}

/**
 * Verifies the caller is a signed-in member before granting member-only
 * server access (Droppy). Reads the bearer token, resolves the auth user,
 * then checks the subscription record with the service role.
 */
export async function verifyEntitled(request: Request): Promise<Verified | null> {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader?.startsWith("Bearer ")) return null;
  const token = authHeader.slice("Bearer ".length);

  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return null;

  // sb_ keys are opaque; send apikey, not a bearer of the key itself.
  const shimFetch: typeof fetch = (input, init) => {
    const headers = new Headers(
      init?.headers ?? (input instanceof Request ? input.headers : undefined),
    );
    if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) {
      headers.delete("Authorization");
    }
    headers.set("apikey", key);
    return fetch(input, { ...init, headers });
  };

  const publicClient = createClient(url, key, {
    auth: { persistSession: false },
    global: { fetch: shimFetch },
  });
  const { data: userData, error } = await publicClient.auth.getUser(token);
  if (error || !userData.user) return null;
  const userId = userData.user.id;

  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const env = paymentsEnvironment();
  let query = supabaseAdmin
    .from("subscriptions")
    .select("plan,status,trial_ends_at,current_period_end");
  // Unknown env (misconfigured build): check across both rather than
  // failing open or closed on a technicality.
  if (env) query = query.eq("environment", env);
  const { data: row } = await query.eq("user_id", userId).maybeSingle<EntitlementRow>();

  return row && isEntitledRow(row) ? { userId } : null;
}
