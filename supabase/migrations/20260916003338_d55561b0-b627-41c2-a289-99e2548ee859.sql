CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own profile"
  ON public.profiles FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "Users can create their own profile"
  ON public.profiles FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);
CREATE POLICY "Users can update their own profile"
  ON public.profiles FOR UPDATE TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TABLE public.saved_peptides (
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  code TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (user_id, code)
);

GRANT SELECT, INSERT, DELETE ON public.saved_peptides TO authenticated;
GRANT ALL ON public.saved_peptides TO service_role;

ALTER TABLE public.saved_peptides ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read their own saved peptides"
  ON public.saved_peptides FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users can save peptides for themselves"
  ON public.saved_peptides FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can remove their own saved peptides"
  ON public.saved_peptides FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Users can create their own subscription record"
  ON public.subscriptions FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

GRANT INSERT ON public.subscriptions TO authenticated;