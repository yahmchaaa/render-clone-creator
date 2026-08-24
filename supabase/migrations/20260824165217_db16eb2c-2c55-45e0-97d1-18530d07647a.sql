CREATE TABLE public.infusion_leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  contact TEXT NOT NULL,
  channel TEXT NOT NULL CHECK (channel IN ('email', 'text')),
  promo_code TEXT NOT NULL DEFAULT 'NEODROP30',
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);
GRANT INSERT ON public.infusion_leads TO anon;
GRANT INSERT ON public.infusion_leads TO authenticated;
GRANT ALL ON public.infusion_leads TO service_role;
ALTER TABLE public.infusion_leads ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can join the 30% off list" ON public.infusion_leads FOR INSERT TO anon, authenticated WITH CHECK (true);