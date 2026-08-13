'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Gauge, Zap, Check } from 'lucide-react';
import { getScooters } from '@/lib/supabase/client';
import { Scooter } from '@/lib/supabase/types';
import { formatINR } from '@/lib/utils';

export function FeaturedScootersSection() {
  const [scooters, setScooters] = useState<Scooter[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getScooters()
      .then((data) => {
        const featured = data.filter((s) => s.is_featured);
        setScooters(featured.length > 0 ? featured : data.slice(0, 3));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-offwhite text-darktext py-24 px-6 sm:px-8 lg:px-12 border-t border-softgrey">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Transition Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-slate-300 pb-10">
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[2px] bg-blue-brand" />
              <span className="eyebrow text-slate-600">FEATURED LINEUP</span>
            </div>
            <h2 className="font-display text-display-xl font-bold tracking-tight uppercase text-darktext text-balance">
              BUILT FOR THE WAY YOU MOVE.
            </h2>
          </div>
          <div>
            <Link
              href="/scooters"
              className="inline-flex items-center gap-2 font-display text-xs font-bold tracking-wider uppercase text-blue-brand hover:text-darktext transition-colors group"
            >
              <span>VIEW ENTIRE CATALOGUE ({scooters.length})</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Editorial Product Showcase Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white h-[420px] animate-pulse rounded-none border border-slate-200" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {scooters.map((scooter, idx) => {
              const mainImg = scooter.images?.[0] || 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&q=80';
              const isAvailable = scooter.stock_status === 'AVAILABLE';

              return (
                <div
                  key={scooter.id}
                  className="group bg-white border border-slate-200 flex flex-col justify-between p-8 transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 relative"
                >
                  {/* Top Meta: Brand & Availability */}
                  <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                    <span className="eyebrow text-slate-500">{scooter.brand_name}</span>
                    <span
                      className={`text-[10px] font-display font-semibold tracking-wider px-2.5 py-1 uppercase ${
                        isAvailable
                          ? 'bg-green-pale text-green-dark border border-green-brand/20'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {isAvailable ? 'IN STOCK' : 'OUT OF STOCK'}
                    </span>
                  </div>

                  {/* Scooter Image Container */}
                  <div className="relative w-full h-56 my-6 overflow-hidden flex items-center justify-center">
                    <Image
                      src={mainImg}
                      alt={`${scooter.brand_name} ${scooter.model_name}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-contain transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Model & Specs */}
                  <div className="space-y-4 pt-4 border-t border-slate-100">
                    <h3 className="font-display text-2xl font-bold uppercase text-darktext group-hover:text-blue-brand transition-colors">
                      {scooter.model_name}
                    </h3>

                    {/* Key Specs Pills */}
                    <div className="grid grid-cols-2 gap-4 text-xs font-display text-slate-600 bg-softgrey/60 p-3">
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase">RANGE</span>
                        <span className="font-bold text-darktext">{scooter.range_km} KM</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-400 block uppercase">TOP SPEED</span>
                        <span className="font-bold text-darktext">{scooter.top_speed_kmh} KM/H</span>
                      </div>
                    </div>

                    {/* Pricing & CTA link */}
                    <div className="flex items-end justify-between pt-2">
                      <div>
                        <span className="text-[10px] text-slate-400 uppercase block font-display">EX-SHOWROOM</span>
                        <span className="font-display text-xl font-bold text-darktext">
                          {formatINR(scooter.price)}
                        </span>
                      </div>
                      <Link
                        href={`/scooters/${scooter.slug}`}
                        className="btn-primary text-xs tracking-wider !py-2.5 !px-4"
                      >
                        <span>VIEW</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
