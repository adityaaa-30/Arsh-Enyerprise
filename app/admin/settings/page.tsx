'use client';

import React, { useState, useEffect } from 'react';
import { getSettings, updateSettings } from '@/lib/supabase/client';
import { BusinessSettings } from '@/lib/supabase/types';
import { useToast } from '@/components/toast-provider';
import { Settings, Save, MapPin, Phone, Mail, MessageSquare, Globe } from 'lucide-react';

export default function AdminSettingsPage() {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<BusinessSettings>({
    id: 'st1',
    business_name: 'Arsh Enterprise',
    phone: '+91 98765 43210',
    whatsapp: '919876543210',
    email: 'info@arshenterprise.com',
    address: 'Arsh Enterprise Scooter Dealership, Main GT Road, Near Central Bus Terminus, Kolkata, West Bengal - 700001',
    maps_url: 'https://www.google.com/maps/embed?pb=...',
    logo_url: '/logo.svg',
    description: 'Arsh Enterprise is Kolkata premier authorized electric scooter dealership.',
    social_links: {
      facebook: '',
      instagram: '',
    },
    updated_at: new Date().toISOString(),
  });

  useEffect(() => {
    getSettings().then((data) => {
      if (data) setFormData(data);
    }).catch(console.error);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      await updateSettings(formData);
      showToast('Dealership settings saved successfully!', 'success');
    } catch (err) {
      console.error(err);
      showToast('Failed to save settings', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-16 max-w-4xl">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-2xl sm:text-3xl font-black text-white">
          Dealership Global Settings
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 mt-1">
          Update phone numbers, WhatsApp, showroom address, and maps location. The public website updates automatically.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* General Business Info */}
        <div className="bg-brand-card/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="w-10 h-10 rounded-xl bg-brand-green/10 text-brand-green border border-brand-green/30 flex items-center justify-center">
              <Globe className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Business Identity</h2>
              <p className="text-xs text-slate-400">Public dealership title & description.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Business Name *
              </label>
              <input
                type="text"
                required
                value={formData.business_name}
                onChange={(e) => setFormData({ ...formData, business_name: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-green"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Logo Asset Path / URL
              </label>
              <input
                type="text"
                value={formData.logo_url}
                onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-green"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Dealership Description
            </label>
            <textarea
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-green resize-none"
            />
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-brand-card/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="w-10 h-10 rounded-xl bg-brand-blue/10 text-brand-blue border border-brand-blue/30 flex items-center justify-center">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Contact & WhatsApp Channels</h2>
              <p className="text-xs text-slate-400">Phone numbers used for customer calls and WhatsApp CTA buttons.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Phone Number *
              </label>
              <input
                type="text"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-green"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                WhatsApp Number (Digits with country code) *
              </label>
              <input
                type="text"
                required
                placeholder="919876543210"
                value={formData.whatsapp}
                onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white font-mono focus:outline-none focus:border-brand-green"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-green"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Showroom Physical Address *
            </label>
            <input
              type="text"
              required
              value={formData.address}
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-brand-green"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              Google Maps Embed URL *
            </label>
            <input
              type="url"
              required
              value={formData.maps_url}
              onChange={(e) => setFormData({ ...formData, maps_url: e.target.value })}
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl px-4 py-3 text-xs text-white font-mono focus:outline-none focus:border-brand-green"
            />
          </div>
        </div>

        {/* Submit */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-brand-green to-emerald-500 text-brand-dark font-extrabold text-sm px-8 py-3.5 rounded-xl shadow-glow hover:brightness-110 transition-all disabled:opacity-60"
          >
            <Save className="w-4 h-4" />
            <span>{loading ? 'Saving Settings...' : 'Save Settings'}</span>
          </button>
        </div>
      </form>
    </div>
  );
}
