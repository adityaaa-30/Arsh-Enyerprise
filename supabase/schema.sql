-- =============================================
-- ARSH ENTERPRISE SCOOTER DEALERSHIP DATABASE SCHEMA
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Drop existing table if recreating to ensure clean column structure
DROP TABLE IF EXISTS public.enquiries CASCADE;

-- CONTACT FORM TABLE
CREATE TABLE public.enquiries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- GRANT MINIMAL PERMISSIONS
-- anon: can only INSERT (public contact form)
-- authenticated: full access (admin dashboard)
-- service_role: full access (server-side operations)
GRANT INSERT ON TABLE public.enquiries TO anon;
GRANT ALL ON TABLE public.enquiries TO authenticated;
GRANT ALL ON TABLE public.enquiries TO service_role;

-- ROW LEVEL SECURITY (RLS) POLICIES
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;

-- Policy 1: anon can ONLY insert (public form submissions)
CREATE POLICY "Anon insert only"
ON public.enquiries
FOR INSERT
TO anon
WITH CHECK (true);

-- Policy 2: authenticated users have full access (admin dashboard)
CREATE POLICY "Authenticated full access"
ON public.enquiries
FOR ALL
TO authenticated
USING (true)
WITH CHECK (true);




