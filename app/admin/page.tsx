'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { getScooters, toggleScooterStock } from '@/lib/supabase/client';
import { Scooter } from '@/lib/supabase/types';
import { formatINR, formatDate } from '@/lib/utils';
import { useToast } from '@/components/toast-provider';
import {
  Bike,
  CheckCircle2,
  XCircle,
  Zap,
  PlusCircle,
  ArrowRight,
  RefreshCw,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { showToast } = useToast();
  const [scooters, setScooters] = useState<Scooter[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const scooterData = await getScooters();
      setScooters(scooterData);
    } catch (err) {
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();

    const handleDataChange = () => loadDashboardData();
    window.addEventListener('arsh_data_changed', handleDataChange);
    return () => window.removeEventListener('arsh_data_changed', handleDataChange);
  }, []);

  const handleStockToggle = async (id: string, currentStatus: string) => {
    try {
      const newStatus = await toggleScooterStock(id);
      showToast(`Stock updated to ${newStatus === 'AVAILABLE' ? 'Available' : 'Out of Stock'}`, 'success');
      loadDashboardData();
    } catch (err) {
      console.error(err);
      showToast('Failed to update stock status', 'error');
    }
  };

  // Metrics Calculations
  const totalScooters = scooters.length;
  const availableScooters = scooters.filter((s) => s.stock_status === 'AVAILABLE').length;
  const outOfStockScooters = scooters.filter((s) => s.stock_status === 'OUT_OF_STOCK').length;
  const featuredScooters = scooters.filter((s) => s.featured).length;

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9E2EC] pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#0F1B35]">
            Admin CMS Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-medium">
            Overview of Arsh Enterprise inventory, brands, and dealership stock.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadDashboardData}
            className="p-2.5 rounded-xl bg-white border border-[#D9E2EC] text-[#64748B] hover:text-[#0F1B35] hover:border-[#0F1B35] shadow-sm transition-colors"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <Link
            href="/admin/scooters/new"
            className="inline-flex items-center gap-2 bg-[#42C95A] hover:bg-[#3bb850] text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add Scooter</span>
          </Link>
        </div>
      </div>

      {/* METRICS CARDS GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Scooters */}
        <div className="bg-white border border-[#D9E2EC] rounded-2xl p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">Total Scooters</span>
            <div className="p-2 rounded-lg bg-blue-50 text-[#1769D2] border border-blue-100">
              <Bike className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-[#0F1B35]">{totalScooters}</p>
        </div>

        {/* Available Stock */}
        <div className="bg-white border border-[#D9E2EC] rounded-2xl p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">Available</span>
            <div className="p-2 rounded-lg bg-[#F0FDF4] text-[#42C95A] border border-[#BBE7C5]">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-[#42C95A]">{availableScooters}</p>
        </div>

        {/* Out of Stock */}
        <div className="bg-white border border-[#D9E2EC] rounded-2xl p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">Out of Stock</span>
            <div className="p-2 rounded-lg bg-rose-50 text-[#EF5B6B] border border-rose-100">
              <XCircle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-[#EF5B6B]">{outOfStockScooters}</p>
        </div>

        {/* Featured Models */}
        <div className="bg-white border border-[#D9E2EC] rounded-2xl p-5 space-y-2 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider">Featured</span>
            <div className="p-2 rounded-lg bg-amber-50 text-[#F59E0B] border border-amber-100">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-[#F59E0B]">{featuredScooters}</p>
        </div>
      </div>

      {/* QUICK ACTIONS BAR */}
      <div className="bg-white border border-[#D9E2EC] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="text-xs font-extrabold text-[#0F1B35] uppercase tracking-wider">QUICK ACTIONS:</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/scooters/new"
            className="bg-[#F0FDF4] hover:bg-[#DCFCE7] text-[#238A3D] border border-[#BBE7C5] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors"
          >
            + Add New Scooter
          </Link>
          <Link
            href="/admin/scooters"
            className="bg-blue-50 hover:bg-blue-100 text-[#1769D2] border border-blue-200 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors"
          >
            Manage Inventory & Stock
          </Link>
          <Link
            href="/admin/brands"
            className="bg-slate-100 hover:bg-slate-200 text-[#0F1B35] border border-[#D9E2EC] px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors"
          >
            Manage Brands
          </Link>
        </div>
      </div>

      {/* RECENT INVENTORY LIST */}
      <div className="bg-white border border-[#D9E2EC] rounded-3xl p-6 space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-[#D9E2EC] pb-3">
          <h3 className="text-base font-extrabold text-[#0F1B35] flex items-center gap-2">
            <Bike className="w-4 h-4 text-[#42C95A]" />
            Recently Added Inventory
          </h3>
          <Link
            href="/admin/scooters"
            className="text-xs font-bold text-[#238A3D] hover:underline flex items-center gap-1"
          >
            <span>Manage All Scooters</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {scooters.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {scooters.slice(0, 8).map((s) => (
              <div
                key={s.id}
                className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#D9E2EC] flex items-center justify-between gap-3 text-xs"
              >
                <div className="space-y-0.5">
                  <h4 className="font-extrabold text-[#0F1B35]">{s.model}</h4>
                  <p className="text-[#64748B]">
                    Brand: <span className="text-[#0F1B35] font-semibold">{s.brand_name || 'Scooter'}</span> |{' '}
                    <strong className="text-[#238A3D] font-bold">{formatINR(s.price)}</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleStockToggle(s.id, s.stock_status)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-colors ${
                      s.stock_status === 'AVAILABLE'
                        ? 'bg-[#DCFCE7] text-[#15803D] border border-[#A7E3B7]'
                        : 'bg-rose-100 text-[#DC2626] border border-rose-200'
                    }`}
                  >
                    {s.stock_status === 'AVAILABLE' ? 'In Stock' : 'Out of Stock'}
                  </button>
                  <Link
                    href={`/admin/scooters/${s.id}/edit`}
                    className="px-2.5 py-1 rounded-lg bg-[#0F1B35] hover:bg-[#1E293B] text-white text-[11px] font-bold"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-xs text-[#64748B] py-6 text-center">No scooters in inventory.</p>
        )}
      </div>
    </div>
  );
}
