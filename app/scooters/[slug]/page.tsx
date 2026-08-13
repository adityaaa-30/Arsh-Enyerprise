'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getScooterBySlug, getSettings } from '@/lib/supabase/client';
import { Scooter, BusinessSettings } from '@/lib/supabase/types';
import { formatINR } from '@/lib/utils';
import { ScooterGallery } from '@/components/scooter-gallery';
import { WhatsAppButton } from '@/components/whatsapp-button';
import {
  BatteryCharging,
  Gauge,
  Zap,
  Clock,
  Weight,
  ShieldCheck,
  PhoneCall,
  CheckCircle2,
  ChevronLeft,
  Ruler,
  Disc,
  Shield,
  Briefcase,
  ArrowRight,
} from 'lucide-react';

export default function ScooterDetailsPage() {
  const params = useParams();
  const slug = params?.slug as string;

  const [scooter, setScooter] = useState<Scooter | null>(null);
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadDetails() {
      if (!slug) return;
      try {
        const [scooterData, settingsData] = await Promise.all([
          getScooterBySlug(slug),
          getSettings(),
        ]);
        setScooter(scooterData);
        setSettings(settingsData);
      } catch (err) {
        console.error('Error loading scooter details:', err);
      } finally {
        setLoading(false);
      }
    }
    loadDetails();

    const handleDataChange = () => loadDetails();
    window.addEventListener('arsh_data_changed', handleDataChange);
    return () => window.removeEventListener('arsh_data_changed', handleDataChange);
  }, [slug]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-5 sm:px-8">
        <div className="h-[400px] bg-white animate-pulse border border-slate-200 rounded-xl" />
      </div>
    );
  }

  if (!scooter) {
    return (
      <div className="pt-36 pb-20 max-w-lg mx-auto text-center space-y-4 px-5">
        <h2 className="font-display text-2xl font-bold uppercase text-darktext">VEHICLE NOT FOUND</h2>
        <p className="text-sm text-slate-500">
          The requested scooter model could not be found or has been updated in inventory.
        </p>
        <Link
          href="/scooters"
          className="btn-primary inline-flex items-center gap-2 text-xs tracking-wider"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>BACK TO CATALOGUE</span>
        </Link>
      </div>
    );
  }

  const isAvailable = scooter.stock_status === 'AVAILABLE';
  const brandName = scooter.brand_name || 'SCOOTER';
  const modelName = scooter.model_name || scooter.model || 'Model';

  const additionalSpecs =
    scooter.specs && scooter.specs.length > 0
      ? scooter.specs
          .filter((s) => Boolean(s.label.trim() && s.value.trim()))
          .map((s) => ({
            label: s.label,
            value: s.value,
            icon: s.label.toLowerCase().includes('warranty')
              ? ShieldCheck
              : s.label.toLowerCase().includes('brake') || s.label.toLowerCase().includes('tyre')
              ? Disc
              : s.label.toLowerCase().includes('storage') || s.label.toLowerCase().includes('boot')
              ? Briefcase
              : s.label.toLowerCase().includes('clearance') || s.label.toLowerCase().includes('height')
              ? Ruler
              : Shield,
          }))
      : [
          { label: 'Ground Clearance', value: scooter.ground_clearance, icon: Ruler },
          { label: 'Seat Height', value: scooter.seat_height, icon: Ruler },
          { label: 'Tyre Type', value: scooter.tyre_type, icon: Disc },
          { label: 'Front Brake', value: scooter.front_brake, icon: Disc },
          { label: 'Rear Brake', value: scooter.rear_brake, icon: Disc },
          { label: 'Suspension', value: scooter.suspension, icon: Shield },
          { label: 'Warranty', value: scooter.warranty, icon: ShieldCheck },
          { label: 'Storage Capacity', value: scooter.storage_capacity, icon: Briefcase },
        ].filter((spec) => Boolean(spec.value && spec.value.trim()));

  return (
    <div className="min-h-screen bg-offwhite text-darktext overflow-x-hidden">
      
      {/* 1. Automotive Minimal Header Section */}
      <section className="bg-gradient-to-b from-white via-slate-50 to-blue-50/30 text-darktext pt-24 sm:pt-28 pb-8 sm:pb-12 px-5 sm:px-8 lg:px-12 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto space-y-3 sm:space-y-5">
          
          {/* Compact Single-line Breadcrumb */}
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] sm:text-xs font-medium tracking-[0.06em] text-slate-500 overflow-hidden whitespace-nowrap">
            <Link href="/scooters" className="hover:text-brand-blue transition-colors shrink-0">
              Scooters
            </Link>
            <span className="text-slate-300 shrink-0">/</span>
            <span className="text-slate-600 font-semibold shrink-0">{brandName}</span>
            <span className="text-slate-300 shrink-0">/</span>
            <span className="text-[#0F1B35] font-semibold truncate max-w-[140px] sm:max-w-none">
              {modelName}
            </span>
          </nav>

          {/* Heading Block & Stock Badge */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-1">
            <div className="space-y-1.5 max-w-3xl">
              {/* Refined Brand Label */}
              <span className="block text-[11px] sm:text-xs font-semibold tracking-[0.15em] uppercase text-brand-green">
                {brandName}
              </span>

              {/* Automotive Product Title */}
              <h1 className="font-display text-[28px] sm:text-[36px] md:text-5xl font-extrabold leading-[1.08] tracking-[-0.02em] text-[#0F1B35] text-balance">
                {modelName}
              </h1>

              {/* Stock Status Badge */}
              <div className="pt-2">
                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full border ${
                    isAvailable
                      ? 'bg-[#F0FDF4] text-[#15803D] border-[#BBE7C5]'
                      : 'bg-slate-100 text-slate-500 border-slate-200'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${isAvailable ? 'bg-[#22C55E]' : 'bg-slate-400'}`} />
                  <span>{isAvailable ? 'IN STOCK & READY' : 'OUT OF STOCK'}</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Product Showcase & Specifications Grid */}
      <section className="pt-8 pb-12 md:py-16 px-5 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-12 md:space-y-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Left Image Gallery */}
            <div className="lg:col-span-7">
              <ScooterGallery
                mainImage={scooter.images?.[0] || scooter.main_image}
                galleryImages={scooter.images || scooter.gallery || []}
                alt={`${brandName} ${modelName}`}
              />
            </div>

            {/* Right Sticky Purchase Panel */}
            <div className="lg:col-span-5 bg-white border border-slate-200/90 rounded-xl p-6 sm:p-8 space-y-6 shadow-card-light">
              <div className="space-y-1">
                <span className="eyebrow text-slate-400 text-[10px]">EX-SHOWROOM PRICE</span>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-3xl sm:text-4xl font-bold text-darktext">
                    {formatINR(scooter.price)}
                  </span>
                  {scooter.mrp && scooter.mrp > scooter.price && (
                    <span className="text-sm font-display text-slate-400 line-through">
                      {formatINR(scooter.mrp)}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 leading-normal pt-1">
                  * Indicative ex-showroom Kolkata price. Contact showroom for exact on-road quote & financing.
                </p>
              </div>

              {scooter.short_description && (
                <p className="text-xs text-slate-600 leading-relaxed border-t border-b border-slate-100 py-4 font-normal">
                  {scooter.short_description}
                </p>
              )}

              {/* Action Buttons */}
              <div className="space-y-3">
                <Link
                  href="/contact"
                  className="btn-primary w-full justify-center text-xs tracking-wider !py-3"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>CONTACT SHOWROOM</span>
                </Link>

                <WhatsAppButton
                  phone={settings?.whatsapp}
                  scooterModel={`${brandName} ${modelName}`}
                  variant="outline"
                  className="w-full text-center"
                />
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-3 text-xs font-display text-slate-600 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-brand-green" />
                  <span className="text-[11px]">OFFICIAL WARRANTY</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-brand-blue" />
                  <span className="text-[11px]">INSTANT DELIVERY</span>
                </div>
              </div>
            </div>
          </div>

          {/* KEY SPECIFICATIONS GRID */}
          <div className="space-y-6 pt-8 border-t border-slate-200">
            <div className="space-y-2">
              <span className="eyebrow text-brand-blue">TECHNICAL DATA</span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold uppercase text-darktext">
                KEY SPECIFICATIONS.
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {scooter.range_km && (
                <div className="bg-white border border-slate-200/80 rounded-xl p-4 space-y-2">
                  <BatteryCharging className="w-5 h-5 text-brand-blue" />
                  <span className="eyebrow text-[9px] text-slate-400 block">RANGE</span>
                  <span className="font-display text-base font-bold text-darktext">{scooter.range_km} KM</span>
                </div>
              )}

              {scooter.top_speed_kmh && (
                <div className="bg-white border border-slate-200/80 rounded-xl p-4 space-y-2">
                  <Gauge className="w-5 h-5 text-brand-blue" />
                  <span className="eyebrow text-[9px] text-slate-400 block">TOP SPEED</span>
                  <span className="font-display text-base font-bold text-darktext">{scooter.top_speed_kmh} KM/H</span>
                </div>
              )}

              {scooter.battery_capacity && (
                <div className="bg-white border border-slate-200/80 rounded-xl p-4 space-y-2">
                  <Zap className="w-5 h-5 text-brand-blue" />
                  <span className="eyebrow text-[9px] text-slate-400 block">BATTERY</span>
                  <span className="font-display text-base font-bold text-darktext">{scooter.battery_capacity}</span>
                </div>
              )}

              {scooter.charging_time && (
                <div className="bg-white border border-slate-200/80 rounded-xl p-4 space-y-2">
                  <Clock className="w-5 h-5 text-brand-blue" />
                  <span className="eyebrow text-[9px] text-slate-400 block">CHARGE TIME</span>
                  <span className="font-display text-base font-bold text-darktext">{scooter.charging_time}</span>
                </div>
              )}

              {scooter.motor_power && (
                <div className="bg-white border border-slate-200/80 rounded-xl p-4 space-y-2">
                  <Zap className="w-5 h-5 text-brand-green" />
                  <span className="eyebrow text-[9px] text-slate-400 block">MOTOR POWER</span>
                  <span className="font-display text-base font-bold text-darktext">{scooter.motor_power}</span>
                </div>
              )}

              {scooter.kerb_weight && (
                <div className="bg-white border border-slate-200/80 rounded-xl p-4 space-y-2">
                  <Weight className="w-5 h-5 text-brand-blue" />
                  <span className="eyebrow text-[9px] text-slate-400 block">KERB WEIGHT</span>
                  <span className="font-display text-base font-bold text-darktext">{scooter.kerb_weight}</span>
                </div>
              )}
            </div>
          </div>

          {/* MOBILE SPECIFICATIONS LIST ROWS */}
          {additionalSpecs.length > 0 && (
            <div className="space-y-6 pt-6 border-t border-slate-200">
              <h3 className="font-display text-lg font-bold uppercase text-darktext">
                ADDITIONAL VEHICLE DETAILS
              </h3>
              <div className="bg-white border border-slate-200/90 rounded-xl divide-y divide-slate-100 overflow-hidden">
                {additionalSpecs.map((spec) => {
                  const IconComp = spec.icon;
                  return (
                    <div key={spec.label} className="p-4 flex items-center justify-between text-xs font-display">
                      <div className="flex items-center gap-2.5 text-slate-600">
                        <IconComp className="w-4 h-4 text-brand-blue" />
                        <span>{spec.label}</span>
                      </div>
                      <span className="font-bold text-darktext">{spec.value}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* KEY FEATURES LIST */}
          {scooter.features && scooter.features.length > 0 && (
            <div className="space-y-6 pt-6 border-t border-slate-200">
              <h3 className="font-display text-lg font-bold uppercase text-darktext">
                KEY FEATURES & HIGHLIGHTS
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {scooter.features.map((feat, idx) => (
                  <div key={idx} className="bg-white border border-slate-200/80 rounded-lg p-3.5 flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" />
                    <span className="text-xs font-display font-medium text-darktext">{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>



      <WhatsAppButton variant="floating" scooterModel={`${brandName} ${modelName}`} />
    </div>
  );
}
