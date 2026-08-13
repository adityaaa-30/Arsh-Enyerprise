'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { Scooter, Brand, StockStatus } from '@/lib/supabase/types';
import { saveScooter, getBrands } from '@/lib/supabase/client';
import { slugify } from '@/lib/utils';
import { useToast } from '@/components/toast-provider';
import {
  Save,
  X,
  Plus,
  Trash2,
  Image as ImageIcon,
  Sparkles,
  Zap,
  CheckCircle2,
  Bike,
} from 'lucide-react';

interface ScooterFormProps {
  initialData?: Scooter | null;
  isEdit?: boolean;
}

export function ScooterForm({ initialData, isEdit = false }: ScooterFormProps) {
  const router = useRouter();
  const { showToast } = useToast();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(false);

  // Form State initialization
  const [formData, setFormData] = useState({
    id: initialData?.id || '',
    brand_id: initialData?.brand_id || '',
    brand_name: initialData?.brand_name || '',
    model: initialData?.model || '',
    slug: initialData?.slug || '',
    short_description: initialData?.short_description || '',
    description: initialData?.description || '',
    price: initialData?.price || 120000,
    mrp: initialData?.mrp || 130000,
    battery: initialData?.battery || '3.5 kWh Lithium-Ion',
    range: initialData?.range || '150 km',
    top_speed: initialData?.top_speed || '85 km/h',
    motor_power: initialData?.motor_power || '5.0 kW',
    charging_time: initialData?.charging_time || '4.5 Hours',
    kerb_weight: initialData?.kerb_weight || '120 kg',
    ground_clearance: initialData?.ground_clearance || '160 mm',
    seat_height: initialData?.seat_height || '780 mm',
    tyre_type: initialData?.tyre_type || 'Tubeless Alloy',
    front_brake: initialData?.front_brake || 'Disc Brake',
    rear_brake: initialData?.rear_brake || 'Drum Brake',
    suspension: initialData?.suspension || 'Telescopic Fork',
    warranty: initialData?.warranty || '3 Years / 50,000 km Warranty',
    storage_capacity: initialData?.storage_capacity || '25 Litres',
    main_image:
      initialData?.main_image ||
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop',
    stock_status: (initialData?.stock_status || 'AVAILABLE') as StockStatus,
    featured: initialData?.featured || false,
  });

  const [features, setFeatures] = useState<string[]>(
    initialData?.features || [
      'Digital Touchscreen TFT Console',
      'Regenerative Braking',
      'LED Lighting Package',
      'Reverse Mode Assist',
    ]
  );
  const [newFeature, setNewFeature] = useState('');

  const [colours, setColours] = useState<string[]>(
    initialData?.colours || ['Midnight Black', 'Stellar Blue', 'Matte White']
  );
  const [newColour, setNewColour] = useState('');

  const [gallery, setGallery] = useState<string[]>(
    initialData?.gallery || [
      'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=1200&auto=format&fit=crop',
    ]
  );
  const [newGalleryUrl, setNewGalleryUrl] = useState('');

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

  // Features list manager
  const addFeature = () => {
    if (newFeature.trim() && !features.includes(newFeature.trim())) {
      setFeatures([...features, newFeature.trim()]);
      setNewFeature('');
    }
  };
  const removeFeature = (index: number) => {
    setFeatures(features.filter((_, i) => i !== index));
  };

  // Colours list manager
  const addColour = () => {
    if (newColour.trim() && !colours.includes(newColour.trim())) {
      setColours([...colours, newColour.trim()]);
      setNewColour('');
    }
  };
  const removeColour = (index: number) => {
    setColours(colours.filter((_, i) => i !== index));
  };

  // Gallery list manager
  const addGalleryImage = () => {
    if (newGalleryUrl.trim()) {
      setGallery([...gallery, newGalleryUrl.trim()]);
      setNewGalleryUrl('');
    }
  };
  const removeGalleryImage = (index: number) => {
    setGallery(gallery.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.model.trim()) {
      showToast('Model name is required', 'error');
      return;
    }
    if (!formData.price || formData.price <= 0) {
      showToast('Please enter a valid price', 'error');
      return;
    }

    const finalSlug = formData.slug.trim() || slugify(`${formData.brand_name} ${formData.model}`);

    try {
      setLoading(true);
      await saveScooter({
        ...formData,
        slug: finalSlug,
        features,
        colours,
        gallery,
      });

      showToast(`Scooter "${formData.model}" saved successfully!`, 'success');
      router.push('/admin/scooters');
    } catch (err) {
      console.error('Error saving scooter:', err);
      showToast('Failed to save scooter details', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-5xl pb-16">
      {/* 1. BASIC INFORMATION */}
      <div className="bg-brand-card/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-brand-green/10 text-brand-green border border-brand-green/30 flex items-center justify-center">
            <Bike className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Basic Information</h2>
            <p className="text-xs text-slate-400">Brand, model name, slug, and general descriptions.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Brand */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Scooter Brand *
            </label>
            <select
              value={formData.brand_id}
              onChange={(e) => handleBrandSelect(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-green"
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
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Scooter Model Name *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. S1 Pro Gen 2"
              value={formData.model}
              onChange={(e) => setFormData({ ...formData, model: e.target.value })}
              onBlur={handleAutoSlug}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>
        </div>

        {/* Slug Generator */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-slate-300">
              URL Slug *
            </label>
            <button
              type="button"
              onClick={handleAutoSlug}
              className="text-xs text-brand-green hover:underline font-semibold"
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
            className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-brand-green"
          />
        </div>

        {/* Short Description */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Short Description (Card Summary) *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Next-gen hyper-performance electric scooter with 195km range."
            value={formData.short_description}
            onChange={(e) => setFormData({ ...formData, short_description: e.target.value })}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-green"
          />
        </div>

        {/* Full Description */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Full Description (Details Page)
          </label>
          <textarea
            rows={4}
            placeholder="Detailed description of performance, riding comfort, smart features, and warranty highlights..."
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-green resize-none"
          />
        </div>
      </div>

      {/* 2. PRICING & INVENTORY */}
      <div className="bg-brand-card/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue border border-brand-blue/30 flex items-center justify-center">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Pricing & Stock Status</h2>
            <p className="text-xs text-slate-400">Ex-showroom pricing, MRP, stock status, and homepage featuring.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Ex-Showroom Price (₹) *
            </label>
            <input
              type="number"
              required
              placeholder="139999"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white font-bold focus:outline-none focus:border-brand-green"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Original MRP / List Price (₹)
            </label>
            <input
              type="number"
              placeholder="149999"
              value={formData.mrp}
              onChange={(e) => setFormData({ ...formData, mrp: Number(e.target.value) })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
          {/* Stock Status */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Stock Availability
            </label>
            <div className="flex items-center gap-4">
              <label className="flex items-center gap-2 cursor-pointer bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-xl text-xs text-slate-300 font-semibold">
                <input
                  type="radio"
                  name="stock_status"
                  value="AVAILABLE"
                  checked={formData.stock_status === 'AVAILABLE'}
                  onChange={() => setFormData({ ...formData, stock_status: 'AVAILABLE' })}
                  className="accent-brand-green"
                />
                <span className="text-brand-green font-bold">AVAILABLE</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-xl text-xs text-slate-300 font-semibold">
                <input
                  type="radio"
                  name="stock_status"
                  value="OUT_OF_STOCK"
                  checked={formData.stock_status === 'OUT_OF_STOCK'}
                  onChange={() => setFormData({ ...formData, stock_status: 'OUT_OF_STOCK' })}
                  className="accent-rose-500"
                />
                <span className="text-rose-400 font-bold">OUT OF STOCK</span>
              </label>
            </div>
          </div>

          {/* Featured Toggle */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-2">
              Homepage Featured Status
            </label>
            <label className="flex items-center gap-3 cursor-pointer bg-slate-900 border border-slate-800 px-4 py-2.5 rounded-xl text-xs text-slate-300 font-semibold w-fit">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                className="w-4 h-4 accent-brand-green rounded"
              />
              <span>Feature on Homepage</span>
            </label>
          </div>
        </div>
      </div>

      {/* 3. TECHNICAL SPECIFICATIONS */}
      <div className="bg-brand-card/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 border border-purple-500/30 flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Technical Specifications</h2>
            <p className="text-xs text-slate-400">Battery capacity, range, speed, motor power, charging time, etc.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Battery Capacity *</label>
            <input
              type="text"
              required
              placeholder="e.g. 4.0 kWh Lithium-ion"
              value={formData.battery}
              onChange={(e) => setFormData({ ...formData, battery: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Certified Range *</label>
            <input
              type="text"
              required
              placeholder="e.g. 195 km"
              value={formData.range}
              onChange={(e) => setFormData({ ...formData, range: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Top Speed *</label>
            <input
              type="text"
              required
              placeholder="e.g. 120 km/h"
              value={formData.top_speed}
              onChange={(e) => setFormData({ ...formData, top_speed: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Motor Power *</label>
            <input
              type="text"
              required
              placeholder="e.g. 11 kW Peak Power"
              value={formData.motor_power}
              onChange={(e) => setFormData({ ...formData, motor_power: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Charging Time *</label>
            <input
              type="text"
              required
              placeholder="e.g. 6.5 Hours"
              value={formData.charging_time}
              onChange={(e) => setFormData({ ...formData, charging_time: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Kerb Weight</label>
            <input
              type="text"
              placeholder="e.g. 116 kg"
              value={formData.kerb_weight}
              onChange={(e) => setFormData({ ...formData, kerb_weight: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Ground Clearance</label>
            <input
              type="text"
              placeholder="e.g. 160 mm"
              value={formData.ground_clearance}
              onChange={(e) => setFormData({ ...formData, ground_clearance: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Seat Height</label>
            <input
              type="text"
              placeholder="e.g. 805 mm"
              value={formData.seat_height}
              onChange={(e) => setFormData({ ...formData, seat_height: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Tyre Type</label>
            <input
              type="text"
              placeholder="e.g. Tubeless (110/70-12)"
              value={formData.tyre_type}
              onChange={(e) => setFormData({ ...formData, tyre_type: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Front Brake</label>
            <input
              type="text"
              placeholder="e.g. Hydraulic Disc"
              value={formData.front_brake}
              onChange={(e) => setFormData({ ...formData, front_brake: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Rear Brake</label>
            <input
              type="text"
              placeholder="e.g. Hydraulic Disc"
              value={formData.rear_brake}
              onChange={(e) => setFormData({ ...formData, rear_brake: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">Warranty</label>
            <input
              type="text"
              placeholder="e.g. 8 Years / 80,000 km Warranty"
              value={formData.warranty}
              onChange={(e) => setFormData({ ...formData, warranty: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>
        </div>
      </div>

      {/* 4. DYNAMIC FEATURES & COLOURS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Features Manager */}
        <div className="bg-brand-card/90 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-white">Scooter Features</h3>
          
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Add feature (e.g. Cruise Control)..."
              value={newFeature}
              onChange={(e) => setNewFeature(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-brand-green"
            />
            <button
              type="button"
              onClick={addFeature}
              className="bg-brand-green text-brand-dark font-bold text-xs px-4 py-2.5 rounded-xl hover:brightness-110"
            >
              + Add
            </button>
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-white"
              >
                <span>{feat}</span>
                <button
                  type="button"
                  onClick={() => removeFeature(idx)}
                  className="text-slate-400 hover:text-rose-400 p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Colours Manager */}
        <div className="bg-brand-card/90 border border-slate-800 rounded-3xl p-6 space-y-4">
          <h3 className="text-lg font-bold text-white">Available Colours</h3>

          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Add colour (e.g. Stellar Blue)..."
              value={newColour}
              onChange={(e) => setNewColour(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-700/80 rounded-xl px-3.5 py-2 text-sm text-white focus:outline-none focus:border-brand-green"
            />
            <button
              type="button"
              onClick={addColour}
              className="bg-brand-blue text-white font-bold text-xs px-4 py-2.5 rounded-xl hover:brightness-110"
            >
              + Add
            </button>
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {colours.map((col, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-white"
              >
                <span>{col}</span>
                <button
                  type="button"
                  onClick={() => removeColour(idx)}
                  className="text-slate-400 hover:text-rose-400 p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. IMAGES & GALLERY */}
      <div className="bg-brand-card/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
            <ImageIcon className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Image Uploads & Gallery</h2>
            <p className="text-xs text-slate-400">Set primary cover image URL and extra gallery angles.</p>
          </div>
        </div>

        {/* Main Image */}
        <div>
          <label className="block text-xs font-semibold text-slate-300 mb-1.5">
            Main Cover Image URL *
          </label>
          <input
            type="url"
            required
            placeholder="https://images.unsplash.com/..."
            value={formData.main_image}
            onChange={(e) => setFormData({ ...formData, main_image: e.target.value })}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-green"
          />
          {formData.main_image && (
            <div className="mt-3 relative aspect-[16/9] max-w-xs rounded-xl overflow-hidden border border-slate-700">
              <Image src={formData.main_image} alt="Preview" fill className="object-cover" />
            </div>
          )}
        </div>

        {/* Gallery Images */}
        <div className="space-y-3 pt-2">
          <label className="block text-xs font-semibold text-slate-300">
            Gallery Image URLs
          </label>

          <div className="flex items-center gap-2">
            <input
              type="url"
              placeholder="Paste additional gallery image URL..."
              value={newGalleryUrl}
              onChange={(e) => setNewGalleryUrl(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-brand-green"
            />
            <button
              type="button"
              onClick={addGalleryImage}
              className="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl"
            >
              Add to Gallery
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            {gallery.map((img, idx) => (
              <div key={idx} className="relative aspect-[4/3] rounded-xl overflow-hidden border border-slate-700 group">
                <Image src={img} alt={`Gallery ${idx + 1}`} fill className="object-cover" />
                <button
                  type="button"
                  onClick={() => removeGalleryImage(idx)}
                  className="absolute top-2 right-2 p-1.5 rounded-lg bg-black/80 text-rose-400 hover:bg-rose-600 hover:text-white transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FORM ACTION FOOTER */}
      <div className="flex items-center justify-end gap-4 pt-4 border-t border-slate-800">
        <button
          type="button"
          onClick={() => router.push('/admin/scooters')}
          className="bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold text-sm px-6 py-3 rounded-xl border border-slate-800"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-green to-emerald-500 text-brand-dark font-extrabold text-sm px-8 py-3.5 rounded-xl shadow-glow hover:brightness-110 transition-all disabled:opacity-60"
        >
          <Save className="w-4 h-4" />
          <span>{loading ? 'Saving Scooter...' : isEdit ? 'Update Scooter' : 'Save New Scooter'}</span>
        </button>
      </div>
    </form>
  );
}
