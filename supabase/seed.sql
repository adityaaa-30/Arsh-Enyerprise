-- =============================================
-- ARSH ENTERPRISE SEED DATA
-- =============================================

INSERT INTO public.settings (id, business_name, phone, whatsapp, email, address, maps_url, description, social_links)
VALUES (
  '00000000-0000-0000-0000-000000000001',
  'Arsh Enterprise',
  '+91 98765 43210',
  '919876543210',
  'info@arshenterprise.com',
  'Arsh Enterprise Scooter Dealership, Main GT Road, Near Central Bus Terminus, Kolkata, West Bengal - 700001',
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14736.295240212727!2d88.363886!3d22.572646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDM0JzIxLjUiTiA4OMKwMjEnNTAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000',
  'Arsh Enterprise is Kolkata premier authorized electric scooter dealership offering multi-brand EV sales, genuine accessories, battery care, and hassle-free finance.',
  '{"facebook": "https://facebook.com/arshenterprise", "instagram": "https://instagram.com/arshenterprise"}'::jsonb
) ON CONFLICT (id) DO NOTHING;

-- Seed Brands
INSERT INTO public.brands (id, name, logo) VALUES
('11111111-1111-1111-1111-111111111111', 'OLA Electric', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=300'),
('22222222-2222-2222-2222-222222222222', 'Ather Energy', 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=300'),
('33333333-3333-3333-3333-333333333333', 'TVS Electric', 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=300'),
('44444444-4444-4444-4444-444444444444', 'Bajaj Chetak', 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=300')
ON CONFLICT (id) DO NOTHING;

-- Seed Scooters
INSERT INTO public.scooters (
  id, brand_id, brand_name, model, slug, short_description, description, price, mrp,
  battery, range, top_speed, motor_power, charging_time, kerb_weight, ground_clearance, seat_height,
  tyre_type, front_brake, rear_brake, suspension, warranty, storage_capacity,
  features, colours, main_image, gallery, stock_status, featured
) VALUES (
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  '11111111-1111-1111-1111-111111111111',
  'OLA Electric',
  'S1 Pro Gen 2',
  'ola-s1-pro-gen-2',
  'Next-gen hyper-performance electric scooter with 195km certified range and MoveOS 4.',
  'The OLA S1 Pro Gen 2 defines modern electric mobility in India. Powered by a high-efficiency 11kW peak power motor, it delivers lightning fast acceleration from 0-40 km/h in 2.6 seconds.',
  139999, 149999,
  '4.0 kWh Lithium-ion', '195 km', '120 km/h', '11 kW Peak Power', '6.5 Hours (0-100%)',
  '116 kg', '160 mm', '805 mm', 'Tubeless (110/70-12)', 'Hydraulic Disc (220mm)', 'Hydraulic Disc (180mm)',
  'Telescopic Front, Mono Shock Rear', '8 Years / 80,000 km Battery Warranty', '34 Litres Boot Space',
  '["7-inch Touchscreen TFT Display", "MoveOS 4 Smart Features", "Cruise Control & Hill Hold", "Proximity Smart Unlock"]'::jsonb,
  '["Stellar Blue", "Midnight Black", "Amethyst", "Matte White"]'::jsonb,
  'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop',
  '["https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop", "https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop"]'::jsonb,
  'AVAILABLE', TRUE
), (
  'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
  '22222222-2222-2222-2222-222222222222',
  'Ather Energy',
  '450X Apex Edition',
  'ather-450x-apex-edition',
  'Precision engineered smart scooter built for instant torque and Warp+ mode thrills.',
  'The Ather 450X Apex is Ather Energy flagship high-performance scooter. Engineered with a lightweight aluminum chassis.',
  154999, 165000,
  '3.7 kWh IP67 Rated', '150 km', '100 km/h', '7.0 kW Peak Power', '5.4 Hours Home Charger',
  '111.6 kg', '170 mm', '780 mm', 'Tubeless High Grip', '200mm Disc Brake', '190mm Disc Brake',
  'Telescopic Fork & Symmetrical Rear Shock', '5 Years / 60,000 km Unlimited Battery Warranty', '22 Litres Underseat',
  '["Warp+ Ultra Mode", "7.0 Capacitive Touch Display", "Magic Twist Regenerative Braking"]'::jsonb,
  '["Indium Blue", "Cosmic Black", "Salt White"]'::jsonb,
  'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop',
  '["https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop"]'::jsonb,
  'AVAILABLE', TRUE
) ON CONFLICT (id) DO NOTHING;
