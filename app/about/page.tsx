'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { getSettings } from '@/lib/supabase/client';
import { BusinessSettings } from '@/lib/supabase/types';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { ShieldCheck, HeartHandshake, Zap, FileCheck2, ArrowRight } from 'lucide-react';

export default function AboutPage() {
  const [settings, setSettings] = useState<BusinessSettings | null>(null);

  useEffect(() => {
    getSettings().then(setSettings).catch(console.error);
  }, []);

  return (
    <div className="min-h-screen bg-offwhite text-darktext">
      <section className="bg-gradient-to-b from-white via-slate-50 to-blue-50/40 text-darktext pt-32 pb-16 px-6 sm:px-8 lg:px-12 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[2px] bg-brand-green" />
            <span className="eyebrow text-slate-500">OUR MISSION</span>
          </div>
          <h1 className="font-display text-display-xl font-bold uppercase tracking-tight text-darktext text-balance">
            WE MAKE CHOOSING YOUR NEXT RIDE SIMPLE.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-2xl font-normal">
            Arsh Enterprise is Kolkata&apos;s trusted multi-brand electric two-wheeler dealership committed to transparent specs, certified battery ranges, and dedicated dealership service.
          </p>
        </div>
      </section>

      {/* 2. Editorial Principles Grid (Off-White section) */}
      <section className="py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            <div className="bg-white border border-slate-200 p-8 space-y-4">
              <div className="w-10 h-10 bg-navy text-green-brand flex items-center justify-center font-display font-bold text-xs">
                01
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-darktext">
                GENUINE MULTI-BRAND DEALERSHIP
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                We connect riders directly with top electric scooter manufacturers including OLA Electric, Ather Energy, TVS, Chetak, and Hero. Every vehicle is backed by official manufacturer warranties and clear pricing.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-8 space-y-4">
              <div className="w-10 h-10 bg-navy text-blue-light flex items-center justify-center font-display font-bold text-xs">
                02
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-darktext">
                TRANSPARENT SPECIFICATIONS
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                No confusing jargon or exaggerated range claims. We provide certified battery capacities, real-world range estimates, charging times, and clear ex-showroom pricing for every model.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-8 space-y-4">
              <div className="w-10 h-10 bg-navy text-green-brand flex items-center justify-center font-display font-bold text-xs">
                03
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-darktext">
                END-TO-END DEALERSHIP SUPPORT
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Our local Kolkata showroom team assists with test ride scheduling, financing documentation, vehicle delivery, and ongoing service guidance throughout your ownership journey.
              </p>
            </div>

            <div className="bg-white border border-slate-200 p-8 space-y-4">
              <div className="w-10 h-10 bg-navy text-blue-light flex items-center justify-center font-display font-bold text-xs">
                04
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-darktext">
                FAST WHATSAPP & ONLINE ENQUIRIES
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Get stock updates, color availability, or request call-backs instantly via our digital enquiry workflow or direct WhatsApp channel.
              </p>
            </div>

          </div>

          {/* Showroom Location Banner */}
          <div className="bg-navy text-white p-8 sm:p-12 space-y-6 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="eyebrow text-green-brand">VISIT SHOWROOM</span>
              <h2 className="font-display text-display-md font-bold uppercase text-white">
                EXPLORE IN PERSON.
              </h2>
              <p className="text-xs text-slate-300">
                {settings?.address || 'Main GT Road, Near Central Bus Terminus, Kolkata, West Bengal - 700001'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link href="/scooters" className="btn-primary text-xs tracking-wider">
                <span>VIEW LINEUP</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="btn-ghost text-xs tracking-wider">
                <span>CONTACT US</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <WhatsAppButton variant="floating" />
    </div>
  );
}
