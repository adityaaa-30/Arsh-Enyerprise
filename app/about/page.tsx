'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { getSettings } from '@/lib/supabase/client';
import { BusinessSettings } from '@/lib/supabase/types';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { ArrowRight, ShieldCheck, Award, Headphones, MessageSquare } from 'lucide-react';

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
            <span className="eyebrow text-darktext font-bold text-xs tracking-widest">OUR MISSION</span>
          </div>
          <h1 className="font-display text-display-xl font-bold uppercase tracking-tight text-darktext text-balance">
            WE MAKE CHOOSING YOUR NEXT RIDE SIMPLE.
          </h1>
          <p className="text-slate-800 text-base sm:text-lg max-w-2xl font-medium leading-relaxed">
            Arsh Enterprise is Kolkata&apos;s trusted multi-brand electric two-wheeler dealership committed to transparent specs, certified battery ranges, and dedicated dealership service.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                num: '01',
                title: 'GENUINE MULTI-BRAND DEALERSHIP',
                description:
                  'We connect riders directly with top electric scooter manufacturers including OLA Electric, Ather Energy, TVS, Chetak, and Hero. Every vehicle is backed by official manufacturer warranties and clear pricing.',
                icon: ShieldCheck,
                accent: 'text-brand-green',
              },
              {
                num: '02',
                title: 'TRANSPARENT SPECIFICATIONS',
                description:
                  'No confusing jargon or exaggerated range claims. We provide certified battery capacities, real-world range estimates, charging times, and clear ex-showroom pricing for every model.',
                icon: Award,
                accent: 'text-blue-400',
              },
              {
                num: '03',
                title: 'END-TO-END DEALERSHIP SUPPORT',
                description:
                  'Our local Kolkata showroom team assists with test ride scheduling, financing documentation, vehicle delivery, and ongoing service guidance throughout your ownership journey.',
                icon: Headphones,
                accent: 'text-brand-green',
              },
              {
                num: '04',
                title: 'FAST WHATSAPP & ONLINE ENQUIRIES',
                description:
                  'Get stock updates, color availability, or request call-backs instantly via our digital enquiry workflow or direct WhatsApp channel.',
                icon: MessageSquare,
                accent: 'text-blue-400',
              },
            ].map((item) => {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.num}
                  className="bg-white border border-slate-200/90 rounded-2xl p-8 space-y-5 shadow-card-light hover:shadow-card-hover hover:border-brand-blue/30 transition-all duration-300 group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      {/* Polished Navy Blue Square Box */}
                      <div className="w-12 h-12 rounded-xl bg-brand-blueDark border border-slate-700/40 flex items-center justify-center shadow-md shadow-slate-900/10 group-hover:bg-brand-blue group-hover:border-brand-blue group-hover:scale-105 transition-all duration-300">
                        <IconComponent className={`w-6 h-6 ${item.accent} group-hover:text-white transition-colors`} />
                      </div>
                      <span className="font-display font-bold text-xs tracking-widest text-slate-400 group-hover:text-brand-blue transition-colors">
                        {item.num}
                      </span>
                    </div>

                    <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-darktext tracking-tight group-hover:text-brand-blue transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed font-medium">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Showroom Location Banner */}
          <div
            className="p-8 sm:p-12 space-y-6 flex flex-col md:flex-row md:items-center justify-between gap-8 rounded-2xl shadow-sm"
            style={{ backgroundColor: '#F1F5F9', border: '2px solid #CBD5E1' }}
          >
            <div className="space-y-3 max-w-xl">
              <span
                className="eyebrow text-xs tracking-widest block font-extrabold"
                style={{ color: '#174EA6', fontSize: '0.85rem' }}
              >
                VISIT SHOWROOM
              </span>
              <h2
                className="font-display text-display-md font-bold uppercase"
                style={{ color: '#0D1B34', fontSize: '2.25rem', lineHeight: '1.2' }}
              >
                EXPLORE IN PERSON.
              </h2>
              <p
                className="text-base font-semibold leading-relaxed"
                style={{ color: '#0F172A' }}
              >
                {settings?.address || 'Arsh Enterprise Scooter Dealership, Main GT Road, Near Central Bus Terminus, Kolkata, West Bengal - 700001'}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link href="/scooters" className="btn-primary text-xs tracking-wider">
                <span>VIEW LINEUP</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact"
                className="btn-secondary text-xs tracking-wider"
                style={{ color: '#0D1B34', borderColor: '#0D1B34' }}
              >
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
