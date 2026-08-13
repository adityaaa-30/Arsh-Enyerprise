'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Logo } from '@/components/logo';
import {
  LayoutDashboard,
  Bike,
  Tag,
  Inbox,
  Settings,
  LogOut,
  Menu,
  X,
  PlusCircle,
} from 'lucide-react';

import { supabase } from '@/lib/supabase/client';

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { name: 'Dashboard', href: '/admin', icon: LayoutDashboard },
    { name: 'Scooters Inventory', href: '/admin/scooters', icon: Bike },
    { name: 'Brands', href: '/admin/brands', icon: Tag },
    { name: 'Business Settings', href: '/admin/settings', icon: Settings },
  ];

  const handleLogout = async () => {
    try {
      if (supabase) {
        await supabase.auth.signOut();
      }
    } catch (err) {
      console.error('Error signing out:', err);
    } finally {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('arsh_admin_logged_in');
      }
      router.push('/admin/login');
    }
  };

  return (
    <>
      {/* Mobile Top Navigation Bar */}
      <div className="lg:hidden bg-[#071426] border-b border-slate-800 p-4 flex items-center justify-between sticky top-0 z-30">
        <Logo size="sm" variant="dark" />
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-xl bg-slate-900 text-[#CBD5E1] border border-slate-800"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Desktop Sidebar & Mobile Drawer Overlay */}
      <aside
        className={`fixed lg:sticky top-0 left-0 bottom-0 z-40 w-64 bg-[#071426] border-r border-slate-800 flex flex-col justify-between p-6 transition-transform duration-300 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="space-y-8">
          {/* Header Logo */}
          <div className="flex items-center justify-between">
            <Logo size="md" variant="dark" />
            <span className="hidden lg:inline-block px-2 py-0.5 rounded bg-[#42C95A]/10 text-[#42C95A] text-[10px] font-bold uppercase tracking-widest border border-[#42C95A]/30">
              CMS Portal
            </span>
          </div>

          {/* Quick Action Button */}
          <Link
            href="/admin/scooters/new"
            onClick={() => setMobileOpen(false)}
            className="w-full flex items-center justify-center gap-2 bg-[#42C95A] hover:bg-[#3bb850] text-white font-extrabold text-xs py-3 rounded-xl shadow-sm transition-all"
          >
            <PlusCircle className="w-4 h-4" />
            <span>+ Add New Scooter</span>
          </Link>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === '/admin'
                  ? pathname === '/admin'
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-semibold text-xs sm:text-sm transition-colors ${
                    isActive
                      ? 'bg-[#42C95A]/15 text-[#42C95A] border border-[#42C95A]/30 font-bold'
                      : 'text-[#CBD5E1] hover:bg-slate-900 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-[#42C95A]' : 'text-[#CBD5E1]'}`} />
                  <span>{item.name}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Logout Button */}
        <div className="pt-6 border-t border-slate-800 space-y-4">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-[#42C95A] font-bold text-xs">
              AD
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white">Dealership Admin</span>
              <span className="text-[10px] text-[#94A3B8]">Authorized Manager</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-rose-500/10 hover:text-white border border-slate-800 text-[#CBD5E1] text-xs font-bold py-2.5 rounded-xl transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>
    </>
  );
}
