'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getScooters, deleteScooter, toggleScooterStock, duplicateScooter, saveScooter } from '@/lib/supabase/client';
import { Scooter } from '@/lib/supabase/types';
import { formatINR, formatDate } from '@/lib/utils';
import { useToast } from '@/components/toast-provider';
import {
  Bike,
  PlusCircle,
  Search,
  Edit,
  Copy,
  Trash2,
  CheckCircle2,
  XCircle,
  Zap,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';

export default function AdminScootersPage() {
  const { showToast } = useToast();
  const [scooters, setScooters] = useState<Scooter[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteModalId, setDeleteModalId] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getScooters();
      setScooters(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();

    const handleDataChange = () => loadData();
    window.addEventListener('arsh_data_changed', handleDataChange);
    return () => window.removeEventListener('arsh_data_changed', handleDataChange);
  }, []);

  const handleToggleStock = async (id: string) => {
    try {
      const newStatus = await toggleScooterStock(id);
      showToast(`Stock changed to ${newStatus === 'AVAILABLE' ? 'Available' : 'Out of Stock'}`, 'success');
      loadData();
    } catch (err) {
      console.error(err);
      showToast('Failed to change stock status', 'error');
    }
  };

  const handleToggleFeatured = async (id: string, currentFeatured: boolean) => {
    try {
      const scooter = scooters.find((s) => s.id === id);
      if (!scooter) return;
      await saveScooter({ ...scooter, featured: !currentFeatured, is_featured: !currentFeatured });
      showToast(`Scooter ${!currentFeatured ? 'marked as Featured' : 'unfeatured'}`, 'success');
      loadData();
    } catch (err) {
      console.error(err);
      showToast('Failed to update featured status', 'error');
    }
  };

  const handleDuplicate = async (id: string) => {
    try {
      await duplicateScooter(id);
      showToast('Scooter duplicated successfully!', 'success');
      loadData();
    } catch (err) {
      console.error(err);
      showToast('Failed to duplicate scooter', 'error');
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deleteModalId) return;
    try {
      await deleteScooter(deleteModalId);
      showToast('Scooter deleted from inventory', 'info');
      setDeleteModalId(null);
      loadData();
    } catch (err) {
      console.error(err);
      showToast('Failed to delete scooter', 'error');
    }
  };

  const filteredScooters = scooters.filter((s) => {
    const term = searchTerm.toLowerCase().trim();
    return (
      !term ||
      s.model?.toLowerCase().includes(term) ||
      s.brand_name?.toLowerCase().includes(term) ||
      s.slug?.toLowerCase().includes(term)
    );
  });

  return (
    <div className="space-y-8 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9E2EC] pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#0F1B35]">
            Scooter Inventory Catalogue
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-medium">
            Manage showroom vehicles, stock status, pricing, and homepage featuring.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadData}
            className="p-2.5 rounded-xl bg-white border border-[#D9E2EC] text-[#64748B] hover:text-[#0F1B35] shadow-sm"
            title="Refresh List"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <Link
            href="/admin/scooters/new"
            className="inline-flex items-center gap-2 bg-[#42C95A] hover:bg-[#3bb850] text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add New Scooter</span>
          </Link>
        </div>
      </div>

      {/* Controls Bar (Search) */}
      <div className="bg-white border border-[#D9E2EC] rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
          <input
            type="text"
            placeholder="Search by model, brand or slug..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-white border border-[#D9E2EC] rounded-xl pl-11 pr-4 py-2.5 text-xs text-[#0F1B35] placeholder-[#94A3B8] focus:outline-none focus:border-[#42C95A] focus:ring-1 focus:ring-[#42C95A]"
          />
        </div>

        <div className="text-xs font-bold text-[#64748B]">
          SHOWING <span className="text-[#0F1B35]">{filteredScooters.length}</span> VEHICLES
        </div>
      </div>

      {/* INVENTORY TABLE */}
      <div className="bg-white border border-[#D9E2EC] rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#17233F] text-white text-[11px] font-extrabold uppercase tracking-wider">
                <th className="p-4 pl-6">Model & Image</th>
                <th className="p-4">Brand</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock Status</th>
                <th className="p-4">Hero Featured</th>
                <th className="p-4">Last Updated</th>
                <th className="p-4 text-right pr-6">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D9E2EC] text-xs">
              {loading ? (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-[#64748B]">
                    <div className="inline-flex items-center gap-2">
                      <RefreshCw className="w-4 h-4 animate-spin text-[#42C95A]" />
                      <span>Loading Inventory Data...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredScooters.length > 0 ? (
                filteredScooters.map((scooter) => {
                  const isAvailable = scooter.stock_status === 'AVAILABLE';
                  const mainImage =
                    scooter.main_image ||
                    scooter.images?.[0] ||
                    'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=300&q=80';

                  return (
                    <tr key={scooter.id} className="hover:bg-[#F8FAFC] transition-colors">
                      <td className="p-4 pl-6">
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-slate-100 border border-[#D9E2EC] shrink-0">
                            <Image
                              src={mainImage}
                              alt={scooter.model}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="font-extrabold text-[#0F1B35] text-sm">{scooter.model}</h4>
                            <span className="text-[10px] font-mono text-[#1769D2]">/{scooter.slug}</span>
                          </div>
                        </div>
                      </td>

                      <td className="p-4 font-bold text-[#0F1B35]">
                        {scooter.brand_name || 'Generic'}
                      </td>

                      <td className="p-4 font-extrabold text-[#238A3D] text-sm">
                        {formatINR(scooter.price)}
                      </td>

                      <td className="p-4">
                        <button
                          onClick={() => handleToggleStock(scooter.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-extrabold uppercase text-[10px] transition-all ${
                            isAvailable
                              ? 'bg-[#DCFCE7] text-[#15803D] border border-[#A7E3B7] hover:bg-emerald-200'
                              : 'bg-[#FEE2E2] text-[#DC2626] border border-rose-200 hover:bg-rose-200'
                          }`}
                        >
                          {isAvailable ? (
                            <>
                              <CheckCircle2 className="w-3 h-3" />
                              <span>AVAILABLE</span>
                            </>
                          ) : (
                            <>
                              <XCircle className="w-3 h-3" />
                              <span>OUT OF STOCK</span>
                            </>
                          )}
                        </button>
                      </td>

                      <td className="p-4">
                        <button
                          onClick={() => handleToggleFeatured(scooter.id, scooter.featured)}
                          className={`p-1.5 rounded-lg border transition-colors ${
                            scooter.featured
                              ? 'bg-amber-100 text-[#D97706] border-amber-300'
                              : 'bg-slate-100 text-[#94A3B8] border-slate-200 hover:text-[#D97706]'
                          }`}
                          title="Toggle Hero Featured"
                        >
                          <Zap className="w-4 h-4 fill-current" />
                        </button>
                      </td>

                      <td className="p-4 text-[#64748B] text-[11px] font-medium">
                        {formatDate(scooter.updated_at || scooter.created_at)}
                      </td>

                      <td className="p-4 text-right pr-6">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/scooters/${scooter.id}/edit`}
                            className="p-2 rounded-lg bg-[#0F1B35] text-white hover:bg-[#1E293B] transition-colors"
                            title="Edit Scooter"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </Link>

                          <button
                            onClick={() => handleDuplicate(scooter.id)}
                            className="p-2 rounded-lg bg-[#0F1B35] text-white hover:bg-[#1E293B] transition-colors"
                            title="Duplicate Scooter"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => setDeleteModalId(scooter.id)}
                            className="p-2 rounded-lg bg-[#0F1B35] text-rose-400 hover:bg-rose-600 hover:text-white transition-colors"
                            title="Delete Scooter"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-[#64748B]">
                    No scooters found matching search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* DELETE CONFIRMATION MODAL */}
      {deleteModalId && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white border border-[#D9E2EC] rounded-3xl p-6 max-w-sm w-full space-y-4 text-center shadow-xl">
            <AlertTriangle className="w-12 h-12 text-rose-500 mx-auto" />
            <h3 className="text-lg font-bold text-[#0F1B35]">Confirm Scooter Deletion</h3>
            <p className="text-xs text-[#64748B]">
              Are you sure you want to delete this scooter from the dealership inventory? This action cannot be undone.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={() => setDeleteModalId(null)}
                className="flex-1 py-2.5 rounded-xl border border-[#D9E2EC] text-xs font-bold text-[#64748B] hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700"
              >
                Delete Scooter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
