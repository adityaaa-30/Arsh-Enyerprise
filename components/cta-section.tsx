'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { WhatsAppButton } from './whatsapp-button';

export function CTASection() {
  return (
    <section className="bg-gradient-to-b from-white to-blue-50/60 text-darktext py-24 px-6 sm:px-8 lg:px-12 border-t border-slate-200/80 relative overflow-hidden">
      {/* Subtle Radial Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(37,99,235,0.06),transparent_70%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center space-y-8 relative z-10">
        <div className="inline-flex items-center gap-3 justify-center">
          <span className="w-8 h-[2px] bg-brand-green" />
          <span className="eyebrow text-slate-500">NEXT STEPS</span>
          <span className="w-8 h-[2px] bg-brand-green" />
        </div>

        <h2 className="font-display text-display-xl font-bold tracking-tight uppercase text-darktext">
          READY TO FIND YOUR NEXT RIDE?
        </h2>

        <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed font-normal">
          Book an in-person test ride or explore our full electric scooter inventory today. Certified dealership warranty and financing support available.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
          <Link href="/scooters" className="btn-primary group">
            <span>EXPLORE SCOOTERS</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link href="/contact" className="btn-secondary">
            <span>CONTACT US</span>
          </Link>
          <WhatsAppButton variant="outline" className="!border-brand-green !text-brand-greenDark hover:!bg-brand-greenPale" />
        </div>
      </div>
    </section>
  );
}
