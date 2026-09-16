CREATE TABLE public.newsletter_subscribers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  user_id UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  status TEXT NOT NULL DEFAULT 'subscribed',
  source TEXT NOT NULL DEFAULT 'app',
  last_sent_on DATE,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

GRANT INSERT ON public.newsletter_subscribers TO anon;
GRANT SELECT, INSERT, UPDATE ON public.newsletter_subscribers TO authenticated;
GRANT ALL ON public.newsletter_subscribers TO service_role;

ALTER TABLE public.newsletter_subscribers ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can subscribe"
  ON public.newsletter_subscribers FOR INSERT TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Members can read their own subscription"
  ON public.newsletter_subscribers FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Members can update their own subscription"
  ON public.newsletter_subscribers FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE TRIGGER update_newsletter_subscribers_updated_at
  BEFORE UPDATE ON public.newsletter_subscribers
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE public.infusion_visits (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  drip_slug TEXT NOT NULL,
  drip_name TEXT NOT NULL,
  visited_on DATE NOT NULL DEFAULT (now() AT TIME ZONE 'utc')::date,
  location TEXT,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

CREATE INDEX infusion_visits_user_date_idx
  ON public.infusion_visits (user_id, visited_on DESC);

GRANT SELECT, INSERT, UPDATE, DELETE ON public.infusion_visits TO authenticated;
GRANT ALL ON public.infusion_visits TO service_role;

ALTER TABLE public.infusion_visits ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own infusion visits"
  ON public.infusion_visits FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can log their own infusion visits"
  ON public.infusion_visits FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can edit their own infusion visits"
  ON public.infusion_visits FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own infusion visits"
  ON public.infusion_visits FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

CREATE TRIGGER update_infusion_visits_updated_at
  BEFORE UPDATE ON public.infusion_visits
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();