import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { Scooter, Brand, Enquiry, BusinessSettings, StockStatus, EnquiryStatus } from './types';
import { INITIAL_SCOOTERS, INITIAL_BRANDS, INITIAL_ENQUIRIES, INITIAL_SETTINGS } from './mock-data';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured =
  supabaseUrl.length > 0 &&
  !supabaseUrl.includes('dummy-project') &&
  supabaseAnonKey.length > 0 &&
  !supabaseAnonKey.includes('dummy');

export const supabase = isSupabaseConfigured
  ? createSupabaseClient(supabaseUrl, supabaseAnonKey)
  : null;

// Local storage keys for local fallback
const STORAGE_KEY_SCOOTERS = 'arsh_scooters_v1';
const STORAGE_KEY_BRANDS = 'arsh_brands_v1';
const STORAGE_KEY_ENQUIRIES = 'arsh_enquiries_v1';
const STORAGE_KEY_SETTINGS = 'arsh_settings_v1';

function getLocalData<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch {
    return fallback;
  }
}

function setLocalData<T>(key: string, data: T): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
    // Dispatch custom event for real-time reactivity in the app
    window.dispatchEvent(new Event('arsh_data_changed'));
  } catch (e) {
    console.error('Error writing to local storage', e);
  }
}

// ------------------- SCOOTERS API -------------------
export async function getScooters(): Promise<Scooter[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('scooters')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) return data as Scooter[];
    } catch (e) {
      console.warn('Supabase query error, falling back to local dataset', e);
    }
  }
  return getLocalData<Scooter[]>(STORAGE_KEY_SCOOTERS, INITIAL_SCOOTERS);
}

export async function getScooterBySlug(slug: string): Promise<Scooter | null> {
  const scooters = await getScooters();
  return scooters.find((s) => s.slug === slug) || null;
}

export async function getScooterById(id: string): Promise<Scooter | null> {
  const scooters = await getScooters();
  return scooters.find((s) => s.id === id) || null;
}

export async function saveScooter(scooterData: Partial<Scooter>): Promise<Scooter> {
  const isNew = !scooterData.id;
  const now = new Date().toISOString();

  if (isSupabaseConfigured && supabase) {
    if (isNew) {
      const { data, error } = await supabase
        .from('scooters')
        .insert([{ ...scooterData, created_at: now, updated_at: now }])
        .select()
        .single();
      if (!error && data) return data as Scooter;
    } else {
      const { data, error } = await supabase
        .from('scooters')
        .update({ ...scooterData, updated_at: now })
        .eq('id', scooterData.id)
        .select()
        .single();
      if (!error && data) return data as Scooter;
    }
  }

  // Local fallback execution
  const current = getLocalData<Scooter[]>(STORAGE_KEY_SCOOTERS, INITIAL_SCOOTERS);
  if (isNew) {
    const newScooter: Scooter = {
      id: 'scooter_' + Date.now(),
      brand_id: scooterData.brand_id || 'b1',
      brand_name: scooterData.brand_name || 'Generic Brand',
      model: scooterData.model || 'New Model',
      slug: scooterData.slug || 'new-model-' + Date.now(),
      short_description: scooterData.short_description || '',
      description: scooterData.description || '',
      price: Number(scooterData.price) || 0,
      mrp: scooterData.mrp ? Number(scooterData.mrp) : undefined,
      battery: scooterData.battery || '3 kWh',
      range: scooterData.range || '100 km',
      top_speed: scooterData.top_speed || '80 km/h',
      motor_power: scooterData.motor_power || '5 kW',
      charging_time: scooterData.charging_time || '4 Hours',
      kerb_weight: scooterData.kerb_weight,
      ground_clearance: scooterData.ground_clearance,
      seat_height: scooterData.seat_height,
      tyre_type: scooterData.tyre_type,
      front_brake: scooterData.front_brake,
      rear_brake: scooterData.rear_brake,
      suspension: scooterData.suspension,
      warranty: scooterData.warranty,
      storage_capacity: scooterData.storage_capacity,
      features: scooterData.features || [],
      colours: scooterData.colours || [],
      main_image: scooterData.main_image || 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200',
      gallery: scooterData.gallery || [],
      stock_status: scooterData.stock_status || 'AVAILABLE',
      featured: Boolean(scooterData.featured),
      created_at: now,
      updated_at: now,
    };
    const updated = [newScooter, ...current];
    setLocalData(STORAGE_KEY_SCOOTERS, updated);
    return newScooter;
  } else {
    const updated = current.map((s) =>
      s.id === scooterData.id ? ({ ...s, ...scooterData, updated_at: now } as Scooter) : s
    );
    setLocalData(STORAGE_KEY_SCOOTERS, updated);
    return updated.find((s) => s.id === scooterData.id)!;
  }
}

