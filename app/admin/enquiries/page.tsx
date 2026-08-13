'use client';

import React, { useState, useEffect } from 'react';
import { getEnquiries, updateEnquiryStatus } from '@/lib/supabase/client';
import { Enquiry, EnquiryStatus } from '@/lib/supabase/types';
import { formatDate } from '@/lib/utils';
import { useToast } from '@/components/toast-provider';
import {
  Inbox,
  Search,
  Phone,
  MessageSquare,
  Mail,
  CheckCircle2,
  Clock,
  X,
  RefreshCw,
} from 'lucide-react';

export default function AdminEnquiriesPage() {
  const { showToast } = useToast();
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  const loadEnquiries = async () => {
    try {
      setLoading(true);
      const data = await getEnquiries();
      setEnquiries(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();

    const handleDataChange = () => loadEnquiries();
    window.addEventListener('arsh_data_changed', handleDataChange);
    return () => window.removeEventListener('arsh_data_changed', handleDataChange);
  }, []);

  const handleStatusChange = async (id: string, newStatus: EnquiryStatus) => {
    try {
      await updateEnquiryStatus(id, newStatus);
      showToast(`Enquiry status changed to ${newStatus}`, 'success');
      if (selectedEnquiry && selectedEnquiry.id === id) {
        setSelectedEnquiry((prev) => (prev ? { ...prev, status: newStatus } : null));
      }
      loadEnquiries();
    } catch (err) {
      console.error(err);
      showToast('Failed to update status', 'error');
    }
  };

  const filteredEnquiries = enquiries.filter((e) => {
    const term = searchTerm.toLowerCase();
    const matchesSearch =
      !term ||
      e.customer_name.toLowerCase().includes(term) ||
      e.phone.includes(term) ||
      e.email.toLowerCase().includes(term) ||
      (e.scooter_model && e.scooter_model.toLowerCase().includes(term));

    const matchesStatus = statusFilter === 'ALL' || e.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-white">
            Customer Enquiries Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            Review incoming customer test ride and price quote requests.
          </p>
        </div>

        <button
          onClick={loadEnquiries}
          className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white flex items-center gap-2 text-xs font-bold w-fit"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Enquiries</span>
        </button>
      </div>

      {/* Filter and Search controls */}
      <div className="flex flex-col sm:flex-row items-center gap-4 justify-between">
        <div className="relative w-full sm:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search by customer name, phone, email or scooter..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-11 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-green"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-xs font-bold text-slate-400 uppercase">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-brand-green"
          >
            <option value="ALL">All Statuses</option>
            <option value="NEW">NEW</option>
            <option value="CONTACTED">CONTACTED</option>
            <option value="CLOSED">CLOSED</option>
          </select>
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="bg-brand-card/90 border border-slate-800 rounded-3xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-900/90 border-b border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                <th className="p-4">Customer Name</th>
                <th className="p-4">Contact Details</th>
                <th className="p-4">Scooter Interest</th>
                <th className="p-4">Received Date</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Quick Contact Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredEnquiries.length > 0 ? (
                filteredEnquiries.map((enquiry) => {
                  const cleanPhone = enquiry.phone.replace(/[^0-9]/g, '');
                  return (
                    <tr
                      key={enquiry.id}
                      onClick={() => setSelectedEnquiry(enquiry)}
                      className="hover:bg-slate-900/40 transition-colors cursor-pointer"
                    >
                      <td className="p-4 font-bold text-white text-sm">
                        {enquiry.customer_name}
                      </td>

                      <td className="p-4 text-slate-300">
                        <div>{enquiry.phone}</div>
                        <div className="text-[11px] text-slate-400">{enquiry.email}</div>
                      </td>

                      <td className="p-4 font-semibold text-brand-green">
                        {enquiry.scooter_model
                          ? `${enquiry.scooter_brand ? enquiry.scooter_brand + ' ' : ''}${enquiry.scooter_model}`
                          : 'General Enquiry'}
                      </td>

                      <td className="p-4 text-slate-400 text-[11px]">
                        {formatDate(enquiry.created_at)}
                      </td>

                      <td className="p-4" onClick={(e) => e.stopPropagation()}>
                        <select
                          value={enquiry.status}
                          onChange={(e) => handleStatusChange(enquiry.id, e.target.value as EnquiryStatus)}
                          className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase border focus:outline-none ${
                            enquiry.status === 'NEW'
                              ? 'bg-purple-500/20 text-purple-400 border-purple-500/40'
                              : enquiry.status === 'CONTACTED'
                              ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                              : 'bg-slate-800 text-slate-400 border-slate-700'
                          }`}
                        >
                          <option value="NEW" className="bg-slate-900 text-purple-400">
                            NEW
                          </option>
                          <option value="CONTACTED" className="bg-slate-900 text-amber-400">
                            CONTACTED
                          </option>
                          <option value="CLOSED" className="bg-slate-900 text-slate-400">
                            CLOSED
                          </option>
                        </select>
                      </td>

                      <td className="p-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-2">
                          <a
                            href={`tel:${enquiry.phone}`}
                            className="p-2 rounded-lg bg-slate-800 text-brand-green hover:bg-slate-700"
                            title="Call Customer"
                          >
                            <Phone className="w-3.5 h-3.5" />
                          </a>
                          <a
                            href={`https://wa.me/${cleanPhone}`}
                            target="_blank"
                            rel="noreferrer"
                            className="p-2 rounded-lg bg-slate-800 text-[#25D366] hover:bg-slate-700"
                            title="WhatsApp Customer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </a>
                          <a
                            href={`mailto:${enquiry.email}`}
                            className="p-2 rounded-lg bg-slate-800 text-brand-blue hover:bg-slate-700"
                            title="Send Email"
                          >
                            <Mail className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    No customer enquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Enquiry Detail Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-brand-card border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-lg w-full space-y-6 text-white relative">
            <button
              onClick={() => setSelectedEnquiry(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-green">
                Enquiry Details
              </span>
              <h3 className="text-xl font-bold">{selectedEnquiry.customer_name}</h3>
              <p className="text-xs text-slate-400">{formatDate(selectedEnquiry.created_at)}</p>
            </div>

            <div className="space-y-3 bg-slate-900/80 p-4 rounded-2xl border border-slate-800 text-xs">
              <div>
                <span className="text-slate-400 block font-semibold">Scooter Model Interest:</span>
                <span className="font-bold text-white text-sm">
                  {selectedEnquiry.scooter_model || 'General Dealership Inquiry'}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Phone Number:</span>
                <a href={`tel:${selectedEnquiry.phone}`} className="font-bold text-brand-green">
                  {selectedEnquiry.phone}
                </a>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Email:</span>
                <a href={`mailto:${selectedEnquiry.email}`} className="font-bold text-brand-blue">
                  {selectedEnquiry.email}
                </a>
              </div>
              <div>
                <span className="text-slate-400 block font-semibold">Customer Message:</span>
                <p className="text-slate-200 mt-1 whitespace-pre-line bg-slate-950 p-3 rounded-xl border border-slate-800">
                  {selectedEnquiry.message || 'No additional message provided.'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <a
                  href={`tel:${selectedEnquiry.phone}`}
                  className="flex items-center gap-1.5 bg-brand-green text-brand-dark font-extrabold text-xs px-4 py-2.5 rounded-xl shadow-glow"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={`https://wa.me/${selectedEnquiry.phone.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1.5 bg-[#25D366] text-white font-bold text-xs px-4 py-2.5 rounded-xl"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
              </div>

              <button
                onClick={() => setSelectedEnquiry(null)}
                className="bg-slate-800 text-slate-300 font-bold text-xs px-4 py-2.5 rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
