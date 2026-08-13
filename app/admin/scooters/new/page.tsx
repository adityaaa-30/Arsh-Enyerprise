'use client';

import React from 'react';
import Link from 'next/link';
import { ScooterForm } from '@/components/admin/scooter-form';
import { ChevronLeft } from 'lucide-react';

export default function AddScooterPage() {
  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center gap-4 border-b border-[#D9E2EC] pb-6">
        <Link
          href="/admin/scooters"
          className="p-2 rounded-xl bg-white text-[#64748B] hover:text-[#0F1B35] border border-[#D9E2EC] shadow-sm"
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-black text-[#0F1B35]">Add New Scooter</h1>
          <p className="text-xs text-[#64748B] mt-0.5">Fill in pricing, specs, features, colors, and gallery images.</p>
        </div>
      </div>

      <ScooterForm />
    </div>
  );
}
