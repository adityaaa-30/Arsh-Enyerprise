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
    getScooters().then((scooters) => {
      const topScooter = scooters.find((s) => s.is_featured) || scooters[0];
      if (topScooter) setFeaturedScooter(topScooter);
    }).catch(console.error);
  }, []);

  // GSAP Text & Image Reveal
  useEffect(() => {
    let ctx: gsap.Context;

    async function initGSAP() {
      const { default: gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        // Respect prefers-reduced-motion
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        // Headline words reveal animation
        const words = headlineRef.current?.querySelectorAll('.hero-word');
        if (words && words.length > 0) {
          gsap.fromTo(
            words,
            { opacity: 0, y: 40, filter: 'blur(10px)' },
            {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 1.1,
              stagger: 0.12,
              ease: 'power3.out',
              delay: 0.2,
            }
          );
        }

        // Scooter image parallax & scale reveal
        if (scooterImageRef.current) {
          gsap.fromTo(
            scooterImageRef.current,
            { opacity: 0, scale: 0.9, y: 30 },
            {
              opacity: 1,
              scale: 1,
              y: 0,
              duration: 1.4,
              ease: 'power2.out',
              delay: 0.4,
            }
          );

          // Scroll parallax shrink on desktop
          if (window.innerWidth > 768) {
            gsap.to(scooterImageRef.current, {
              yPercent: -15,
              scale: 0.96,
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
    featuredScooter?.images?.[0] ||
    'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=1200&q=80';

  const defaultHeroModel = featuredScooter ? `${featuredScooter.brand_name} ${featuredScooter.model_name}` : 'OLA S1 PRO';
  const defaultHeroRange = featuredScooter?.range_km ? `${featuredScooter.range_km} KM RANGE` : '195 KM RANGE';
  const defaultHeroSpeed = featuredScooter?.top_speed_kmh ? `${featuredScooter.top_speed_kmh} KM/H` : '120 KM/H';

  return (
    <section
      ref={containerRef}
      className="relative min-h-[92vh] lg:min-h-screen bg-navy text-white flex flex-col justify-between pt-28 pb-12 px-6 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Background Lighting & Grid Accent */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(23,78,166,0.25),transparent_60%)] pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-brand/10 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto z-10">
        
        {/* Left Column: Editorial Typography & Actions */}
        <div className="lg:col-span-6 space-y-8 text-left">
          
          {/* Eyebrow Label */}
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[2px] bg-green-brand" />
            <span className="eyebrow text-slate-400">ARSH ENTERPRISE</span>
            <span className="text-slate-600">•</span>
            <span className="eyebrow text-slate-400">ELECTRIC MOBILITY</span>
          </div>

          {/* Large Staggered Headline */}
          <h1
            ref={headlineRef}
            className="font-display text-display-2xl font-bold tracking-tight text-white uppercase text-balance"
          >
            <span className="hero-word inline-block mr-[0.3em]">YOUR</span>
            <span className="hero-word inline-block text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400 mr-[0.3em]">
              NEXT
            </span>
            <span className="hero-word inline-block mr-[0.3em]">RIDE</span>
            <span className="hero-word inline-block text-blue-light mr-[0.3em]">
              STARTS
            </span>
            <span className="hero-word inline-block">HERE.</span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed font-normal">
            Experience next-generation urban transport at Kolkata&apos;s premier multi-brand electric scooter destination. Certified range, immediate delivery, and dealership support.
          </p>

          {/* Key Quick Badges */}
          <div className="flex flex-wrap gap-6 pt-2 text-xs font-display font-medium text-slate-300">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-green-brand" />
              <span>{defaultHeroRange}</span>
            </div>
            <div className="flex items-center gap-2">
              <Gauge className="w-4 h-4 text-blue-light" />
              <span>{defaultHeroSpeed}</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-slate-400" />
              <span>OFFICIAL WARRANTY</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4">
            <Link href="/scooters" className="btn-primary group">
              <span>DISCOVER SCOOTERS</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/contact" className="btn-ghost">
              <span>VISIT SHOWROOM</span>
            </Link>
          </div>
        </div>

        {/* Right Column: Hero Product Visual */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div
            ref={scooterImageRef}
            className="relative w-full max-w-xl lg:max-w-none aspect-[4/3] flex items-center justify-center"
          >
            {/* Subtle backlight glow behind scooter */}
            <div className="absolute inset-0 bg-blue-brand/20 rounded-full blur-3xl scale-90 pointer-events-none" />

            {/* Scooter Image */}
            <div className="relative w-full h-full min-h-[320px] sm:min-h-[420px] transition-transform duration-700 hover:scale-[1.02]">
              <Image
                src={defaultHeroImage}
                alt={defaultHeroModel}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.8)]"
              />
            </div>

            {/* Floating Model Badge overlay */}
            <div className="absolute bottom-4 left-4 bg-navy/90 border border-slate-800/80 backdrop-blur-md px-4 py-3 shadow-xl flex items-center gap-4">
              <div>
                <p className="eyebrow text-slate-400">FEATURED MODEL</p>
                <p className="font-display text-sm font-bold text-white uppercase">{defaultHeroModel}</p>
              </div>
              <Link
                href={featuredScooter ? `/scooters/${featuredScooter.slug}` : '/scooters'}
                className="text-xs font-display text-blue-light hover:text-white uppercase tracking-wider underline flex items-center gap-1"
              >
                <span>VIEW</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Animated Scroll Indicator */}
      <div className="max-w-7xl mx-auto w-full flex justify-between items-end pt-8 border-t border-slate-800/60 text-xs font-display text-slate-400 z-10">
        <div className="hidden sm:flex items-center gap-4">
          <span>01 / SHOWROOM</span>
          <span className="w-12 h-[1px] bg-slate-800" />
          <span>KOLKATA, WB</span>
        </div>

        {/* Animated Scroll Arrow Line */}
        <div className="flex flex-col items-center mx-auto sm:mx-0 gap-2 cursor-pointer group">
          <span className="eyebrow text-[10px] text-slate-400 group-hover:text-white transition-colors">
            SCROLL TO EXPLORE
          </span>
          <div className="w-[1.5px] h-8 bg-slate-800 relative overflow-hidden">
            <div className="w-full h-full bg-blue-brand animate-scroll-line" />
          </div>
        </div>
      </div>
    </section>
  );
}
