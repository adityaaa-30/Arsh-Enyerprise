'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { getScooterById } from '@/lib/supabase/client';
import { Scooter } from '@/lib/supabase/types';
import { ScooterForm } from '@/components/admin/scooter-form';
import { ChevronLeft } from 'lucide-react';

export default function EditScooterPage() {
  const params = useParams();
  const id = params?.id as string;
  const [scooter, setScooter] = useState<Scooter | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadScooter() {
      if (!id) return;
      try {
        const data = await getScooterById(id);
        setScooter(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadScooter();
  }, [id]);

  if (loading) {
    return (
      <div className="p-8 max-w-5xl mx-auto space-y-4">
        <div className="h-96 rounded-3xl bg-slate-900/60 animate-pulse border border-slate-800" />
      </div>
    );
  }

  if (!scooter) {
    return (
      <div className="p-8 max-w-md mx-auto text-center space-y-4 text-white">
        <h2 className="text-xl font-bold">Scooter Not Found</h2>
        <p className="text-xs text-slate-400">The requested scooter record could not be found.</p>
        <Link
          href="/admin/scooters"
          className="inline-flex items-center gap-2 bg-brand-green text-brand-dark font-bold text-xs px-4 py-2.5 rounded-xl"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Scooters
        </Link>
      </div>
    );
  }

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
          <h1 className="text-2xl font-black text-white">Edit Scooter: {scooter.model}</h1>
          <p className="text-xs text-slate-400">Modify scooter details, update stock status or edit specs.</p>
        </div>
      </div>

      <ScooterForm initialData={scooter} isEdit={true} />
    </div>
  );
}
