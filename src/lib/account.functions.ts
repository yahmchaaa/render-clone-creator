import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

/**
 * Permanently deletes the signed-in user's account. App Store guideline
 * 5.1.1(v) requires in-app account deletion wherever account creation is
 * offered. Removes every per-user row first, then the auth user.
 */
export const deleteAccount = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const uid = context.userId;
    const results = await Promise.all([
      supabaseAdmin.from("tracker_entries").delete().eq("user_id", uid),
      supabaseAdmin.from("saved_peptides").delete().eq("user_id", uid),
      supabaseAdmin.from("infusion_visits").delete().eq("user_id", uid),
      supabaseAdmin.from("newsletter_subscribers").delete().eq("user_id", uid),
      supabaseAdmin.from("subscriptions").delete().eq("user_id", uid),
      supabaseAdmin.from("profiles").delete().eq("id", uid),
    ]);
    if (results.some((r) => r.error)) throw new Error("Couldn't remove your records. Your account has not been deleted.");
    const { error } = await supabaseAdmin.auth.admin.deleteUser(context.userId);
    if (error) {
      throw new Error("Couldn't delete your account: try again in a moment.");
    }
    return { ok: true };
  });
