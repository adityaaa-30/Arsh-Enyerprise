'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ChevronRight, ChevronLeft } from 'lucide-react';
import { getScooters } from '@/lib/supabase/client';
import { Scooter } from '@/lib/supabase/types';
import { formatINR } from '@/lib/utils';

export function FeaturedScootersSection() {
  const [scooters, setScooters] = useState<Scooter[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getScooters()
      .then((data) => {
        const featured = data.filter((s) => s.featured || s.is_featured);
        setScooters(featured.length > 0 ? featured : data.slice(0, 4));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-offwhite text-darktext py-16 md:py-24 px-5 sm:px-8 lg:px-12 border-t border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-10 md:space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-6 md:w-8 h-[2px] bg-brand-green" />
              <span className="eyebrow text-slate-500 text-[10px] md:text-xs">FEATURED LINEUP</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl lg:text-display-xl font-bold tracking-tight uppercase text-darktext">
              FIND YOUR RIDE.
            </h2>
          </div>
          <div className="flex items-center justify-between md:justify-end gap-4">
            <span className="md:hidden text-xs font-display text-slate-400">SWIPE TO EXPLORE →</span>
            <Link
              href="/scooters"
              className="inline-flex items-center gap-1.5 font-display text-xs font-bold tracking-wider uppercase text-brand-blue hover:text-darktext transition-colors group"
            >
              <span>VIEW CATALOGUE ({scooters.length})</span>
              <ArrowRight className="w-3.5 h-3.5 arrow-icon" />
            </Link>
          </div>
        </div>

        {/* Product Showcase: Touch Swipe Carousel on Mobile (< 768px), Grid on Desktop (≥ 768px) */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white h-[380px] animate-pulse border border-slate-200 rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="relative">
            {/* Mobile Touch Carousel / Desktop Grid */}
            <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8 overflow-x-auto md:overflow-x-visible snap-x snap-mandatory scrollbar-none pb-4 -mx-5 px-5 md:mx-0 md:px-0">
              {scooters.map((scooter) => {
                const mainImg =
                  scooter.main_image ||
                  scooter.images?.[0] ||
                  'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&q=80';
                const isAvailable = scooter.stock_status === 'AVAILABLE';
                const brandName = scooter.brand_name || 'SCOOTER';
                const modelName = scooter.model || scooter.model_name || 'Electric Model';
                const rangeVal = scooter.range || (scooter.range_km ? `${scooter.range_km} KM` : '100+ KM');
                const speedVal = scooter.top_speed || (scooter.top_speed_kmh ? `${scooter.top_speed_kmh} KM/H` : '80 KM/H');

                return (
                  <div
                    key={scooter.id}
                    className="w-[85vw] sm:w-[320px] md:w-auto shrink-0 snap-start bg-white border border-slate-200/90 rounded-xl flex flex-col justify-between p-6 shadow-card-light transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 relative"
                  >
                    {/* Top Meta: Brand & Availability */}
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <span className="eyebrow text-slate-500 text-[10px]">{brandName}</span>
                      <span
                        className={`text-[9px] font-display font-bold tracking-wider px-2 py-0.5 uppercase rounded-sm ${
                          isAvailable
                            ? 'bg-brand-greenPale text-brand-greenDark border border-brand-green/30'
                            : 'bg-slate-100 text-slate-500'
                        }`}
                      >
                        {isAvailable ? 'IN STOCK' : 'OUT OF STOCK'}
                      </span>
                    </div>

                    {/* Scooter Image Container */}
                    <div className="relative w-full h-44 sm:h-52 my-4 overflow-hidden flex items-center justify-center">
                      <Image
                        src={mainImg}
                        alt={`${brandName} ${modelName}`}
                        fill
                        sizes="(max-width: 768px) 85vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-contain transition-transform duration-500 hover:scale-105"
                      />
                    </div>

                    {/* Model & Specs */}
                    <div className="space-y-3.5 pt-3 border-t border-slate-100">
                      <h3 className="font-display text-xl font-bold uppercase text-darktext hover:text-brand-blue transition-colors">
                        {modelName}
                      </h3>

                      {/* Key Specs Pills */}
                      <div className="grid grid-cols-2 gap-3 text-xs font-display text-slate-700 bg-iceblue p-2.5 rounded-lg">
                        <div>
                          <span className="text-[9px] text-slate-500 block uppercase font-medium">RANGE</span>
                          <span className="font-bold text-darktext">{rangeVal}</span>
                        </div>
                        <div>
                          <span className="text-[9px] text-slate-500 block uppercase font-medium">TOP SPEED</span>
                          <span className="font-bold text-darktext">{speedVal}</span>
                        </div>
                      </div>

                      {/* Pricing & CTA Button */}
                      <div className="flex items-end justify-between pt-1">
                        <div>
                          <span className="text-[9px] text-slate-400 uppercase block font-display">EX-SHOWROOM</span>
                          <span className="font-display text-lg font-bold text-darktext">
                            {formatINR(scooter.price)}
                          </span>
                        </div>
                        <Link
                          href={`/scooters/${scooter.slug}`}
                          className="btn-primary text-xs !py-2 !px-3.5"
                        >
                          <span>VIEW</span>
                          <ArrowRight className="w-3.5 h-3.5 arrow-icon" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
