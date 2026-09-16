import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "./auth";

export interface InfusionVisit {
  id: string;
  drip_slug: string;
  drip_name: string;
  visited_on: string;
  location: string | null;
  notes: string | null;
}

export interface NewInfusionVisit {
  dripSlug: string;
  dripName: string;
  visitedOn: string;
  location?: string;
  notes?: string;
}

/** The signed-in user's logged infusion history, newest first. */
export function useInfusionVisits() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const key = ["infusion-visits", user?.id];

  const query = useQuery<InfusionVisit[]>({
    queryKey: key,
    enabled: Boolean(user),
    queryFn: async () => {
      const { data, error } = await supabase
        .from("infusion_visits")
        .select("id, drip_slug, drip_name, visited_on, location, notes")
        .order("visited_on", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const invalidate = () => {
    void queryClient.invalidateQueries({ queryKey: key });
  };

  const add = useMutation({
    mutationFn: async (visit: NewInfusionVisit) => {
      if (!user) throw new Error("Sign in to log an infusion.");
      const { error } = await supabase.from("infusion_visits").insert({
        user_id: user.id,
        drip_slug: visit.dripSlug,
        drip_name: visit.dripName,
        visited_on: visit.visitedOn,
        location: visit.location?.trim() || null,
        notes: visit.notes?.trim() || null,
      });
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("infusion_visits").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: invalidate,
  });

  return {
    visits: query.data ?? [],
    loading: Boolean(user) && query.isPending,
    add,
    remove,
  };
}
