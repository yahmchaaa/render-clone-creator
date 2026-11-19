CREATE TABLE public.tracker_entries (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
 user_id uuid NOT NULL,
 kind text NOT NULL CHECK (kind IN ('protocol','dose','vial','weight','symptom','photo','settings')),
 payload jsonb NOT NULL DEFAULT '{}'::jsonb,
 created_at timestamptz NOT NULL DEFAULT now(),
 updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.tracker_entries TO authenticated;
GRANT ALL ON public.tracker_entries TO service_role;
ALTER TABLE public.tracker_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Owners read tracker" ON public.tracker_entries FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Owners add tracker" ON public.tracker_entries FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Owners edit tracker" ON public.tracker_entries FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Owners delete tracker" ON public.tracker_entries FOR DELETE TO authenticated USING (auth.uid() = user_id);
CREATE INDEX tracker_owner_kind ON public.tracker_entries(user_id,kind);
CREATE TRIGGER tracker_updated BEFORE UPDATE ON public.tracker_entries FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();