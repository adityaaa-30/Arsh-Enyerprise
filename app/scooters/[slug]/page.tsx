'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getScooterBySlug, getSettings } from '@/lib/supabase/client';
import { Scooter, BusinessSettings } from '@/lib/supabase/types';
import { formatINR } from '@/lib/utils';
import { ScooterGallery } from '@/components/scooter-gallery';
import { EnquiryModal } from '@/components/enquiry-modal';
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
  const [enquiryOpen, setEnquiryOpen] = useState(false);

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
      <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
        <div className="h-[500px] bg-white animate-pulse border border-slate-200" />
      </div>
    );
  }

  if (!scooter) {
    return (
      <div className="pt-36 pb-20 max-w-lg mx-auto text-center space-y-4 px-6">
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

  // Dynamic secondary specifications
  const additionalSpecs = [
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
    <div className="min-h-screen bg-offwhite text-darktext">
      
      {/* 1. Dark Hero Header Section */}
      <section className="bg-navy text-white pt-28 pb-16 px-6 sm:px-8 lg:px-12 border-b border-slate-800">
        <div className="max-w-7xl mx-auto space-y-6">
          
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 eyebrow text-slate-400 text-[10px]">
            <Link href="/scooters" className="hover:text-white transition-colors">
              SCOOTERS
            </Link>
            <span>/</span>
            <span className="text-white font-bold">{brandName}</span>
            <span>/</span>
            <span className="text-blue-light font-bold">{modelName}</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2">
              <span className="eyebrow text-green-brand text-xs">{brandName}</span>
              <h1 className="font-display text-display-xl font-bold uppercase tracking-tight text-white">
                {modelName}
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <span
                className={`text-xs font-display font-semibold tracking-wider px-3 py-1.5 uppercase ${
                  isAvailable
                    ? 'bg-green-pale text-green-dark border border-green-brand/40'
                    : 'bg-slate-800 text-slate-400 border border-slate-700'
                }`}
              >
                {isAvailable ? 'IN STOCK & READY' : 'OUT OF STOCK'}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Main Product Showcase & Specifications Grid */}
      <section className="py-16 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-16">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Image Gallery */}
            <div className="lg:col-span-7">
              <ScooterGallery
                mainImage={scooter.images?.[0] || scooter.main_image}
                galleryImages={scooter.images || scooter.gallery || []}
                alt={`${brandName} ${modelName}`}
              />
            </div>

            {/* Right Sticky Purchase Panel */}
            <div className="lg:col-span-5 bg-white border border-slate-200 p-8 space-y-8 shadow-sm">
              <div className="space-y-2">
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
                <p className="text-[11px] text-slate-500 leading-normal">
                  * Indicative ex-showroom Kolkata price. Contact showroom for exact on-road quote & insurance.
                </p>
              </div>

              {scooter.short_description && (
                <p className="text-xs text-slate-600 leading-relaxed border-t border-b border-slate-100 py-4 font-normal">
                  {scooter.short_description}
                </p>
              )}

              {/* Action Buttons */}
              <div className="space-y-3">
                <button
                  onClick={() => setEnquiryOpen(true)}
                  className="btn-primary w-full justify-center text-xs tracking-wider !py-3.5"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>BOOK TEST RIDE / ENQUIRE</span>
                </button>

                <WhatsAppButton
                  phone={settings?.whatsapp}
                  scooterModel={`${brandName} ${modelName}`}
                  variant="outline"
                  className="w-full text-center"
                />
              </div>

              {/* Quick Trust Badges */}
              <div className="grid grid-cols-2 gap-3 text-xs font-display text-slate-600 pt-2 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-green-brand" />
                  <span className="text-[11px]">OFFICIAL WARRANTY</span>
                </div>
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-blue-brand" />
                  <span className="text-[11px]">INSTANT DELIVERY</span>
                </div>
              </div>
            </div>
          </div>

          {/* KEY SPECIFICATIONS GRID */}
          <div className="space-y-6 pt-12 border-t border-slate-200">
            <div className="space-y-2">
              <span className="eyebrow text-blue-brand">TECHNICAL DATA</span>
              <h2 className="font-display text-display-md font-bold uppercase text-darktext">
                KEY SPECIFICATIONS.
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {scooter.range_km && (
                <div className="bg-white border border-slate-200 p-5 space-y-2">
                  <BatteryCharging className="w-5 h-5 text-blue-brand" />
                  <span className="eyebrow text-[9px] text-slate-400 block">RANGE</span>
                  <span className="font-display text-base font-bold text-darktext">{scooter.range_km} KM</span>
                </div>
              )}

              {scooter.top_speed_kmh && (
                <div className="bg-white border border-slate-200 p-5 space-y-2">
                  <Gauge className="w-5 h-5 text-blue-brand" />
                  <span className="eyebrow text-[9px] text-slate-400 block">TOP SPEED</span>
                  <span className="font-display text-base font-bold text-darktext">{scooter.top_speed_kmh} KM/H</span>
                </div>
              )}

              {scooter.battery_capacity && (
                <div className="bg-white border border-slate-200 p-5 space-y-2">
                  <Zap className="w-5 h-5 text-blue-brand" />
                  <span className="eyebrow text-[9px] text-slate-400 block">BATTERY</span>
                  <span className="font-display text-base font-bold text-darktext">{scooter.battery_capacity}</span>
                </div>
              )}

              {scooter.charging_time && (
                <div className="bg-white border border-slate-200 p-5 space-y-2">
                  <Clock className="w-5 h-5 text-blue-brand" />
                  <span className="eyebrow text-[9px] text-slate-400 block">CHARGING TIME</span>
                  <span className="font-display text-base font-bold text-darktext">{scooter.charging_time}</span>
                </div>
              )}

              {scooter.motor_power && (
                <div className="bg-white border border-slate-200 p-5 space-y-2">
                  <Zap className="w-5 h-5 text-blue-brand" />
                  <span className="eyebrow text-[9px] text-slate-400 block">MOTOR POWER</span>
                  <span className="font-display text-base font-bold text-darktext">{scooter.motor_power}</span>
                </div>
              )}

              {scooter.kerb_weight && (
                <div className="bg-white border border-slate-200 p-5 space-y-2">
                  <Weight className="w-5 h-5 text-blue-brand" />
                  <span className="eyebrow text-[9px] text-slate-400 block">KERB WEIGHT</span>
                  <span className="font-display text-base font-bold text-darktext">{scooter.kerb_weight}</span>
                </div>
              )}
            </div>
          </div>

          {/* DYNAMIC FEATURES LIST */}
          {scooter.features && scooter.features.length > 0 && (
            <div className="space-y-6 pt-12 border-t border-slate-200">
              <div className="space-y-2">
                <span className="eyebrow text-blue-brand">EQUIPMENT & TECHNOLOGY</span>
                <h2 className="font-display text-display-md font-bold uppercase text-darktext">
                  HIGHLIGHT FEATURES.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {scooter.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-4 bg-white border border-slate-200 font-display text-xs font-semibold text-darktext uppercase"
                  >
                    <CheckCircle2 className="w-4 h-4 text-green-brand shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ADDITIONAL SPECIFICATIONS TABLE */}
          {additionalSpecs.length > 0 && (
            <div className="space-y-6 pt-12 border-t border-slate-200">
              <div className="space-y-2">
                <span className="eyebrow text-blue-brand">DIMENSIONS & CYCLE PARTS</span>
                <h2 className="font-display text-display-md font-bold uppercase text-darktext">
                  DETAILED DATA.
                </h2>
              </div>

              <div className="bg-white border border-slate-200 overflow-hidden">
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
                  {additionalSpecs.map((spec, idx) => {
                    const Icon = spec.icon;
                    return (
                      <div key={idx} className="flex items-center justify-between p-4 text-xs font-display">
                        <div className="flex items-center gap-2 text-slate-500 uppercase">
                          <Icon className="w-4 h-4 text-blue-brand" />
                          <span>{spec.label}</span>
                        </div>
                        <span className="font-bold text-darktext uppercase text-right">{spec.value}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* DESCRIPTION SECTION */}
          {scooter.description && (
            <div className="space-y-4 pt-12 border-t border-slate-200">
              <h2 className="font-display text-display-md font-bold uppercase text-darktext">
                ABOUT {brandName} {modelName}.
              </h2>
              <div className="bg-white border border-slate-200 p-8 text-slate-600 text-sm leading-relaxed whitespace-pre-line font-normal">
                {scooter.description}
              </div>
            </div>
          )}
        </div>
      </section>

      <WhatsAppButton
        variant="floating"
        scooterModel={`${brandName} ${modelName}`}
        phone={settings?.whatsapp}
      />

      <EnquiryModal
        isOpen={enquiryOpen}
        onClose={() => setEnquiryOpen(false)}
        scooterId={scooter.id}
        scooterBrand={brandName}
        scooterModel={modelName}
      />
    </div>
  );
}
