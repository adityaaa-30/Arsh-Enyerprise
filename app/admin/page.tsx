'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { getScooters, getEnquiries, toggleScooterStock } from '@/lib/supabase/client';
import { Scooter, Enquiry } from '@/lib/supabase/types';
import { formatINR, formatDate } from '@/lib/utils';
import { useToast } from '@/components/toast-provider';
import {
  Bike,
  CheckCircle2,
  XCircle,
  Zap,
  Inbox,
  PlusCircle,
  ArrowRight,
  RefreshCw,
  Phone,
  MessageSquare,
} from 'lucide-react';

export default function AdminDashboardPage() {
  const { showToast } = useToast();
  const [scooters, setScooters] = useState<Scooter[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [scooterData, enquiryData] = await Promise.all([
        getScooters(),
        getEnquiries(),
      ]);
      setScooters(scooterData);
      setEnquiries(enquiryData);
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
  const newEnquiries = enquiries.filter((e) => e.status === 'NEW').length;

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Admin CMS Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Overview of Arsh Enterprise inventory, customer enquiries, and dealership stock.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadDashboardData}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <Link
            href="/admin/scooters/new"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-green to-emerald-500 text-brand-dark font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-glow hover:brightness-110"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add Scooter</span>
          </Link>
        </div>
      </div>

      {/* METRICS CARDS GRID */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        {/* Total Scooters */}
        <div className="bg-brand-card/90 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Scooters</span>
            <div className="p-2 rounded-lg bg-brand-blue/10 text-brand-blue border border-brand-blue/20">
              <Bike className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-white">{totalScooters}</p>
        </div>

        {/* Available Stock */}
        <div className="bg-brand-card/90 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Available</span>
            <div className="p-2 rounded-lg bg-brand-green/10 text-brand-green border border-brand-green/20">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-brand-green">{availableScooters}</p>
        </div>

        {/* Out of Stock */}
        <div className="bg-brand-card/90 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Out of Stock</span>
            <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20">
              <XCircle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-rose-400">{outOfStockScooters}</p>
        </div>

        {/* Featured Models */}
        <div className="bg-brand-card/90 border border-slate-800 rounded-2xl p-5 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Featured</span>
            <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20">
              <Zap className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-amber-400">{featuredScooters}</p>
        </div>

        {/* New Enquiries */}
        <div className="bg-brand-card/90 border border-slate-800 rounded-2xl p-5 space-y-2 col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">New Enquiries</span>
            <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Inbox className="w-4 h-4" />
            </div>
          </div>
          <p className="text-3xl font-black text-purple-400">{newEnquiries}</p>
        </div>
      </div>

      {/* QUICK ACTIONS BAR */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Quick Actions:</span>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/scooters/new"
            className="bg-brand-green/10 hover:bg-brand-green/20 text-brand-green border border-brand-green/30 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors"
          >
            + Add New Scooter
          </Link>
          <Link
            href="/admin/enquiries"
            className="bg-purple-500/10 hover:bg-purple-500/20 text-purple-400 border border-purple-500/30 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors"
          >
            View All Customer Enquiries ({newEnquiries} New)
          </Link>
          <Link
            href="/admin/scooters"
            className="bg-brand-blue/10 hover:bg-brand-blue/20 text-brand-blue border border-brand-blue/30 px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors"
          >
            Manage Inventory & Stock
          </Link>
        </div>
      </div>

      {/* RECENT TABLES GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column: Recent Enquiries */}
        <div className="lg:col-span-6 bg-brand-card/90 border border-slate-800 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Inbox className="w-4 h-4 text-purple-400" />
              Recent Customer Enquiries
            </h3>
            <Link
              href="/admin/enquiries"
              className="text-xs font-bold text-brand-green hover:underline flex items-center gap-1"
            >
              <span>View All</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {enquiries.length > 0 ? (
            <div className="space-y-3">
              {enquiries.slice(0, 5).map((enquiry) => (
                <div
                  key={enquiry.id}
                  className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-white">{enquiry.customer_name}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          enquiry.status === 'NEW'
                            ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30'
                            : enquiry.status === 'CONTACTED'
                            ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                            : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        {enquiry.status}
                      </span>
                    </div>
                    <p className="text-slate-400 font-medium">
                      Model: <span className="text-slate-200">{enquiry.scooter_model || 'General Inquiry'}</span>
                    </p>
                    <p className="text-slate-500 text-[10px]">{formatDate(enquiry.created_at)}</p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={`tel:${enquiry.phone}`}
                      className="p-2 rounded-lg bg-slate-800 text-brand-green hover:bg-slate-700"
                      title="Call Customer"
                    >
                      <Phone className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={`https://wa.me/${enquiry.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="p-2 rounded-lg bg-slate-800 text-[#25D366] hover:bg-slate-700"
                      title="WhatsApp Customer"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 py-6 text-center">No customer enquiries received yet.</p>
          )}
        </div>

        {/* Right Column: Recently Added Inventory */}
        <div className="lg:col-span-6 bg-brand-card/90 border border-slate-800 rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Bike className="w-4 h-4 text-brand-green" />
              Recently Added Inventory
            </h3>
            <Link
              href="/admin/scooters"
              className="text-xs font-bold text-brand-green hover:underline flex items-center gap-1"
            >
              <span>Manage Scooters</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {scooters.length > 0 ? (
            <div className="space-y-3">
              {scooters.slice(0, 5).map((s) => (
                <div
                  key={s.id}
                  className="p-3.5 rounded-xl bg-slate-900/70 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="space-y-0.5">
                    <h4 className="font-bold text-white">{s.model}</h4>
                    <p className="text-slate-400">
                      Brand: <span className="text-slate-200">{s.brand_name || 'Scooter'}</span> |{' '}
                      <strong className="text-brand-green">{formatINR(s.price)}</strong>
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleStockToggle(s.id, s.stock_status)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-colors ${
                        s.stock_status === 'AVAILABLE'
                          ? 'bg-emerald-500/20 text-brand-green border border-brand-green/30'
                          : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      {s.stock_status === 'AVAILABLE' ? 'In Stock' : 'Out of Stock'}
                    </button>
                    <Link
                      href={`/admin/scooters/${s.id}/edit`}
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-semibold"
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-500 py-6 text-center">No scooters in inventory.</p>
          )}
        </div>
      </div>
    </div>
  );
}
