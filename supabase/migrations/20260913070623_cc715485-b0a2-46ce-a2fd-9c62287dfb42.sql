CREATE TABLE public.profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text,
  restaurant_name text,
  email text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users manage own profile" ON public.profiles FOR ALL TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

CREATE TABLE public.submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  type text NOT NULL DEFAULT 'contact',
  name text NOT NULL,
  email text NOT NULL,
  restaurant text,
  phone text,
  message text,
  status text NOT NULL DEFAULT 'new',
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.submissions TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.submissions TO authenticated;
GRANT ALL ON public.submissions TO service_role;
ALTER TABLE public.submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit" ON public.submissions FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "Signed in users can read submissions" ON public.submissions FOR SELECT TO authenticated USING (true);
CREATE POLICY "Signed in users can update submissions" ON public.submissions FOR UPDATE TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "Signed in users can delete submissions" ON public.submissions FOR DELETE TO authenticated USING (true);

CREATE TABLE public.plans (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  name text NOT NULL,
  price_monthly integer NOT NULL DEFAULT 0,
  currency text NOT NULL DEFAULT 'USD',
  description text NOT NULL DEFAULT '',
  features text[] NOT NULL DEFAULT '{}',
  is_featured boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0
);
GRANT SELECT ON public.plans TO anon;
GRANT SELECT ON public.plans TO authenticated;
GRANT ALL ON public.plans TO service_role;
ALTER TABLE public.plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Plans are public" ON public.plans FOR SELECT TO anon, authenticated USING (true);

INSERT INTO public.plans (slug, name, price_monthly, description, features, is_featured, sort_order) VALUES
('free', 'Free', 0, 'Everything a single small kitchen needs to get started.', ARRAY['Up to 100 orders / month','Menu builder','Basic table management','QR ordering','Email support'], false, 1),
('pro', 'Pro', 49, 'For growing restaurants that need full control.', ARRAY['Unlimited orders','Advanced floor plan','Real-time analytics','Kitchen display system','Staff accounts (up to 10)','Priority support'], true, 2),
('business', 'Business', 149, 'Multi-location groups and hospitality brands.', ARRAY['Everything in Pro','Unlimited locations','Multi-branch reporting','Custom domain & white-labeling','API access','Dedicated account manager'], false, 3);