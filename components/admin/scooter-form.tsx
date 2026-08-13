'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { getBrands, saveScooter, uploadScooterImage, deleteScooterImage } from '@/lib/supabase/client';
import { Scooter, Brand, StockStatus, ScooterSpec } from '@/lib/supabase/types';
import { slugify } from '@/lib/utils';
import { useToast } from '@/components/toast-provider';
import {
  Bike,
  Zap,
  Sparkles,
  ImageIcon,
  Plus,
  Trash2,
  Save,
  ArrowLeft,
  CheckCircle2,
  UploadCloud,
  X,
  Star,
} from 'lucide-react';

interface ScooterFormProps {
  initialData?: Scooter;
  isEdit?: boolean;
}

export function ScooterForm({ initialData, isEdit = false }: ScooterFormProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [brands, setBrands] = useState<Brand[]>([]);

  // Form Fields
  const [formData, setFormData] = useState({
    id: initialData?.id || '',
    brand_id: initialData?.brand_id || '',
    brand_name: initialData?.brand_name || '',
    model: initialData?.model || initialData?.model_name || '',
    slug: initialData?.slug || '',
    short_description: initialData?.short_description || '',
    description: initialData?.description || '',
    price: initialData?.price || 99999,
    mrp: initialData?.mrp || 119999,
    battery: initialData?.battery || initialData?.battery_capacity || '3.7 kWh Lithium-ion',
    range: initialData?.range || (initialData?.range_km ? `${initialData.range_km} km` : '150 km'),
    top_speed: initialData?.top_speed || (initialData?.top_speed_kmh ? `${initialData.top_speed_kmh} km/h` : '90 km/h'),
    motor_power: initialData?.motor_power || '8.5 kW Peak Power',
    charging_time: initialData?.charging_time || '4.5 Hours (0-100%)',
    kerb_weight: initialData?.kerb_weight || '116 kg',
    ground_clearance: initialData?.ground_clearance || '165 mm',
    seat_height: initialData?.seat_height || '792 mm',
    tyre_type: initialData?.tyre_type || 'Tubeless (Front & Rear)',
    front_brake: initialData?.front_brake || 'Hydraulic Disc',
    rear_brake: initialData?.rear_brake || 'Hydraulic Disc',
    suspension: initialData?.suspension || 'Telescopic Front & Monoshock Rear',
    warranty: initialData?.warranty || '8 Years / 80,000 km Warranty',
    storage_capacity: initialData?.storage_capacity || '34 Litres Boot',
    main_image: initialData?.main_image || initialData?.images?.[0] || 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop',
    stock_status: (initialData?.stock_status || 'AVAILABLE') as StockStatus,
    featured: initialData?.featured || initialData?.is_featured || false,
  });

  // Dynamic Lists
  const [features, setFeatures] = useState<string[]>(
    initialData?.features || [
      'Touchscreen Digital Display',
      'Turn-by-Turn Navigation',
      'Cruise Control & Reverse Mode',
      'Keyless Bluetooth Ride Start',
      'OTA Software Updates',
    ]
  );
  const [newFeature, setNewFeature] = useState('');

  const [colours, setColours] = useState<string[]>(
    initialData?.colours || ['Porcelain White', 'Stellar Blue', 'Midnight Black', 'Electric Green']
  );
  const [newColour, setNewColour] = useState('');

  const [gallery, setGallery] = useState<string[]>(
    initialData?.gallery || initialData?.images || []
  );
  const [newGalleryUrl, setNewGalleryUrl] = useState('');

  // Dynamic Technical Specifications
  const defaultSpecs: ScooterSpec[] = [
    { label: 'Battery Capacity', value: initialData?.battery || initialData?.battery_capacity || '3.7 kWh Lithium-ion' },
    { label: 'Certified Range', value: initialData?.range || (initialData?.range_km ? `${initialData.range_km} km` : '150 km') },
    { label: 'Top Speed', value: initialData?.top_speed || (initialData?.top_speed_kmh ? `${initialData.top_speed_kmh} km/h` : '90 km/h') },
    { label: 'Motor Power', value: initialData?.motor_power || '8.5 kW Peak Power' },
    { label: 'Charging Time', value: initialData?.charging_time || '4.5 Hours (0-100%)' },
    { label: 'Kerb Weight', value: initialData?.kerb_weight || '116 kg' },
    { label: 'Ground Clearance', value: initialData?.ground_clearance || '165 mm' },
    { label: 'Seat Height', value: initialData?.seat_height || '792 mm' },
    { label: 'Tyre Type', value: initialData?.tyre_type || 'Tubeless (Front & Rear)' },
    { label: 'Front Brake', value: initialData?.front_brake || 'Hydraulic Disc (220mm)' },
    { label: 'Rear Brake', value: initialData?.rear_brake || 'Hydraulic Disc (180mm)' },
    { label: 'Suspension', value: initialData?.suspension || 'Telescopic Front, Mono Shock Rear' },
    { label: 'Warranty', value: initialData?.warranty || '8 Years / 80,000 km Battery Warranty' },
    { label: 'Storage Capacity', value: initialData?.storage_capacity || '34 Litres Boot Space' },
  ];

  const [specs, setSpecs] = useState<ScooterSpec[]>(
    initialData?.specs && initialData.specs.length > 0 ? initialData.specs : defaultSpecs
  );

  const handleSpecChange = (index: number, key: 'label' | 'value', val: string) => {
    setSpecs((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [key]: val };
      return updated;
    });
  };

  const removeSpec = (index: number) => {
    setSpecs((prev) => prev.filter((_, i) => i !== index));
  };

  const addSpec = () => {
    setSpecs((prev) => [...prev, { label: '', value: '' }]);
  };

  // Upload state
  const [uploadingMain, setUploadingMain] = useState(false);
  const [uploadingGallery, setUploadingGallery] = useState(false);
  const mainImageInputRef = React.useRef<HTMLInputElement>(null);
  const galleryInputRef = React.useRef<HTMLInputElement>(null);

  useEffect(() => {
    getBrands().then((data) => {
      setBrands(data);
      if (!formData.brand_id && data.length > 0) {
        setFormData((prev) => ({
          ...prev,
          brand_id: data[0].id,
          brand_name: data[0].name,
        }));
      }
    }).catch(console.error);
  }, []);

  const handleBrandSelect = (brandId: string) => {
    const selected = brands.find((b) => b.id === brandId);
    setFormData((prev) => ({
      ...prev,
      brand_id: brandId,
      brand_name: selected ? selected.name : '',
    }));
  };

  const handleAutoSlug = () => {
    if (formData.model) {
      const generated = slugify(`${formData.brand_name || ''} ${formData.model}`);
      setFormData((prev) => ({ ...prev, slug: generated }));
    }
  };

  const addFeature = () => {
    if (newFeature.trim() && !features.includes(newFeature.trim())) {
      setFeatures([...features, newFeature.trim()]);
      setNewFeature('');
    }
  };
  const removeFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  const addColour = () => {
    if (newColour.trim() && !colours.includes(newColour.trim())) {
      setColours([...colours, newColour.trim()]);
      setNewColour('');
    }
  };
  const removeColour = (index: number) => {
    setColours(colours.filter((_, i) => i !== index));
  };

  const addGalleryImage = () => {
    if (newGalleryUrl.trim() && !gallery.includes(newGalleryUrl.trim())) {
      setGallery([...gallery, newGalleryUrl.trim()]);
      setNewGalleryUrl('');
    }
  };
  const removeGalleryImage = async (index: number) => {
    const url = gallery[index];
    setGallery(gallery.filter((_, i) => i !== index));
    await deleteScooterImage(url);
  };

  const handleMainImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadingMain(true);
      const url = await uploadScooterImage(file);
      setFormData((prev) => ({ ...prev, main_image: url }));
    } catch (err) {
      console.error(err);
      alert('Image upload failed. Please try again.');
    } finally {
      setUploadingMain(false);
      if (mainImageInputRef.current) mainImageInputRef.current.value = '';
    }
  };

  const handleGalleryUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    try {
      setUploadingGallery(true);
      const urls = await Promise.all(files.map((f) => uploadScooterImage(f)));
      setGallery((prev) => [...prev, ...urls]);
    } catch (err) {
      console.error(err);
      alert('One or more images failed to upload. Please try again.');
    } finally {
      setUploadingGallery(false);
      if (galleryInputRef.current) galleryInputRef.current.value = '';
    }
  };

  const handleRemoveMainImage = async () => {
    await deleteScooterImage(formData.main_image);
    setFormData((prev) => ({ ...prev, main_image: '' }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Helper to find spec value by keywords
      const getSpecVal = (keywords: string[]) => {
        const found = specs.find((s) => keywords.some((k) => s.label.toLowerCase().includes(k.toLowerCase())));
        return found ? found.value : '';
      };

      const batteryVal = getSpecVal(['battery']) || formData.battery;
      const rangeVal = getSpecVal(['range']) || formData.range;
      const speedVal = getSpecVal(['top speed', 'speed']) || formData.top_speed;
      const motorVal = getSpecVal(['motor']) || formData.motor_power;
      const chargeVal = getSpecVal(['charging', 'charge']) || formData.charging_time;

      const rangeKm = parseInt(rangeVal.replace(/[^0-9]/g, '')) || 100;
      const speedKmh = parseInt(speedVal.replace(/[^0-9]/g, '')) || 80;

      const payload: Partial<Scooter> = {
        ...formData,
        battery: batteryVal,
        battery_capacity: batteryVal,
        range: rangeVal,
        range_km: rangeKm,
        top_speed: speedVal,
        top_speed_kmh: speedKmh,
        motor_power: motorVal,
        charging_time: chargeVal,
        kerb_weight: getSpecVal(['kerb', 'weight']) || formData.kerb_weight,
        ground_clearance: getSpecVal(['clearance']) || formData.ground_clearance,
        seat_height: getSpecVal(['seat']) || formData.seat_height,
        tyre_type: getSpecVal(['tyre', 'tire']) || formData.tyre_type,
        front_brake: getSpecVal(['front brake']) || formData.front_brake,
        rear_brake: getSpecVal(['rear brake']) || formData.rear_brake,
        suspension: getSpecVal(['suspension']) || formData.suspension,
        warranty: getSpecVal(['warranty']) || formData.warranty,
        storage_capacity: getSpecVal(['storage', 'boot']) || formData.storage_capacity,
        specs: specs.filter((s) => s.label.trim() !== ''),
        model_name: formData.model,
        features,
        colours,
        gallery,
        images: [formData.main_image, ...gallery],
        is_featured: formData.featured,
        updated_at: new Date().toISOString(),
      };

      await saveScooter(payload);
      showToast(`Scooter ${isEdit ? 'updated' : 'added'} successfully!`, 'success');
      router.push('/admin/scooters');
    } catch (err) {
      console.error(err);
      showToast(`Failed to ${isEdit ? 'update' : 'add'} scooter`, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl">
      {/* 1. GENERAL INFORMATION */}
      <div className="bg-white border border-[#D9E2EC] rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-[#D9E2EC] pb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1769D2] border border-blue-100 flex items-center justify-center">
            <Bike className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-[#0F1B35]">Basic Identity & Brand</h2>
            <p className="text-xs text-[#64748B]">Scooter brand, model name, URL slug, and summary descriptions.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Brand */}
          <div>
            <label className="block text-xs font-bold text-[#334155] mb-1.5">
              Scooter Brand *
            </label>
            <select
              value={formData.brand_id}
              onChange={(e) => handleBrandSelect(e.target.value)}
              className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-3 text-sm text-[#0F1B35] font-semibold focus:outline-none focus:border-[#42C95A]"
            >
              {brands.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          {/* Model */}
          <div>
            <label className="block text-xs font-bold text-[#334155] mb-1.5">
              Scooter Model Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. S1 Pro Gen 2"
              value={formData.model}
              onChange={(e) => setFormData({ ...formData, model: e.target.value })}
              onBlur={handleAutoSlug}
              className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-3 text-sm text-[#0F1B35] font-semibold focus:outline-none focus:border-[#42C95A]"
            />
          </div>
        </div>

        {/* Slug */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold text-[#334155]">
              URL Slug *
            </label>
            <button
              type="button"
              onClick={handleAutoSlug}
              className="text-xs text-[#1769D2] hover:underline font-bold"
            >
              Generate from Model
            </button>
          </div>
          <input
            type="text"
            required
            placeholder="e.g. ola-s1-pro-gen-2"
            value={formData.slug}
            onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
            className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-3 text-sm text-[#0F1B35] font-mono focus:outline-none focus:border-[#42C95A]"
          />
        </div>

        {/* Short Description */}
        <div>
          <label className="block text-xs font-bold text-[#334155] mb-1.5">
            Short Description (Card Summary) *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Next-gen hyper-performance electric scooter with 195km range."
            value={formData.short_description}
            onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
            className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-3 text-sm text-[#0F1B35] focus:outline-none focus:border-[#42C95A]"
          />
        </div>

        {/* Full Description */}
        <div>
          <label className="block text-xs font-bold text-[#334155] mb-1.5">
            Full Description (Details Page)
          </label>
          <textarea
            rows={4}
            placeholder="Detailed description of performance, riding comfort, smart features, and warranty highlights..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-3 text-sm text-[#0F1B35] focus:outline-none focus:border-[#42C95A] resize-none"
          />
        </div>
      </div>

      {/* 2. PRICING & INVENTORY */}
      <div className="bg-white border border-[#D9E2EC] rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-[#D9E2EC] pb-4">
          <div className="w-10 h-10 rounded-xl bg-[#F0FDF4] text-[#42C95A] border border-[#BBE7C5] flex items-center justify-center">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-[#0F1B35]">Pricing & Stock Status</h2>
            <p className="text-xs text-[#64748B]">Ex-showroom pricing, MRP, stock status, and homepage featuring.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-bold text-[#334155] mb-1.5">
              Ex-Showroom Price (₹) *
            </label>
            <input
              type="number"
              required
              placeholder="139999"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
              className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-3 text-sm text-[#0F1B35] font-extrabold focus:outline-none focus:border-[#42C95A]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#334155] mb-1.5">
              Original MRP / List Price (₹)
            </label>
            <input
              type="number"
              placeholder="149999"
              value={formData.mrp}
              onChange={(e) => setFormData({ ...formData, mrp: Number(e.target.value) })}
              className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-3 text-sm text-[#0F1B35] focus:outline-none focus:border-[#42C95A]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          {/* Stock Status */}
          <div>
            <label className="block text-xs font-bold text-[#334155] mb-2">
              Stock Availability Status
            </label>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer bg-[#F8FAFC] border border-[#D9E2EC] px-4 py-2.5 rounded-xl text-xs text-[#0F1B35] font-bold">
                <input
                  type="radio"
                  name="stock_status"
                  value="AVAILABLE"
                  checked={formData.stock_status === 'AVAILABLE'}
                  onChange={() => setFormData({ ...formData, stock_status: 'AVAILABLE' })}
                  className="accent-[#42C95A]"
                />
                <span className="text-[#15803D] font-bold">AVAILABLE</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer bg-[#F8FAFC] border border-[#D9E2EC] px-4 py-2.5 rounded-xl text-xs text-[#0F1B35] font-bold">
                <input
                  type="radio"
                  name="stock_status"
                  value="OUT_OF_STOCK"
                  checked={formData.stock_status === 'OUT_OF_STOCK'}
                  onChange={() => setFormData({ ...formData, stock_status: 'OUT_OF_STOCK' })}
                  className="accent-rose-500"
                />
                <span className="text-[#DC2626] font-bold">OUT OF STOCK</span>
              </label>
            </div>
          </div>

          {/* Featured Toggle */}
          <div>
            <label className="block text-xs font-bold text-[#334155] mb-2">
              Homepage Featured Status
            </label>
            <label className="flex items-center gap-3 cursor-pointer bg-[#F8FAFC] border border-[#D9E2EC] px-4 py-2.5 rounded-xl text-xs text-[#0F1B35] font-bold w-fit">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-4 h-4 accent-[#42C95A] rounded"
              />
              <span>Feature on Homepage Hero & Showcase</span>
            </label>
          </div>
        </div>
      </div>

      {/* 3. TECHNICAL SPECIFICATIONS */}
      <div className="bg-white border border-[#D9E2EC] rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-[#D9E2EC] pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-[#8B5CF6] border border-purple-100 flex items-center justify-center">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-extrabold text-[#0F1B35]">Technical Specifications & Data</h2>
              <p className="text-xs text-[#64748B]">Add, edit label/value, or delete any specification term.</p>
            </div>
          </div>
          <span className="text-xs font-bold text-[#1769D2] bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100 hidden sm:inline-block">
            {specs.length} Terms
          </span>
        </div>

        {/* Dynamic Spec Rows */}
        <div className="space-y-3">
          {specs.map((spec, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 bg-[#F8FAFC] border border-[#D9E2EC] p-3.5 rounded-2xl group hover:border-[#1769D2] transition-colors"
            >
              <div className="sm:w-2/5">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-1 sm:hidden">
                  Specification Term / Name
                </label>
                <input
                  type="text"
                  placeholder="e.g. Ground Clearance"
                  value={spec.label}
                  onChange={(e) => handleSpecChange(index, 'label', e.target.value)}
                  className="w-full bg-white border border-[#D9E2EC] rounded-xl px-3.5 py-2 text-xs text-[#0F1B35] font-bold focus:outline-none focus:border-[#42C95A]"
                />
              </div>

              <div className="flex-1">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#64748B] mb-1 sm:hidden">
                  Specification Value
                </label>
                <input
                  type="text"
                  placeholder="e.g. 165 mm"
                  value={spec.value}
                  onChange={(e) => handleSpecChange(index, 'value', e.target.value)}
                  className="w-full bg-white border border-[#D9E2EC] rounded-xl px-3.5 py-2 text-xs text-[#0F1B35] font-medium focus:outline-none focus:border-[#42C95A]"
                />
              </div>

              <button
                type="button"
                onClick={() => removeSpec(index)}
                className="self-end sm:self-center p-2 rounded-xl text-rose-500 hover:bg-rose-50 hover:border-rose-200 border border-transparent transition-colors flex items-center justify-center"
                title="Remove specification term"
              >
                <Trash2 className="w-4.5 h-4.5" />
              </button>
            </div>
          ))}

          <button
            type="button"
            onClick={addSpec}
            className="w-full py-3.5 border-2 border-dashed border-[#D9E2EC] hover:border-[#42C95A] bg-[#F8FAFC] hover:bg-[#F0FDF4] rounded-2xl text-xs font-bold text-[#0F1B35] flex items-center justify-center gap-2 transition-all mt-2"
          >
            <Plus className="w-4 h-4 text-[#42C95A]" />
            <span>Add New Technical Specification Term</span>
          </button>
        </div>
      </div>

      {/* 4. KEY FEATURES */}
      <div className="bg-white border border-[#D9E2EC] rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center gap-3 border-b border-[#D9E2EC] pb-4">
          <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 border border-amber-100 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-[#0F1B35]">Key Features & Highlights</h2>
            <p className="text-xs text-[#64748B]">Features shown in the &quot;Key Features & Highlights&quot; section on the product page.</p>
          </div>
        </div>

        {/* Existing Features */}
        <div className="flex flex-wrap gap-2">
          {features.map((f, i) => (
            <div key={i} className="flex items-center gap-1.5 bg-[#F0FDF4] border border-[#BBE7C5] text-[#166534] px-3 py-1.5 rounded-full text-xs font-semibold">
              <span>{f}</span>
              <button type="button" onClick={() => removeFeature(i)} className="text-rose-400 hover:text-rose-600 ml-1">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Add Feature */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. Keyless Bluetooth Start"
            value={newFeature}
            onChange={(e) => setNewFeature(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addFeature(); } }}
            className="flex-1 bg-white border border-[#D9E2EC] rounded-xl px-4 py-2.5 text-sm text-[#0F1B35] focus:outline-none focus:border-[#42C95A]"
          />
          <button
            type="button"
            onClick={addFeature}
            className="inline-flex items-center gap-1.5 bg-[#42C95A] hover:bg-[#3bb850] text-white font-bold text-xs px-4 py-2.5 rounded-xl"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>

      {/* 5. COLOURS */}
      <div className="bg-white border border-[#D9E2EC] rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center gap-3 border-b border-[#D9E2EC] pb-4">
          <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-400 border border-rose-100 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-[#0F1B35]">Available Colours</h2>
            <p className="text-xs text-[#64748B]">Colour options displayed on the product page.</p>
          </div>
        </div>

        {/* Existing Colours */}
        <div className="flex flex-wrap gap-2">
          {colours.map((c, i) => (
            <div key={i} className="flex items-center gap-1.5 bg-[#F8FAFC] border border-[#D9E2EC] text-[#0F1B35] px-3 py-1.5 rounded-full text-xs font-semibold">
              <span>{c}</span>
              <button type="button" onClick={() => removeColour(i)} className="text-rose-400 hover:text-rose-600 ml-1">
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>

        {/* Add Colour */}
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. Midnight Black"
            value={newColour}
            onChange={(e) => setNewColour(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addColour(); } }}
            className="flex-1 bg-white border border-[#D9E2EC] rounded-xl px-4 py-2.5 text-sm text-[#0F1B35] focus:outline-none focus:border-[#42C95A]"
          />
          <button
            type="button"
            onClick={addColour}
            className="inline-flex items-center gap-1.5 bg-[#1769D2] hover:bg-[#1255b0] text-white font-bold text-xs px-4 py-2.5 rounded-xl"
          >
            <Plus className="w-4 h-4" /> Add
          </button>
        </div>
      </div>

      {/* 4. IMAGES & GALLERY */}
      <div className="bg-white border border-[#D9E2EC] rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="flex items-center gap-3 border-b border-[#D9E2EC] pb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#42C95A] border border-emerald-100 flex items-center justify-center">
            <ImageIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-[#0F1B35]">Image Uploads & Gallery</h2>
            <p className="text-xs text-[#64748B]">Set primary cover image URL and extra gallery angles.</p>
          </div>
        </div>

        {/* Main Cover Image */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#334155]">
              <span className="flex items-center gap-1.5"><Star className="w-3.5 h-3.5 text-amber-400" /> Main Cover Image *</span>
            </label>
            <span className="text-[10px] text-[#64748B]">JPG, PNG, WEBP · max 10 MB</span>
          </div>

          {/* Upload zone */}
          <div
            onClick={() => mainImageInputRef.current?.click()}
            className="group relative border-2 border-dashed border-[#D9E2EC] hover:border-[#42C95A] rounded-2xl p-6 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#F8FAFC] hover:bg-[#F0FDF4] transition-all min-h-[120px]"
          >
            {uploadingMain ? (
              <>
                <div className="w-8 h-8 border-2 border-[#42C95A] border-t-transparent rounded-full animate-spin" />
                <p className="text-xs text-[#64748B] font-medium">Uploading...</p>
              </>
            ) : formData.main_image ? (
              <div className="relative w-full max-w-xs mx-auto">
                <img
                  src={formData.main_image}
                  alt="Main cover"
                  className="w-full rounded-xl object-cover aspect-[16/9] border border-[#D9E2EC] shadow-sm"
                />
                <button
                  type="button"
                  onClick={(e) => { e.stopPropagation(); handleRemoveMainImage(); }}
                  className="absolute top-2 right-2 w-7 h-7 bg-rose-600 text-white rounded-full flex items-center justify-center hover:bg-rose-700 shadow"
                  title="Remove main image"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
                <p className="text-center text-[10px] text-[#64748B] mt-2">Click to replace image</p>
              </div>
            ) : (
              <>
                <UploadCloud className="w-8 h-8 text-[#42C95A]" />
                <p className="text-xs font-semibold text-[#0F1B35]">Click to upload from device / gallery</p>
                <p className="text-[10px] text-[#94A3B8]">or drag and drop your scooter photo here</p>
              </>
            )}
          </div>
          <input
            ref={mainImageInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleMainImageUpload}
          />
        </div>

        {/* Gallery Images */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-[#334155]">Gallery Images (Extra Angles)</label>
            <span className="text-[10px] text-[#64748B]">{gallery.length} photo{gallery.length !== 1 ? 's' : ''} added</span>
          </div>

          {/* Gallery grid */}
          {gallery.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {gallery.map((url, idx) => (
                <div key={idx} className="relative group rounded-xl overflow-hidden border border-[#D9E2EC] shadow-sm aspect-square bg-[#F8FAFC]">
                  <img src={url} alt={`Gallery ${idx + 1}`} className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeGalleryImage(idx)}
                    className="absolute top-1.5 right-1.5 w-6 h-6 bg-rose-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow"
                    title="Delete image"
                  >
                    <X className="w-3 h-3" />
                  </button>
                  {idx === 0 && (
                    <span className="absolute bottom-1.5 left-1.5 bg-[#0F1B35]/70 text-white text-[9px] px-1.5 py-0.5 rounded font-bold">FIRST</span>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Gallery upload zone */}
          <div
            onClick={() => galleryInputRef.current?.click()}
            className="border-2 border-dashed border-[#D9E2EC] hover:border-[#42C95A] rounded-2xl p-5 flex flex-col items-center justify-center gap-2 cursor-pointer bg-[#F8FAFC] hover:bg-[#F0FDF4] transition-all"
          >
            {uploadingGallery ? (
              <>
                <div className="w-7 h-7 border-2 border-[#42C95A] border-t-transparent rounded-full animate-spin" />
                <p className="text-xs text-[#64748B] font-medium">Uploading gallery...</p>
              </>
            ) : (
              <>
                <UploadCloud className="w-6 h-6 text-[#1769D2]" />
                <p className="text-xs font-semibold text-[#0F1B35]">Add more gallery photos</p>
                <p className="text-[10px] text-[#94A3B8]">Select multiple images at once</p>
              </>
            )}
          </div>
          <input
            ref={galleryInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleGalleryUpload}
          />
        </div>
      </div>

      {/* SUBMIT ACTIONS */}
      <div className="flex items-center justify-end gap-4 pt-4">
        <button
          type="button"
          onClick={() => router.push('/admin/scooters')}
          className="px-6 py-3 rounded-xl border border-[#D9E2EC] text-xs font-bold text-[#64748B] hover:bg-slate-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 bg-[#42C95A] hover:bg-[#3bb850] text-white font-extrabold text-xs px-8 py-3.5 rounded-xl shadow-sm transition-all disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          <span>{loading ? 'Saving...' : isEdit ? 'Save Scooter Changes' : 'Create Scooter'}</span>
        </button>
      </div>
    </form>
  );
}
