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
      await saveScooter({ id, featured: !currentFeatured });
      showToast(`Scooter ${!currentFeatured ? 'marked as Featured' : 'unfeatured'}`, 'info');
      loadData();
    } catch (err) {
      console.error(err);
      showToast('Failed to update featured state', 'error');
    }
  };

  const handleDuplicate = async (id: string) => {
    try {
      const copied = await duplicateScooter(id);
      showToast(`Duplicated as "${copied.model}"`, 'success');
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
      showToast('Scooter deleted permanently', 'success');
      setDeleteModalId(null);
      loadData();
    } catch (err) {
      console.error(err);
      showToast('Failed to delete scooter', 'error');
    }
  };

  const filteredScooters = scooters.filter((s) => {
    const term = searchTerm.toLowerCase();
    return (
      s.model.toLowerCase().includes(term) ||
      (s.brand_name && s.brand_name.toLowerCase().includes(term))
    );
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Scooter Inventory Catalogue
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Manage scooters, toggle stock availability, edit specifications, or add new arrivals.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadData}
            className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
            title="Refresh List"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <Link
            href="/admin/scooters/new"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-green to-emerald-500 text-brand-dark font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-glow hover:brightness-110"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add New Scooter</span>
          </Link>
        </div>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          placeholder="Search by brand or model name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-11 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-green"
        />
      </div>

      {/* Inventory Table */}
      <div className="bg-brand-card/90 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900/90 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-4">Scooter</th>
                <th className="p-4">Brand</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock Status</th>
                <th className="p-4">Featured</th>
                <th className="p-4">Last Updated</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredScooters.length > 0 ? (
                filteredScooters.map((scooter) => {
                  const isAvailable = scooter.stock_status === 'AVAILABLE';
                  return (
                    <tr key={scooter.id} className="hover:bg-slate-900/40 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-10 rounded-lg overflow-hidden bg-slate-950 border border-slate-800 shrink-0">
                            <Image
                              src={scooter.main_image}
                              alt={scooter.model}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <h4 className="font-bold text-white text-sm">{scooter.model}</h4>
                            <span className="text-[10px] font-mono text-slate-500">/{scooter.slug}</span>
                          </div>
                        </div>
                      </td>

                      <td className="p-4 font-semibold text-slate-300">
                        {scooter.brand_name || 'Generic'}
                      </td>

                      <td className="p-4 font-extrabold text-white">
                        {formatINR(scooter.price)}
                      </td>

                      <td className="p-4">
                        <button
                          onClick={() => handleToggleStock(scooter.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-bold uppercase text-[10px] transition-all ${
                            isAvailable
                              ? 'bg-emerald-500/20 text-brand-green border border-brand-green/40 hover:bg-emerald-500/30'
                              : 'bg-rose-500/20 text-rose-400 border border-rose-500/40 hover:bg-rose-500/30'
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
                              ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                              : 'bg-slate-900 text-slate-500 border-slate-800 hover:text-amber-400'
                          }`}
                          title="Toggle Featured"
                        >
                          <Zap className="w-4 h-4 fill-current" />
                        </button>
                      </td>

                      <td className="p-4 text-slate-400 text-[11px]">
                        {formatDate(scooter.updated_at || scooter.created_at)}
                      </td>

                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/scooters/${scooter.id}/edit`}
                            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-brand-green hover:text-brand-dark transition-colors"
                            title="Edit Scooter"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </Link>

                          <button
                            onClick={() => handleDuplicate(scooter.id)}
                            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:bg-brand-blue hover:text-white transition-colors"
                            title="Duplicate Scooter"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>

                          <button
                            onClick={() => setDeleteModalId(scooter.id)}
                            className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-rose-600 hover:text-white transition-colors"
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
                  <td colSpan={7} className="p-8 text-center text-slate-500">
                    No scooters found matching search query.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-brand-card border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-6 text-white text-center">
            <div className="w-12 h-12 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold">Delete Scooter Permanently?</h3>
              <p className="text-xs text-slate-400">
                This action cannot be undone. This scooter will be permanently removed from the public website catalogue.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setDeleteModalId(null)}
                className="w-1/2 bg-slate-900 text-slate-300 font-bold text-xs py-3 rounded-xl border border-slate-800"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteConfirm}
                className="w-1/2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs py-3 rounded-xl shadow-lg"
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
