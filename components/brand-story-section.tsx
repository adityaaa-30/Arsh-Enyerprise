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
        'Touchscreen displays, turn-by-turn navigation, smartphone connectivity, and remote security diagnostics engineered for the modern commuter.',
      icon: Cpu,
    },
    {
      num: '02',
      title: 'EFFICIENT',
      subtitle: 'ULTRA-LOW RUNNING COST',
      description:
        'Substantially reduce daily commuting expenditure. High-efficiency lithium-ion battery packs offering certified real-world range.',
      icon: Zap,
    },
    {
      num: '03',
      title: 'RELIABLE',
      subtitle: 'DEALERSHIP WARRANTY & SUPPORT',
      description:
        'Authorized brand partnerships ensuring direct manufacturer warranty, genuine spare parts, and dedicated local service assistance.',
      icon: ShieldCheck,
    },
    {
      num: '04',
      title: 'ADAPTIVE',
      subtitle: 'BUILT FOR EVERYDAY ROADS',
      description:
        'Superior suspension, high ground clearance, and robust build quality tested to comfortably handle varied urban road conditions.',
      icon: Navigation,
    },
  ];

  return (
    <section className="bg-charcoal text-white py-28 px-6 sm:px-8 lg:px-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto space-y-20">
        
        {/* Section Header */}
        <div className="max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[2px] bg-green-brand" />
            <span className="eyebrow text-slate-400">DISCOVER THE DIFFERENCE</span>
          </div>
          <h2 className="font-display text-display-xl font-bold tracking-tight uppercase text-white">
            MORE THAN A SCOOTER.
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed font-normal">
            Arsh Enterprise brings Kolkata the finest multi-brand electric two-wheelers. We combine transparent pricing, certified technical specifications, and end-to-end customer support.
          </p>
        </div>

        {/* 4 Pillars Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((item) => {
            const IconComponent = item.icon;
            return (
              <div
                key={item.num}
                className="bg-navy border border-slate-800 p-8 space-y-6 flex flex-col justify-between group hover:border-blue-brand/80 transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-slate-500">
                    <span className="font-display text-xs font-bold text-slate-400">{item.num}</span>
                    <IconComponent className="w-5 h-5 text-blue-light group-hover:text-green-brand transition-colors" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-2xl font-bold uppercase text-white tracking-wide">
                      {item.title}
                    </h3>
                    <p className="eyebrow text-[10px] text-slate-400">{item.subtitle}</p>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800/80">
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
