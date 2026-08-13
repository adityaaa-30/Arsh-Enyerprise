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
      <Hero />
      <FeaturedScootersSection />
      <BrandStorySection />
      <PerformanceSection />
      <CTASection />
      <WhatsAppButton variant="floating" />
    </div>
  );
}
