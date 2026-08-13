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

  // ALL HOOKS MUST BE CALLED BEFORE CONDITIONAL RETURNS (Rules of Hooks)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-navy/90 backdrop-blur-lg border-b border-slate-800/60 py-4 shadow-2xl'
          : 'bg-gradient-to-b from-navy/90 via-navy/50 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group focus:outline-none">
          <Logo size="md" />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-display text-xs font-semibold tracking-wider uppercase transition-colors relative py-1 nav-link ${
                  isActive ? 'text-white active' : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link href="/scooters" className="btn-primary group flex items-center gap-2 font-display text-xs tracking-wider">
            <span>EXPLORE SCOOTERS</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-3">
          <Link
            href="/contact"
            className="text-xs font-display font-semibold tracking-wider bg-blue-brand/20 border border-blue-brand/50 text-blue-light px-3 py-1.5"
          >
            ENQUIRE
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white focus:outline-none"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-navy/98 border-b border-slate-800 px-6 pt-6 pb-8 space-y-4 shadow-2xl">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`block font-display text-lg font-bold tracking-wide py-2 transition-colors ${
                  isActive
                    ? 'text-green-brand pl-2 border-l-2 border-green-brand'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="pt-4 border-t border-slate-800">
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full btn-primary justify-center text-xs tracking-wider flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>CONTACT SHOWROOM</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
