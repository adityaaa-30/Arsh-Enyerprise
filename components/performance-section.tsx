'use client';

import React, { useEffect, useRef } from 'react';

export function PerformanceSection() {
  const containerRef = useRef<HTMLElement>(null);
  const val1Ref = useRef<HTMLSpanElement>(null);
  const val2Ref = useRef<HTMLSpanElement>(null);
  const val3Ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let ctx: gsap.Context;

    async function initGSAP() {
      const { default: gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const animateCounter = (ref: React.RefObject<HTMLSpanElement | null>, target: number) => {
          if (!ref.current) return;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
            },
            onUpdate: () => {
              if (ref.current) ref.current.innerText = Math.floor(obj.val).toString();
            },
          });
        };

        animateCounter(val1Ref, 195);
        animateCounter(val2Ref, 120);
        animateCounter(val3Ref, 4);
      }, containerRef);
    }

    initGSAP();

    return () => ctx && ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="bg-iceblue text-darktext py-16 md:py-28 px-5 sm:px-8 lg:px-12 border-t border-slate-200/80 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12 md:space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-300/80 pb-6">
          <div className="space-y-2.5 max-w-xl">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-6 md:w-8 h-[2px] bg-brand-blue" />
              <span className="eyebrow text-slate-600 text-[10px] md:text-xs">ENGINEERING BENCHMARKS</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-display-lg font-bold uppercase text-darktext">
              PERFORMANCE IN NUMBERS.
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md font-normal">
            Certified technical capabilities of top-tier electric two-wheelers available at Arsh Enterprise.
          </p>
        </div>

        {/* Big Numbers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 pt-2">
          
          {/* Stat 1 */}
          <div className="space-y-3 border-l-4 border-brand-blue pl-6 md:pl-8">
            <div className="font-display text-5xl sm:text-6xl lg:text-display-2xl font-bold tracking-tighter text-darktext flex items-baseline gap-2">
              <span ref={val1Ref}>195</span>
              <span className="text-xl sm:text-2xl font-bold text-brand-blue">KM</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                <h3 className="font-display text-sm sm:text-base font-bold uppercase text-darktext">MAXIMUM RANGE</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Certified IDC range per single full battery charge on premium models.
              </p>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="space-y-3 border-l-4 border-brand-blue pl-6 md:pl-8">
            <div className="font-display text-5xl sm:text-6xl lg:text-display-2xl font-bold tracking-tighter text-darktext flex items-baseline gap-2">
              <span ref={val2Ref}>120</span>
              <span className="text-xl sm:text-2xl font-bold text-brand-blue">KM/H</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                <h3 className="font-display text-sm sm:text-base font-bold uppercase text-darktext">TOP SPEED</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                Instant electric torque deliverable for highway overtaking and city acceleration.
              </p>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="space-y-3 border-l-4 border-brand-blue pl-6 md:pl-8">
            <div className="font-display text-5xl sm:text-6xl lg:text-display-2xl font-bold tracking-tighter text-darktext flex items-baseline gap-2">
              <span ref={val3Ref}>4</span>
              <span className="text-xl sm:text-2xl font-bold text-brand-blue">KWH</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-green" />
                <h3 className="font-display text-sm sm:text-base font-bold uppercase text-darktext">BATTERY CAPACITY</h3>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-normal">
                High energy density lithium-ion packs designed with advanced thermal management.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
