'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Zap, ShieldCheck, Gauge } from 'lucide-react';
import { getScooters } from '@/lib/supabase/client';
import { Scooter } from '@/lib/supabase/types';

export function Hero() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const scooterImageRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement>(null);
  const [featuredScooter, setFeaturedScooter] = useState<Scooter | null>(null);

  useEffect(() => {
    getScooters()
      .then((scooters) => {
        const topScooter = scooters.find((s) => s.featured || s.is_featured) || scooters[0];
        if (topScooter) setFeaturedScooter(topScooter);
      })
      .catch(console.error);
  }, []);

  // GSAP Text & Image Reveal
  useEffect(() => {
    let ctx: gsap.Context;

    async function initGSAP() {
      const { default: gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        // Words reveal animation
        const words = headlineRef.current?.querySelectorAll('.hero-word');
        if (words && words.length > 0) {
          gsap.fromTo(
            words,
            { opacity: 0, y: 30, filter: 'blur(6px)' },
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.9,
              stagger: 0.1,
              ease: 'power3.out',
              delay: 0.1,
            }
          );
        }

        // Scooter image fade + float
        if (scooterImageRef.current) {
          gsap.fromTo(
            scooterImageRef.current,
            { opacity: 0, scale: 0.94, y: 15 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 1.1,
              ease: 'power2.out',
              delay: 0.25,
            }
          );

          if (window.innerWidth > 768) {
            gsap.to(scooterImageRef.current, {
              yPercent: -10,
              scale: 0.98,
              ease: 'none',
              scrollTrigger: {
                trigger: containerRef.current,
                start: 'top top',
                end: 'bottom top',
                scrub: true,
              },
            });
          }
        }
      }, containerRef);
    }

    initGSAP();

    return () => ctx && ctx.revert();
  }, [featuredScooter]);

  const defaultHeroImage =
    featuredScooter?.main_image ||
    featuredScooter?.images?.[0] ||
    'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200&q=80';

  const defaultHeroModel = featuredScooter
    ? `${featuredScooter.brand_name || ''} ${featuredScooter.model || featuredScooter.model_name || ''}`
    : 'OLA S1 PRO';
  const defaultHeroRange = featuredScooter?.range
    ? `${featuredScooter.range}`
    : '195 KM RANGE';
  const defaultHeroSpeed = featuredScooter?.top_speed
    ? `${featuredScooter.top_speed}`
    : '120 KM/H';

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] lg:min-h-screen bg-gradient-to-b from-white via-slate-50/90 to-blue-50/40 text-darktext flex flex-col justify-between pt-24 md:pt-28 pb-8 md:pb-12 px-5 sm:px-8 lg:px-12 overflow-hidden border-b border-slate-200/80"
    >
      {/* Soft Ambient Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(37,99,235,0.07),transparent_65%)] pointer-events-none" />
      <div className="absolute top-0 right-0 w-full md:w-1/2 h-full bg-gradient-to-b md:bg-gradient-to-l from-blue-50/50 to-transparent pointer-events-none" />

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center my-auto z-10">
        
        {/* Left Column: Typography & Actions */}
        <div className="lg:col-span-6 space-y-6 md:space-y-8 text-left">
          
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2.5">
            <span className="w-6 md:w-8 h-[2px] bg-brand-green" />
            <span className="eyebrow text-slate-500 text-[10px] md:text-xs">ARSH ENTERPRISE</span>
            <span className="text-slate-300">•</span>
            <span className="eyebrow text-slate-500 text-[10px] md:text-xs">ELECTRIC MOBILITY</span>
          </div>

          {/* Dedicated Responsive Headline */}
          <h1
            ref={headlineRef}
            className="font-display text-4xl sm:text-6xl lg:text-display-2xl font-bold tracking-tight text-darktext uppercase leading-[0.98]"
          >
            {/* Mobile 3-Line Composition */}
            <span className="block md:inline">
              <span className="hero-word inline-block mr-[0.25em]">RIDE</span>
              <span className="hero-word inline-block text-brand-blue mr-[0.25em]">THE</span>
              <span className="hero-word inline-block">FUTURE</span>
            </span>
            <span className="block md:inline md:ml-[0.25em]">
              <span className="hero-word inline-block text-slate-600 mr-[0.25em]">WITH</span>
              <span className="hero-word inline-block">ARSH ENTERPRISE.</span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-slate-600 max-w-xl leading-relaxed font-normal">
            Kolkata&apos;s premier multi-brand electric scooter destination. Certified battery ranges, instant test rides, and official warranty support.
          </p>

          {/* Quick Badges */}
          <div className="flex flex-wrap gap-4 md:gap-6 text-xs font-display font-semibold text-slate-700 pt-1">
            <div className="flex items-center gap-2 bg-white/80 border border-slate-200/80 px-3 py-1.5 rounded-full md:p-0 md:bg-transparent md:border-none">
              <Zap className="w-3.5 h-3.5 text-brand-green shrink-0" />
              <span>{defaultHeroRange}</span>
            </div>
            <div className="flex items-center gap-2 bg-white/80 border border-slate-200/80 px-3 py-1.5 rounded-full md:p-0 md:bg-transparent md:border-none">
              <Gauge className="w-3.5 h-3.5 text-brand-blue shrink-0" />
              <span>{defaultHeroSpeed}</span>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>OFFICIAL WARRANTY</span>
            </div>
          </div>

          {/* Refined CTA Pill Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link href="/scooters" className="btn-primary group !py-2.5 !px-6 text-xs">
              <span>EXPLORE SCOOTERS</span>
              <ArrowRight className="w-3.5 h-3.5 arrow-icon" />
            </Link>
            <Link href="/contact" className="btn-secondary !py-2.5 !px-5 text-xs">
              <span>VISIT SHOWROOM</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Hero Product Visual (45% attention on Mobile) */}
        <div className="lg:col-span-6 relative flex items-center justify-center pt-2 md:pt-0">
          <div
            ref={scooterImageRef}
            className="relative w-full max-w-md lg:max-w-none aspect-[4/3] flex items-center justify-center"
          >
            {/* Soft backdrop glow */}
            <div className="absolute inset-0 bg-blue-100/70 rounded-full blur-2xl md:blur-3xl scale-95 pointer-events-none" />

            {/* Scooter Image */}
            <div className="relative w-full h-full min-h-[260px] sm:min-h-[360px] md:min-h-[420px] transition-transform duration-500 hover:scale-[1.02] animate-float">
              <Image
                src={defaultHeroImage}
                alt={defaultHeroModel}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-contain drop-shadow-[0_15px_25px_rgba(13,27,52,0.12)]"
              />
            </div>

            {/* Floating Model Badge */}
            <div className="absolute bottom-2 left-2 md:bottom-4 md:left-4 bg-white/95 border border-slate-200/90 backdrop-blur-md px-3.5 py-2.5 shadow-card-light flex items-center gap-3 rounded-lg">
              <div>
                <span className="eyebrow text-slate-400 text-[8px] md:text-[9px] block">FEATURED MODEL</span>
                <span className="font-display text-xs md:text-sm font-bold text-darktext uppercase">{defaultHeroModel}</span>
              </div>
              <Link
                href={featuredScooter ? `/scooters/${featuredScooter.slug}` : '/scooters'}
                className="text-[11px] font-display text-brand-blue hover:text-darktext font-bold uppercase tracking-wider underline flex items-center gap-1"
              >
                <span>VIEW</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="max-w-7xl mx-auto w-full flex justify-between items-end pt-6 border-t border-slate-200/80 text-[11px] font-display text-slate-500 z-10">
        <div className="hidden sm:flex items-center gap-3">
          <span>01 / SHOWROOM</span>
          <span className="w-8 h-[1px] bg-slate-300" />
          <span>KOLKATA, WB</span>
        </div>

        <div className="flex items-center gap-2 mx-auto sm:mx-0 group cursor-pointer">
          <span className="eyebrow text-[9px] text-slate-400">SCROLL TO EXPLORE</span>
          <div className="w-[1.5px] h-5 bg-slate-300 relative overflow-hidden">
            <div className="w-full h-full bg-brand-blue animate-scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
