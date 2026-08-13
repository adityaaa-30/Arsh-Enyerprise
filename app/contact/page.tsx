'use client';

import React, { useState, useEffect } from 'react';
import { getSettings } from '@/lib/supabase/client';
import { BusinessSettings } from '@/lib/supabase/types';
import { useToast } from '@/components/toast-provider';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { Phone, Mail, MapPin, Send, MessageSquare, Clock } from 'lucide-react';

export default function ContactPage() {
  const { showToast } = useToast();
  const [settings, setSettings] = useState<BusinessSettings | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    getSettings().then(setSettings).catch(console.error);
  }, []);

  const [honeypot, setHoneypot] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim()) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    try {
      setLoading(true);
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: formData.name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          website: honeypot,
        }),
      });

      if (res.status === 429) {
        showToast('Too many requests. Please wait a moment and try again.', 'error');
        return;
      }

      if (!res.ok) {
        showToast('Failed to send message. Please try again.', 'error');
        return;
      }

      showToast('Enquiry sent successfully! Our executive will contact you shortly.', 'success');
      setFormData({ name: '', phone: '', email: '', message: '' });
    } catch (err) {
      console.error(err);
      showToast('Failed to send message. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-offwhite text-darktext">
      <section className="bg-gradient-to-b from-white via-slate-50 to-blue-50/40 text-darktext pt-32 pb-16 px-6 sm:px-8 lg:px-12 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[2px] bg-brand-green" />
            <span className="eyebrow text-slate-500">CONNECT WITH US</span>
          </div>
          <h1 className="font-display text-display-xl font-bold uppercase tracking-tight text-darktext">
            GET IN TOUCH.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
            Have questions regarding electric scooter models, certified battery range, test ride scheduling, or on-road pricing in Kolkata? Contact our showroom team.
          </p>
        </div>
      </section>

      <section className="py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Dealership Info Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-slate-200 p-8 space-y-6">
                <h2 className="font-display text-xl font-bold uppercase text-darktext border-b border-slate-100 pb-4">
                  SHOWROOM DETAILS
                </h2>

                <div className="space-y-6 text-xs font-display">
                  <div className="flex items-start gap-4">
                    <MapPin className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                    <div>
                      <span className="eyebrow text-[9px] text-slate-400 block">ADDRESS</span>
                      <p className="font-bold text-darktext mt-0.5">
                        {settings?.address || 'Main GT Road, Near Central Bus Terminus, Kolkata, WB - 700001'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Phone className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                    <div>
                      <span className="eyebrow text-[9px] text-slate-400 block">PHONE</span>
                      <a href={`tel:${settings?.phone}`} className="font-bold text-darktext hover:text-brand-blue transition-colors">
                        {settings?.phone || '+91 98765 43210'}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <MessageSquare className="w-5 h-5 text-brand-green shrink-0 mt-0.5" />
                    <div>
                      <span className="eyebrow text-[9px] text-slate-400 block">WHATSAPP</span>
                      <a
                        href={`https://wa.me/${settings?.whatsapp}`}
                        target="_blank"
                        rel="noreferrer"
                        className="font-bold text-darktext hover:text-brand-green transition-colors"
                      >
                        +{settings?.whatsapp || '919876543210'}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <Mail className="w-5 h-5 text-brand-blue shrink-0 mt-0.5" />
                    <div>
                      <span className="eyebrow text-[9px] text-slate-400 block">EMAIL</span>
                      <a href={`mailto:${settings?.email}`} className="font-bold text-darktext hover:text-brand-blue transition-colors">
                        {settings?.email || 'info@arshenterprise.com'}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs font-display text-slate-500">
                  <Clock className="w-4 h-4 text-brand-blue" />
                  <span>MON - SAT: 9:30 AM - 8:00 PM</span>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 bg-white border border-slate-200 p-8 space-y-6">
              <div className="space-y-1">
                <span className="eyebrow text-brand-blue text-[10px]">ONLINE FORM</span>
                <h2 className="font-display text-2xl font-bold uppercase text-darktext">
                  GET IN TOUCH WITH US.
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot field — invisible to real users, catches bots */}
                <div style={{ display: 'none' }} aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    type="text"
                    id="website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block eyebrow text-[10px] text-slate-500 mb-1.5">FULL NAME *</label>
                  <input
                    type="text"
                    required
                    placeholder="ENTER YOUR FULL NAME"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-softgrey/60 border border-slate-200 px-4 py-3 text-xs font-display font-medium text-darktext placeholder-slate-400 focus:outline-none focus:border-brand-blue uppercase"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block eyebrow text-[10px] text-slate-500 mb-1.5">PHONE NUMBER *</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-softgrey/60 border border-slate-200 px-4 py-3 text-xs font-display font-medium text-darktext placeholder-slate-400 focus:outline-none focus:border-brand-blue uppercase"
                    />
                  </div>

                  <div>
                    <label className="block eyebrow text-[10px] text-slate-500 mb-1.5">EMAIL ADDRESS *</label>
                    <input
                      type="email"
                      required
                      placeholder="NAME@EXAMPLE.COM"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-softgrey/60 border border-slate-200 px-4 py-3 text-xs font-display font-medium text-darktext placeholder-slate-400 focus:outline-none focus:border-brand-blue uppercase"
                    />
                  </div>
                </div>

                <div>
                  <label className="block eyebrow text-[10px] text-slate-500 mb-1.5">YOUR MESSAGE</label>
                  <textarea
                    rows={4}
                    placeholder="ASK ABOUT TEST RIDE SLOTS, PRICE QUOTES, OR SCOOTER MODELS..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-softgrey/60 border border-slate-200 px-4 py-3 text-xs font-display font-medium text-darktext placeholder-slate-400 focus:outline-none focus:border-brand-blue resize-none uppercase"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center text-xs tracking-wider !py-3.5"
                >
                  {loading ? (
                    <span>SENDING...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>SEND MESSAGE</span>
                    </>
                  )}
                </button>
              </form>
            </div>

          </div>

          {/* Location Map Embed */}
          <div className="space-y-4 pt-8 border-t border-slate-200">
            <span className="eyebrow text-brand-blue">LOCATION</span>
            <h2 className="font-display text-2xl font-bold uppercase text-darktext">
              SHOWROOM MAP.
            </h2>
            <div className="aspect-[16/6] w-full border border-slate-200 bg-white">
              <iframe
                src={
                  settings?.maps_url ||
                  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14736.295240212727!2d88.363886!3d22.572646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjLCsDM0JzIxLjUiTiA4OMKwMjEnNTAuMCJF!5e0!3m2!1sen!2sin!4v1700000000000'
                }
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Arsh Enterprise Location Map"
              />
            </div>
          </div>
        </div>
      </section>

      <WhatsAppButton variant="floating" />
    </div>
  );
}