export async function deleteScooter(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('scooters').delete().eq('id', id);
    if (!error) return true;
  }
  const current = getLocalData<Scooter[]>(STORAGE_KEY_SCOOTERS, INITIAL_SCOOTERS);
  const updated = current.filter((s) => s.id !== id);
  setLocalData(STORAGE_KEY_SCOOTERS, updated);
  return true;
}

export async function toggleScooterStock(id: string): Promise<StockStatus> {
  const scooter = await getScooterById(id);
  if (!scooter) throw new Error('Scooter not found');
  const newStatus: StockStatus = scooter.stock_status === 'AVAILABLE' ? 'OUT_OF_STOCK' : 'AVAILABLE';
  await saveScooter({ id, stock_status: newStatus });
  return newStatus;
}

export async function duplicateScooter(id: string): Promise<Scooter> {
  const original = await getScooterById(id);
  if (!original) throw new Error('Scooter not found');

  const copy: Partial<Scooter> = {
    ...original,
    id: undefined,
    model: `${original.model} (Copy)`,
    slug: `${original.slug}-copy-${Date.now().toString().slice(-4)}`,
    created_at: undefined,
    updated_at: undefined,
  };
  return saveScooter(copy);
}

// ------------------- BRANDS API -------------------
export async function getBrands(): Promise<Brand[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('brands').select('*').order('name');
      if (!error && data) return data as Brand[];
    } catch (e) {
      console.warn('Supabase query error, fallback to local', e);
    }
  }
  return getLocalData<Brand[]>(STORAGE_KEY_BRANDS, INITIAL_BRANDS);
}

export async function saveBrand(brandData: Partial<Brand>): Promise<Brand> {
  const isNew = !brandData.id;
  const now = new Date().toISOString();

  if (isSupabaseConfigured && supabase) {
    if (isNew) {
      const { data, error } = await supabase
        .from('brands')
        .insert([{ ...brandData, created_at: now }])
        .select()
        .single();
      if (!error && data) return data as Brand;
    } else {
      const { data, error } = await supabase
        .from('brands')
        .update(brandData)
        .eq('id', brandData.id)
        .select()
        .single();
      if (!error && data) return data as Brand;
    }
  }

  const current = getLocalData<Brand[]>(STORAGE_KEY_BRANDS, INITIAL_BRANDS);
  if (isNew) {
    const newBrand: Brand = {
      id: 'brand_' + Date.now(),
      name: brandData.name || 'New Brand',
      logo: brandData.logo,
      created_at: now,
    };
    setLocalData(STORAGE_KEY_BRANDS, [...current, newBrand]);
    return newBrand;
  } else {
    const updated = current.map((b) => (b.id === brandData.id ? ({ ...b, ...brandData } as Brand) : b));
    setLocalData(STORAGE_KEY_BRANDS, updated);
    return updated.find((b) => b.id === brandData.id)!;
  }
}

export async function deleteBrand(id: string): Promise<boolean> {
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('brands').delete().eq('id', id);
    if (!error) return true;
  }
  const current = getLocalData<Brand[]>(STORAGE_KEY_BRANDS, INITIAL_BRANDS);
  setLocalData(
    STORAGE_KEY_BRANDS,
    current.filter((b) => b.id !== id)
  );
  return true;
}

// ------------------- ENQUIRIES API -------------------
export async function getEnquiries(): Promise<Enquiry[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false });
      if (!error && data) return data as Enquiry[];
    } catch (e) {
      console.warn('Supabase query error', e);
    }
  }
  return getLocalData<Enquiry[]>(STORAGE_KEY_ENQUIRIES, INITIAL_ENQUIRIES);
}

