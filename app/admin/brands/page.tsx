'use client';

import React, { useState, useEffect } from 'react';
import { getBrands, saveBrand, deleteBrand } from '@/lib/supabase/client';
import { Brand } from '@/lib/supabase/types';
import { useToast } from '@/components/toast-provider';
import { Tag, Plus, Edit, Trash2, X, RefreshCw } from 'lucide-react';

export default function AdminBrandsPage() {
  const { showToast } = useToast();
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingBrand, setEditingBrand] = useState<Brand | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    logo: '',
  });

  const loadBrands = async () => {
    try {
      setLoading(true);
      const data = await getBrands();
      setBrands(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBrands();

    const handleDataChange = () => loadBrands();
    window.addEventListener('arsh_data_changed', handleDataChange);
    return () => window.removeEventListener('arsh_data_changed', handleDataChange);
  }, []);

  const handleOpenAdd = () => {
    setEditingBrand(null);
    setFormData({ name: '', logo: '' });
    setModalOpen(true);
  };

  const handleOpenEdit = (brand: Brand) => {
    setEditingBrand(brand);
    setFormData({ name: brand.name, logo: brand.logo || '' });
    setModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      showToast('Brand name is required', 'error');
      return;
    }

    try {
      await saveBrand({
        id: editingBrand ? editingBrand.id : undefined,
        name: formData.name.trim(),
        logo: formData.logo.trim() || undefined,
      });

      showToast(
        editingBrand
          ? `Brand "${formData.name}" updated successfully`
          : `Brand "${formData.name}" added successfully`,
        'success'
      );
      setModalOpen(false);
      loadBrands();
    } catch (err) {
      console.error(err);
      showToast('Failed to save brand', 'error');
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete brand "${name}"?`)) return;
    try {
      await deleteBrand(id);
      showToast(`Brand "${name}" deleted`, 'success');
      loadBrands();
    } catch (err) {
      console.error(err);
      showToast('Failed to delete brand', 'error');
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D9E2EC] pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#0F1B35]">
            Scooter Brands Management
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1 font-medium">
            Add or edit manufacturers available in your dealership (OLA, Ather, TVS, Chetak, etc.).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={loadBrands}
            className="p-2.5 rounded-xl bg-white border border-[#D9E2EC] text-[#64748B] hover:text-[#0F1B35] shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 bg-[#42C95A] hover:bg-[#3bb850] text-white font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>+ Add New Brand</span>
          </button>
        </div>
      </div>

      {/* Brands Table */}
      <div className="bg-white border border-[#D9E2EC] rounded-3xl overflow-hidden shadow-sm max-w-4xl">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#17233F] text-white font-extrabold uppercase tracking-wider">
              <th className="p-4 pl-6">Brand Name</th>
              <th className="p-4">Logo URL</th>
              <th className="p-4 text-right pr-6">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#D9E2EC]">
            {loading ? (
              <tr>
                <td colSpan={3} className="p-12 text-center text-[#64748B]">
                  Loading Brands...
                </td>
              </tr>
            ) : brands.length > 0 ? (
              brands.map((b) => (
                <tr key={b.id} className="hover:bg-[#F8FAFC] transition-colors">
                  <td className="p-4 pl-6 font-extrabold text-[#0F1B35] text-sm flex items-center gap-2">
                    <Tag className="w-4 h-4 text-[#42C95A]" />
                    <span>{b.name}</span>
                  </td>
                  <td className="p-4 text-[#1769D2] font-mono text-[11px] truncate max-w-xs">
                    {b.logo || 'No logo image set'}
                  </td>
                  <td className="p-4 text-right pr-6">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => handleOpenEdit(b)}
                        className="p-2 rounded-lg bg-[#0F1B35] text-white hover:bg-[#1E293B] transition-colors"
                        title="Edit Brand"
                      >
                        <Edit className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDelete(b.id, b.name)}
                        className="p-2 rounded-lg bg-[#0F1B35] text-rose-400 hover:bg-rose-600 hover:text-white transition-colors"
                        title="Delete Brand"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={3} className="p-12 text-center text-[#64748B]">
                  No brands created yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Brand Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white border border-[#D9E2EC] rounded-3xl p-6 sm:p-8 max-w-md w-full space-y-6 text-[#0F1B35] relative shadow-xl">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-[#64748B] hover:text-[#0F1B35]"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-xl font-extrabold">
                {editingBrand ? 'Edit Brand' : 'Add New Brand'}
              </h3>
              <p className="text-xs text-[#64748B] mt-1 font-medium">
                Enter manufacturer details for scooter inventory categorization.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">
                  Brand Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. OLA Electric"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-2.5 text-sm text-[#0F1B35] font-semibold focus:outline-none focus:border-[#42C95A]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">
                  Logo URL (Optional)
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.logo}
                  onChange={(e) => setFormData({ ...formData, logo: e.target.value })}
                  className="w-full bg-white border border-[#D9E2EC] rounded-xl px-4 py-2.5 text-sm text-[#0F1B35] font-mono focus:outline-none focus:border-[#42C95A]"
                />
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="w-1/2 bg-slate-100 hover:bg-slate-200 text-[#0F1B35] font-bold text-xs py-3 rounded-xl border border-[#D9E2EC]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 bg-[#42C95A] hover:bg-[#3bb850] text-white font-extrabold text-xs py-3 rounded-xl shadow-sm transition-all"
                >
                  Save Brand
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
