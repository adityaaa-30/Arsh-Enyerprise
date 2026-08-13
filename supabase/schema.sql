-- =============================================
-- ARSH ENTERPRISE SCOOTER DEALERSHIP DATABASE SCHEMA
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. BRANDS TABLE
CREATE TABLE IF NOT EXISTS public.brands (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL UNIQUE,
  logo TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. SCOOTERS TABLE
CREATE TABLE IF NOT EXISTS public.scooters (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  brand_id UUID REFERENCES public.brands(id) ON DELETE SET NULL,
  brand_name TEXT,
  model TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  short_description TEXT NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC NOT NULL,
  mrp NUMERIC,
  battery TEXT NOT NULL,
  range TEXT NOT NULL,
  top_speed TEXT NOT NULL,
  motor_power TEXT NOT NULL,
  charging_time TEXT NOT NULL,
  kerb_weight TEXT,
  ground_clearance TEXT,
  seat_height TEXT,
  tyre_type TEXT,
  front_brake TEXT,
  rear_brake TEXT,
  suspension TEXT,
  warranty TEXT,
  storage_capacity TEXT,
  features JSONB DEFAULT '[]'::jsonb,
  colours JSONB DEFAULT '[]'::jsonb,
  main_image TEXT NOT NULL,
  gallery JSONB DEFAULT '[]'::jsonb,
  stock_status TEXT NOT NULL DEFAULT 'AVAILABLE',
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. ENQUIRIES TABLE
CREATE TABLE IF NOT EXISTS public.enquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  scooter_id UUID REFERENCES public.scooters(id) ON DELETE SET NULL,
  scooter_brand TEXT,
  scooter_model TEXT,
  customer_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'NEW',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. SETTINGS TABLE
CREATE TABLE IF NOT EXISTS public.settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  business_name TEXT NOT NULL DEFAULT 'Arsh Enterprise',
  phone TEXT NOT NULL DEFAULT '+91 98765 43210',
  whatsapp TEXT NOT NULL DEFAULT '919876543210',
  email TEXT NOT NULL DEFAULT 'info@arshenterprise.com',
  address TEXT NOT NULL,
  maps_url TEXT NOT NULL,
  logo_url TEXT DEFAULT '/logo.svg',
  description TEXT NOT NULL,
  social_links JSONB DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_scooters_slug ON public.scooters(slug);
CREATE INDEX IF NOT EXISTS idx_scooters_stock ON public.scooters(stock_status);
CREATE INDEX IF NOT EXISTS idx_scooters_featured ON public.scooters(featured);
CREATE INDEX IF NOT EXISTS idx_enquiries_status ON public.enquiries(status);

-- ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.brands ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.scooters ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.settings ENABLE ROW LEVEL SECURITY;

-- Public READ policies
CREATE POLICY "Public Read Brands" ON public.brands FOR SELECT USING (true);
CREATE POLICY "Public Read Scooters" ON public.scooters FOR SELECT USING (true);
CREATE POLICY "Public Read Settings" ON public.settings FOR SELECT USING (true);

-- Public INSERT for enquiries
CREATE POLICY "Public Insert Enquiries" ON public.enquiries FOR INSERT WITH CHECK (true);

-- Authenticated ADMIN write policies
CREATE POLICY "Admin Full Brands" ON public.brands FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin Full Scooters" ON public.scooters FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin Full Enquiries" ON public.enquiries FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Admin Full Settings" ON public.settings FOR ALL USING (auth.role() = 'authenticated');

-- SUPABASE STORAGE BUCKET SETUP
INSERT INTO storage.buckets (id, name, public) 
VALUES ('scooters', 'scooters', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "Public Access Storage" ON storage.objects FOR SELECT USING (bucket_id = 'scooters');
CREATE POLICY "Admin Upload Storage" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'scooters' AND auth.role() = 'authenticated');
CREATE POLICY "Admin Modify Storage" ON storage.objects FOR ALL USING (bucket_id = 'scooters' AND auth.role() = 'authenticated');
