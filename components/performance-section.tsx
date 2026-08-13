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
            duration: 2,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 75%',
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
    <section ref={containerRef} className="bg-white text-darktext py-28 px-6 sm:px-8 lg:px-12 border-t border-softgrey">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-slate-200 pb-8">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-[2px] bg-blue-brand" />
              <span className="eyebrow text-slate-500">ENGINEERING BENCHMARKS</span>
            </div>
            <h2 className="font-display text-display-lg font-bold uppercase text-darktext">
              PERFORMANCE IN NUMBERS.
            </h2>
          </div>
          <p className="text-sm text-slate-500 max-w-md">
            Certified technical capabilities of top-tier electric two-wheelers available at Arsh Enterprise.
          </p>
        </div>

        {/* Big Numbers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pt-4">
          
          {/* Stat 1 */}
          <div className="space-y-4 border-l-2 border-darktext pl-8">
            <div className="font-display text-display-2xl font-bold tracking-tighter text-darktext flex items-baseline gap-2">
              <span ref={val1Ref}>195</span>
              <span className="text-2xl font-semibold text-blue-brand">KM</span>
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-base font-bold uppercase text-darktext">MAXIMUM RANGE</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Certified IDC range per single full battery charge on premium models.
              </p>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="space-y-4 border-l-2 border-darktext pl-8">
            <div className="font-display text-display-2xl font-bold tracking-tighter text-darktext flex items-baseline gap-2">
              <span ref={val2Ref}>120</span>
              <span className="text-2xl font-semibold text-blue-brand">KM/H</span>
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-base font-bold uppercase text-darktext">TOP SPEED</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Instant electric torque deliverable for highway overtaking and city acceleration.
              </p>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="space-y-4 border-l-2 border-darktext pl-8">
            <div className="font-display text-display-2xl font-bold tracking-tighter text-darktext flex items-baseline gap-2">
              <span ref={val3Ref}>4</span>
              <span className="text-2xl font-semibold text-blue-brand">KWH</span>
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-base font-bold uppercase text-darktext">BATTERY CAPACITY</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                High energy density lithium-ion packs designed with thermal management.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