export async function createEnquiry(enquiryData: Omit<Enquiry, 'id' | 'status' | 'created_at' | 'updated_at'>): Promise<Enquiry> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('enquiries')
      .insert([{ ...enquiryData, status: 'NEW', created_at: now, updated_at: now }])
      .select()
      .single();
    if (!error && data) return data as Enquiry;
  }

  const current = getLocalData<Enquiry[]>(STORAGE_KEY_ENQUIRIES, INITIAL_ENQUIRIES);
  const newEnquiry: Enquiry = {
    ...enquiryData,
    id: 'enquiry_' + Date.now(),
    status: 'NEW',
    created_at: now,
    updated_at: now,
  };
  setLocalData(STORAGE_KEY_ENQUIRIES, [newEnquiry, ...current]);
  return newEnquiry;
}

export async function updateEnquiryStatus(id: string, status: EnquiryStatus): Promise<boolean> {
  const now = new Date().toISOString();
  if (isSupabaseConfigured && supabase) {
    const { error } = await supabase.from('enquiries').update({ status, updated_at: now }).eq('id', id);
    if (!error) return true;
  }
  const current = getLocalData<Enquiry[]>(STORAGE_KEY_ENQUIRIES, INITIAL_ENQUIRIES);
  const updated = current.map((e) => (e.id === id ? { ...e, status, updated_at: now } : e));
  setLocalData(STORAGE_KEY_ENQUIRIES, updated);
  return true;
}

// ------------------- SETTINGS API -------------------
export async function getSettings(): Promise<BusinessSettings> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase.from('settings').select('*').single();
      if (!error && data) return data as BusinessSettings;
    } catch (e) {
      console.warn('Supabase settings query error', e);
    }
  }
  return getLocalData<BusinessSettings>(STORAGE_KEY_SETTINGS, INITIAL_SETTINGS);
}

export async function updateSettings(newSettings: Partial<BusinessSettings>): Promise<BusinessSettings> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('settings')
      .update({ ...newSettings, updated_at: now })
      .eq('id', newSettings.id || 'st1')
      .select()
      .single();
    if (!error && data) return data as BusinessSettings;
  }

  const current = getLocalData<BusinessSettings>(STORAGE_KEY_SETTINGS, INITIAL_SETTINGS);
  const updated = { ...current, ...newSettings, updated_at: now };
  setLocalData(STORAGE_KEY_SETTINGS, updated);
  return updated;
}

// ------------------- STORAGE: IMAGE UPLOAD -------------------

/**
 * Upload a scooter image file.
 * - When Supabase is configured: uploads to the 'scooters' storage bucket and returns the public URL.
 * - Local fallback: converts to a base64 data URL and returns it directly.
 */
export async function uploadScooterImage(file: File): Promise<string> {
  if (isSupabaseConfigured && supabase) {
    const ext = file.name.split('.').pop() || 'jpg';
    const filename = `scooter_${Date.now()}_${Math.random().toString(36).slice(2)}.${ext}`;
    const { data, error } = await supabase.storage
      .from('scooters')
      .upload(filename, file, { cacheControl: '3600', upsert: false });

    if (error) throw new Error(`Upload failed: ${error.message}`);

    const { data: publicData } = supabase.storage.from('scooters').getPublicUrl(data.path);
    return publicData.publicUrl;
  }

  // Local fallback: return base64 data URL
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
}

/**
 * Delete a scooter image from Supabase Storage.
 * Only works when Supabase is configured; no-op in local mode.
 */
export async function deleteScooterImage(url: string): Promise<void> {
  if (!isSupabaseConfigured || !supabase) return;
  try {
    // Extract the path after the bucket name in the URL
    const marker = '/object/public/scooters/';
    const idx = url.indexOf(marker);
    if (idx === -1) return;
    const path = url.slice(idx + marker.length);
    await supabase.storage.from('scooters').remove([path]);
  } catch (e) {
    console.warn('Could not delete storage object:', e);
  }
}

