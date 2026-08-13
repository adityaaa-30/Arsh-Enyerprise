'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from './logo';
import { Phone, Mail, MapPin, ArrowUpRight } from 'lucide-react';
import { getSettings } from '@/lib/supabase/client';
import { BusinessSettings } from '@/lib/supabase/types';

export function Footer() {
  const pathname = usePathname();
  const [settings, setSettings] = useState<BusinessSettings | null>(null);

  useEffect(() => {
    getSettings().then(setSettings).catch(console.error);
  }, []);

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-navy border-t border-slate-800 text-slate-300 text-xs">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand Info */}
        <div className="space-y-4 md:col-span-1">
          <Logo size="md" variant="dark" />
          <p className="text-slate-400 text-xs leading-relaxed font-medium">
            {settings?.description ||
              'Arsh Enterprise is Kolkata premier multi-brand electric scooter dealership. Certified battery range, official warranty support, and immediate test rides.'}
          </p>
        </div>

        {/* Navigation */}
        <div className="space-y-4 font-display">
          <span className="eyebrow text-brand-green text-[10px] block font-bold tracking-widest">NAVIGATION</span>
          <ul className="space-y-2.5 text-xs font-medium">
            <li>
              <Link href="/" className="text-slate-300 hover:text-brand-green transition-colors inline-block">
                HOME
              </Link>
            </li>
            <li>
              <Link href="/scooters" className="text-slate-300 hover:text-brand-green transition-colors inline-block">
                SCOOTERS CATALOGUE
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-slate-300 hover:text-brand-green transition-colors inline-block">
                ABOUT US
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-slate-300 hover:text-brand-green transition-colors inline-block">
                CONTACT SHOWROOM
              </Link>
            </li>
          </ul>
        </div>

        {/* Featured Brands */}
        <div className="space-y-4 font-display">
          <span className="eyebrow text-brand-green text-[10px] block font-bold tracking-widest">BRANDS WE DEAL IN</span>
          <ul className="space-y-2.5 text-xs font-medium text-slate-400">
            <li className="hover:text-slate-200 transition-colors">OLA ELECTRIC</li>
            <li className="hover:text-slate-200 transition-colors">ATHER ENERGY</li>
            <li className="hover:text-slate-200 transition-colors">TVS ELECTRIC</li>
            <li className="hover:text-slate-200 transition-colors">BAJAJ CHETAK</li>
            <li className="hover:text-slate-200 transition-colors">HERO VIDA</li>
          </ul>
        </div>

        {/* Showroom Contact */}
        <div className="space-y-4 font-display">
          <span className="eyebrow text-brand-green text-[10px] block font-bold tracking-widest">SHOWROOM CONTACT</span>
          <ul className="space-y-3 text-xs">
            <li className="flex items-start gap-2.5 text-slate-300">
              <MapPin className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
              <span>{settings?.address || 'Main GT Road, Near Central Bus Terminus, Kolkata, WB'}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-brand-blueLight shrink-0" />
              <a href={`tel:${settings?.phone}`} className="text-slate-300 hover:text-brand-green transition-colors">
                {settings?.phone || '+91 98765 43210'}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-brand-blueLight shrink-0" />
              <a href={`mailto:${settings?.email}`} className="text-slate-300 hover:text-brand-green transition-colors">
                {settings?.email || 'info@arshenterprise.com'}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800/80 py-6 bg-navy">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-4 font-display text-slate-400">
          <p>© {new Date().getFullYear()} ARSH ENTERPRISE. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-4">
            <Link
              href="/admin/login"
              className="inline-flex items-center gap-1 text-slate-400 hover:text-brand-green transition-colors"
            >
              <span>ADMIN CMS PORTAL</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
