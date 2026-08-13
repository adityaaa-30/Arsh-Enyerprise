'use client';

import React from 'react';
import { Cpu, ShieldCheck, Zap, Navigation } from 'lucide-react';

export function BrandStorySection() {
  const pillars = [
    {
      num: '01',
      title: 'SMART',
      subtitle: 'INTELLIGENT RIDE TELEMATICS',
      description:
        'Touchscreen displays, turn-by-turn navigation, smartphone connectivity, and remote security diagnostics.',
      icon: Cpu,
    },
    {
      num: '02',
      title: 'EFFICIENT',
      subtitle: 'ULTRA-LOW RUNNING COST',
      description:
        'Substantially reduce daily commuting expenditure with high-efficiency certified battery packs.',
      icon: Zap,
    },
    {
      num: '03',
      title: 'RELIABLE',
      subtitle: 'DEALERSHIP WARRANTY & SUPPORT',
      description:
        'Authorized partnerships ensuring direct manufacturer warranty, genuine spare parts, and local Kolkata support.',
      icon: ShieldCheck,
    },
    {
      num: '04',
      title: 'ADAPTIVE',
      subtitle: 'BUILT FOR EVERYDAY ROADS',
      description:
        'Superior suspension, high ground clearance, and robust build quality tested for varied road conditions.',
      icon: Navigation,
    },
  ];

  return (
    <section className="bg-white text-darktext py-16 md:py-28 px-5 sm:px-8 lg:px-12 border-t border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12 md:space-y-20">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-6 md:w-8 h-[2px] bg-brand-green" />
            <span className="eyebrow text-darktext font-extrabold text-[10px] md:text-xs tracking-widest">DISCOVER THE DIFFERENCE</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-display-xl font-bold tracking-tight uppercase text-darktext leading-[0.98]">
            <span className="block md:inline">MORE THAN </span>
            <span className="block md:inline text-brand-blue">JUST </span>
            <span className="block md:inline">A RIDE.</span>
          </h2>
          <p className="text-slate-800 text-sm sm:text-base md:text-lg leading-relaxed font-medium pt-1">
            Arsh Enterprise brings Kolkata the finest multi-brand electric two-wheelers. We combine transparent pricing, certified technical specifications, and end-to-end customer support.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-8">
          {pillars.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.num}
                className="bg-offwhite border border-slate-300 rounded-xl p-6 space-y-4 flex flex-col justify-between group hover:border-brand-blue transition-all duration-300 shadow-card-light"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-xs font-black text-brand-blue">{item.num}</span>
                    <IconComponent className="w-5 h-5 text-brand-blue group-hover:text-brand-green transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-bold uppercase text-darktext tracking-wide">
                      {item.title}
                    </h3>
                    <p className="eyebrow text-[10px] text-brand-blue font-bold">{item.subtitle}</p>
                  </div>
                  <p className="text-xs text-slate-800 font-medium leading-relaxed pt-2 border-t border-slate-300">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
