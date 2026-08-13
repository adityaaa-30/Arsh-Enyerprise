'use client';

import React, { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { AdminSidebar } from '@/components/admin/admin-sidebar';
import { ShieldAlert } from 'lucide-react';

import { supabase } from '@/lib/supabase/client';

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

    let subscription: { unsubscribe: () => void } | null = null;

    const checkSession = async () => {
      try {
        if (!supabase) {
          setIsAuthenticated(false);
          setCheckingAuth(false);
          router.push('/admin/login');
          return;
        }

        const { data: { session } } = await supabase.auth.getSession();
        const isAdmin = session?.user?.app_metadata?.role === 'admin';

        if (session && isAdmin) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
          router.push('/admin/login');
        }
      } catch (err) {
        console.error('Error checking auth session:', err);
        setIsAuthenticated(false);
        router.push('/admin/login');
      } finally {
        setCheckingAuth(false);
      }
    };

    checkSession();

    if (supabase) {
      const { data } = supabase.auth.onAuthStateChange((_event, session) => {
        const isAdmin = session?.user?.app_metadata?.role === 'admin';
        if (session && isAdmin) {
          setIsAuthenticated(true);
        } else {
          setIsAuthenticated(false);
          if (!isLoginPage) {
            router.push('/admin/login');
          }
        }
      });
      subscription = data.subscription;
    }

    return () => {
      if (subscription) {
        subscription.unsubscribe();
      }
    };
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
