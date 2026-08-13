'use client';

import React from 'react';
import { Hero } from '@/components/hero';
import { FeaturedScootersSection } from '@/components/featured-scooters-section';
import { BrandStorySection } from '@/components/brand-story-section';
import { PerformanceSection } from '@/components/performance-section';
import { CTASection } from '@/components/cta-section';
import { WhatsAppButton } from '@/components/whatsapp-button';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* 1. CINEMATIC HERO (Deep Navy background) */}
      <Hero />

      {/* 2. FEATURED SCOOTERS SHOWCASE (Warm Off-White background) */}
      <FeaturedScootersSection />

      {/* 3. DISCOVER THE DIFFERENCE BRAND STORY (Dark Charcoal background) */}
      <BrandStorySection />

      {/* 4. PERFORMANCE IN NUMBERS (Clean White background) */}
      <PerformanceSection />

      {/* 5. STRONG CTA SECTION (Deep Navy & Electric Blue background) */}
      <CTASection />

      {/* Floating WhatsApp Quick Action */}
      <WhatsAppButton variant="floating" />
    </div>
  );
}
