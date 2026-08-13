'use client';

import { useEffect } from 'react';

/**
 * Initialises Lenis smooth scrolling on the client.
 * Render this once at the root layout level.
 * Respects prefers-reduced-motion automatically.
 */
export function SmoothScroll() {
  useEffect(() => {
    // Respect user motion preference
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let lenis: import('lenis').default | null = null;
    let rafId: number;

    async function initLenis() {
      const { default: Lenis } = await import('lenis');
      lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        touchMultiplier: 1.5,
        infinite: false,
      });

      function raf(time: number) {
        lenis?.raf(time);
        rafId = requestAnimationFrame(raf);
      }
      rafId = requestAnimationFrame(raf);

      // Expose lenis globally for GSAP ScrollTrigger integration
      (window as unknown as { lenis?: unknown }).lenis = lenis;
    }

    initLenis();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      lenis?.destroy();
    };
  }, []);

  return null;
}
