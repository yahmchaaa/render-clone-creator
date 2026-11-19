import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./auth";

interface SubscriberRow {
  id: string;
  email: string;
  status: string;
  last_sent_on: string | null;
}

/** Postgres unique violation: the address is already on the list. */
const UNIQUE_VIOLATION = "23505";

/**
 * The Daily Drop mailing list.
 *
 * Anyone, signed in or not, can join with an email address. Signed-in users
 * get their row linked to their account so the dashboard can show status and
 * they can pause delivery.
 */
export function useNewsletter() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const query = useQuery<SubscriberRow | null>({
    queryKey: ["newsletter", user?.id],
    enabled: Boolean(user),
    staleTime: 60_000,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("newsletter_subscribers")
        .select("id, email, status, last_sent_on")
        .eq("user_id", user!.id)
        .maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  const subscribe = useMutation({
    mutationFn: async ({ email, source = "app" }: { email: string; source?: string }) => {
      const address = email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(address)) {
        throw new Error("That email doesn't look right.");
      }
      const { error } = await supabase.from("newsletter_subscribers").insert({
        email: address,
        user_id: user?.id ?? null,
        source,
      });
      // Already on the list: treat as success rather than an error the user
      // can do nothing about.
      if (error && error.code !== UNIQUE_VIOLATION) throw error;
      return { alreadySubscribed: Boolean(error) };
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["newsletter", user?.id] });
    },
  });

  const setStatus = useMutation({
    mutationFn: async (status: "subscribed" | "paused") => {
      if (!query.data) throw new Error("No subscription to update.");
      const { error } = await supabase
        .from("newsletter_subscribers")
        .update({ status })
        .eq("id", query.data.id);
      if (error) throw error;
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["newsletter", user?.id] });
    },
  });

  return {
    subscription: query.data ?? null,
    loading: Boolean(user) && query.isPending,
    isSubscribed: query.data?.status === "subscribed",
    subscribe,
    setStatus,
  };
}
