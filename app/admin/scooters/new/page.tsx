'use client';

import React from 'react';
import Link from 'next/link';
import { ScooterForm } from '@/components/admin/scooter-form';
import { ChevronLeft } from 'lucide-react';

export default function AddScooterPage() {
  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center gap-4 border-b border-slate-800 pb-4">
        <Link
          href="/admin/scooters"
          className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
        >
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-black text-white">Add New Scooter</h1>
          <p className="text-xs text-slate-400">Fill in pricing, specs, features, colors, and gallery images.</p>
        </div>
      </div>

      <ScooterForm />
    </div>
  );
}
