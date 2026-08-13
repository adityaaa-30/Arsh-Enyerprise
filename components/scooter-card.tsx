'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Scooter } from '@/lib/supabase/types';
import { formatINR } from '@/lib/utils';
import { ArrowRight } from 'lucide-react';

interface ScooterCardProps {
  scooter: Scooter;
}

export function ScooterCard({ scooter }: ScooterCardProps) {
  const isAvailable = scooter.stock_status === 'AVAILABLE';
  const mainImage =
    scooter.main_image ||
    scooter.images?.[0] ||
    'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600&q=80';

  const brandName = scooter.brand_name || 'SCOOTER';
  const modelName = scooter.model || scooter.model_name || 'Electric Model';
  const rangeVal = scooter.range || (scooter.range_km ? `${scooter.range_km} KM` : '100+ KM');
  const speedVal = scooter.top_speed || (scooter.top_speed_kmh ? `${scooter.top_speed_kmh} KM/H` : '80 KM/H');

  return (
    <div className="group bg-white border border-slate-200 flex flex-col justify-between p-6 shadow-card-light transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 relative">
      {/* Top Header: Brand & Availability Tag */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <span className="eyebrow text-slate-500">{brandName}</span>
        <span
          className={`text-[10px] font-display font-semibold tracking-wider px-2.5 py-1 uppercase rounded-sm ${
            isAvailable
              ? 'bg-brand-greenPale text-brand-greenDark border border-brand-green/30'
              : 'bg-slate-100 text-slate-500'
          }`}
        >
          {isAvailable ? 'IN STOCK' : 'OUT OF STOCK'}
        </span>
      </div>

      {/* Large Scooter Imagery */}
      <div className="relative w-full h-52 my-4 overflow-hidden flex items-center justify-center">
        <Image
          src={mainImage}
          alt={`${brandName} ${modelName}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Content & Specs */}
      <div className="space-y-4 pt-2 border-t border-slate-100">
        <div>
          <h3 className="font-display text-xl font-bold uppercase text-darktext group-hover:text-brand-blue transition-colors">
            {modelName}
          </h3>
          {scooter.short_description && (
            <p className="text-xs text-slate-500 line-clamp-2 mt-1 font-normal">
              {scooter.short_description}
            </p>
          )}
        </div>

        {/* Specs Pills */}
        <div className="grid grid-cols-2 gap-3 text-xs font-display text-slate-700 bg-iceblue p-3">
          <div>
            <span className="text-[10px] text-slate-500 block uppercase">RANGE</span>
            <span className="font-bold text-darktext">{rangeVal}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-500 block uppercase">TOP SPEED</span>
            <span className="font-bold text-darktext">{speedVal}</span>
          </div>
        </div>

        {/* Pricing & CTA link */}
        <div className="flex items-end justify-between pt-2">
          <div>
            <span className="text-[10px] text-slate-400 uppercase block font-display">EX-SHOWROOM</span>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-lg font-bold text-darktext">
                {formatINR(scooter.price)}
              </span>
              {scooter.mrp && scooter.mrp > scooter.price && (
                <span className="text-xs text-slate-400 line-through">
                  {formatINR(scooter.mrp)}
                </span>
              )}
            </div>
          </div>

          <Link
            href={`/scooters/${scooter.slug}`}
            className="btn-primary text-xs tracking-wider !py-2 !px-3.5"
          >
            <span>VIEW</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
