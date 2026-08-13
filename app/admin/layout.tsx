'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { ShieldAlert } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // If on /admin/login page, render without sidebar shell
  const isLoginPage = pathname === '/admin/login';

  useEffect(() => {
    if (isLoginPage) {
      setCheckingAuth(false);
      return;
    }

    if (typeof window !== 'undefined') {
      const loggedIn = localStorage.getItem('arsh_admin_logged_in');
      if (loggedIn === 'true') {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
        router.push('/admin/login');
      }
      setCheckingAuth(false);
    }
  }, [pathname, isLoginPage, router]);

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (checkingAuth) {
    return (
      <div className="min-h-screen bg-[#F6F9FC] flex items-center justify-center text-[#64748B] text-sm">
        <div className="flex items-center gap-3 bg-white p-6 rounded-2xl border border-[#D9E2EC] shadow-sm animate-pulse">
          <div className="w-5 h-5 border-2 border-[#42C95A] border-t-transparent rounded-full animate-spin" />
          <span>Verifying Admin Portal Access...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#F6F9FC] flex items-center justify-center p-4">
        <div className="bg-white p-8 rounded-3xl border border-[#D9E2EC] shadow-md text-center space-y-4 max-w-sm">
          <ShieldAlert className="w-12 h-12 text-rose-500 mx-auto" />
          <h2 className="text-xl font-bold text-[#0F1B35]">Access Restricted</h2>
          <p className="text-xs text-[#64748B]">Please sign in with administrator credentials to view the CMS.</p>
          <button
            onClick={() => router.push('/admin/login')}
            className="w-full bg-[#42C95A] hover:bg-[#3bb850] text-white font-bold text-xs py-3 rounded-xl transition-all"
          >
            Go to Admin Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F6F9FC] text-[#0F1B35] flex flex-col lg:flex-row">
      <AdminSidebar />
      <main className="flex-1 p-6 sm:p-8 lg:p-10 max-w-7xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
