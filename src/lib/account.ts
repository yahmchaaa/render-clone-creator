import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./auth";

/**
 * Makes sure a signed-in person has the two rows the app expects: a profile and
 * a membership record. Both are per-user and protected by row-level security,
 * so this is safe to run from the browser on every sign-in. Existing rows are
 * left untouched (`ignoreDuplicates`), so nothing is overwritten.
 */
export async function ensureAccountRecords(userId: string, displayName: string | null) {
  await supabase
    .from("profiles")
    .upsert({ id: userId, display_name: displayName }, { onConflict: "id", ignoreDuplicates: true });
  await supabase
    .from("subscriptions")
    .upsert({ user_id: userId }, { onConflict: "user_id", ignoreDuplicates: true });
}

/** Runs the account bootstrap once per signed-in session. */
export function useAccountBootstrap() {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const name =
    (user?.user_metadata?.["full_name"] as string | undefined) ?? user?.email?.split("@")[0] ?? null;

  useEffect(() => {
    if (!userId) return;
    void ensureAccountRecords(userId, name ?? null);
  }, [userId, name]);
}
