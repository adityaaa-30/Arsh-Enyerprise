-- =============================================
-- ARSH ENTERPRISE SEED DATA (CONTACT ENQUIRIES)
-- =============================================

INSERT INTO public.enquiries (full_name, phone, email, message)
VALUES
  ('Rahul Sharma', '+91 98765 43210', 'rahul@example.com', 'Inquiring about test ride slot and pricing options.')
ON CONFLICT DO NOTHING;


