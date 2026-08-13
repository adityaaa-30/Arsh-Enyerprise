export type StockStatus = 'AVAILABLE' | 'OUT_OF_STOCK';
export type EnquiryStatus = 'NEW' | 'CONTACTED' | 'CLOSED';

export interface Brand {
  id: string;
  name: string;
  logo?: string;
  created_at: string;
}

export interface ScooterSpec {
  label: string;
  value: string;
}

export interface Scooter {
  id: string;
  brand_id: string;
  brand_name?: string;
  model: string;
  model_name?: string;
  slug: string;
  short_description: string;
  description: string;
  price: number;
  mrp?: number;
  battery: string;
  battery_capacity?: string;
  range: string;
  range_km?: number;
  top_speed: string;
  top_speed_kmh?: number;
  motor_power: string;
  charging_time: string;
  kerb_weight?: string;
  ground_clearance?: string;
  seat_height?: string;
  tyre_type?: string;
  front_brake?: string;
  rear_brake?: string;
  suspension?: string;
  warranty?: string;
  storage_capacity?: string;
  specs?: ScooterSpec[];
  features: string[];
  colours: string[];
  main_image: string;
  gallery: string[];
  images?: string[];
  stock_status: StockStatus;
  featured: boolean;
  is_featured?: boolean;
  created_at: string;
  updated_at: string;
}

export interface Enquiry {
  id: string;
  scooter_id?: string;
  scooter_brand?: string;
  scooter_model?: string;
  customer_name: string;
  phone: string;
  email: string;
  message: string;
  status: EnquiryStatus;
  created_at: string;
  updated_at: string;
}

export interface BusinessSettings {
  id: string;
  business_name: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  maps_url: string;
  logo_url: string;
  description: string;
  social_links: {
    facebook?: string;
    instagram?: string;
    twitter?: string;
    youtube?: string;
  };
  updated_at: string;
}
