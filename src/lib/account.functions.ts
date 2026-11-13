import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/**
 * Permanently deletes the signed-in user's account. App Store guideline
 * 5.1.1(v) requires in-app account deletion wherever account creation is
 * offered. The subscriptions row cascades with the auth user; saved profiles
 * live in device storage and are never uploaded.
 */
export const deleteAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error: recordsError } = await supabaseAdmin.from("tracker_entries").delete().eq("user_id", context.userId);
    if (recordsError) throw new Error("Couldn't remove your records. Your account has not been deleted.");
    const { error } = await supabaseAdmin.auth.admin.deleteUser(context.userId);
    if (error) {
      throw new Error("Couldn't delete your account: try again in a moment.");
    }
    return { ok: true };
  });
