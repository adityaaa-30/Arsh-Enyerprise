'use client';

import React, { useState, useEffect } from 'react';
import { X, Send, CheckCircle2, ShieldCheck } from 'lucide-react';
import { createEnquiry } from '@/lib/supabase/client';
import { useToast } from './toast-provider';

interface EnquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  scooterId?: string;
  scooterBrand?: string;
  scooterModel?: string;
}

export function EnquiryModal({
  isOpen,
  onClose,
  scooterId,
  scooterBrand,
  scooterModel,
}: EnquiryModalProps) {
  const { showToast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: '',
    honeypot: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (scooterModel) {
      setFormData((prev) => ({
        ...prev,
        message: `Hello, I am interested in the ${scooterBrand ? scooterBrand + ' ' : ''}${scooterModel}. Please send me current pricing and availability details.`,
      }));
    }
  }, [scooterModel, scooterBrand]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formData.honeypot) return;

    if (!formData.name.trim() || !formData.phone.trim() || !formData.email.trim()) {
      showToast('Please fill in all required fields.', 'error');
      return;
    }

    try {
      setLoading(true);
      await createEnquiry({
        scooter_id: scooterId,
        scooter_brand: scooterBrand,
        scooter_model: scooterModel,
        customer_name: formData.name.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        message: formData.message.trim(),
      });

      setSubmitted(true);
      showToast('Enquiry sent successfully! Our team will contact you shortly.', 'success');
      setTimeout(() => {
        setSubmitted(false);
        setFormData({ name: '', phone: '', email: '', message: '', honeypot: '' });
        onClose();
      }, 2000);
    } catch (err) {
      console.error(err);
      showToast('Failed to submit enquiry. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-navy border border-slate-800 p-8 shadow-2xl overflow-hidden text-white font-display">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-12 h-12 bg-green-brand/20 border border-green-brand flex items-center justify-center mx-auto text-green-brand">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="font-display text-2xl font-bold uppercase text-white">ENQUIRY RECEIVED!</h3>
            <p className="text-xs font-sans text-slate-300 max-w-md mx-auto">
              Thank you for reaching out to Arsh Enterprise. Our sales team will get back to you shortly.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 eyebrow text-[9px] text-green-brand mb-2">
                <ShieldCheck className="w-3.5 h-3.5" />
                DEALERSHIP ENQUIRY
              </div>
              <h2 className="font-display text-2xl font-bold uppercase text-white">
                {scooterModel ? `ENQUIRE ABOUT ${scooterModel}` : 'GET IN TOUCH'}
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="website_url"
                value={formData.honeypot}
                onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                className="hidden"
              />

              <div>
                <label className="block eyebrow text-[9px] text-slate-400 mb-1">
                  FULL NAME *
                </label>
                <input
                  type="text"
                  required
                  placeholder="E.G. RAJESH KUMAR"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-charcoal border border-slate-700 px-4 py-2.5 text-xs font-display text-white placeholder-slate-500 focus:outline-none focus:border-blue-brand uppercase"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block eyebrow text-[9px] text-slate-400 mb-1">
                    PHONE NUMBER *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-charcoal border border-slate-700 px-4 py-2.5 text-xs font-display text-white placeholder-slate-500 focus:outline-none focus:border-blue-brand uppercase"
                  />
                </div>
                <div>
                  <label className="block eyebrow text-[9px] text-slate-400 mb-1">
                    EMAIL ADDRESS *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="NAME@EXAMPLE.COM"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-charcoal border border-slate-700 px-4 py-2.5 text-xs font-display text-white placeholder-slate-500 focus:outline-none focus:border-blue-brand uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block eyebrow text-[9px] text-slate-400 mb-1">
                  MESSAGE / REQUIREMENTS
                </label>
                <textarea
                  rows={3}
                  placeholder="SPECIFY COLOR PREFERENCE OR TEST RIDE REQUEST..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-charcoal border border-slate-700 px-4 py-2.5 text-xs font-display text-white placeholder-slate-500 focus:outline-none focus:border-blue-brand resize-none uppercase"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center text-xs tracking-wider !py-3"
                >
                  {loading ? (
                    <span>SUBMITTING...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>SUBMIT ENQUIRY</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
