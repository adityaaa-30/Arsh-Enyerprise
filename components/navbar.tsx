'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from './logo';
import { Menu, X, ArrowRight, PhoneCall } from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Hide public navbar on admin pages
  if (pathname?.startsWith('/admin')) {
    return null;
  }

  const navLinks = [
    { name: 'HOME', href: '/' },
    { name: 'SCOOTERS', href: '/scooters' },
    { name: 'ABOUT', href: '/about' },
    { name: 'CONTACT', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/80 py-3 shadow-navbar-light'
            : 'bg-gradient-to-b from-white/90 via-white/50 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Company Logo */}
          <Link href="/" className="group focus:outline-none z-50">
            <Logo size="md" variant="light" />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`font-display text-xs font-bold tracking-wider uppercase transition-colors relative py-1 nav-link ${
                    isActive ? 'text-brand-blue active' : 'text-slate-700 hover:text-brand-blue'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Editorial CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/scooters"
              className="btn-editorial font-display text-xs tracking-wider group"
            >
              <span>EXPLORE SCOOTERS</span>
              <ArrowRight className="w-3.5 h-3.5 arrow-icon" />
            </Link>
          </div>

          {/* Mobile Hamburger Trigger */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-darktext hover:text-brand-blue focus:outline-none rounded-lg"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Drawer Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-white/98 backdrop-blur-xl md:hidden flex flex-col justify-between pt-24 pb-8 px-6 animate-in fade-in duration-200">
          <div className="space-y-6">
            <div className="eyebrow text-slate-400 text-[10px]">NAVIGATION MENU</div>

            <nav className="space-y-4">
              {navLinks.map((link, index) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block font-display text-3xl font-bold tracking-tight uppercase py-2 transition-all ${
                      isActive
                        ? 'text-brand-blue pl-3 border-l-4 border-brand-blue'
                        : 'text-darktext hover:text-brand-blue'
                    }`}
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom Actions inside Mobile Drawer */}
          <div className="space-y-4 pt-6 border-t border-slate-200">
            <Link
              href="/scooters"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full btn-primary justify-center text-xs tracking-wider flex items-center gap-2 !py-3.5"
            >
              <span>EXPLORE ALL SCOOTERS</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full btn-secondary justify-center text-xs tracking-wider flex items-center gap-2 !py-3"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>SHOWROOM CONTACT</span>
            </Link>

            <div className="text-center pt-2">
              <span className="eyebrow text-slate-400 text-[9px]">KOLKATA • WEST BENGAL</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
