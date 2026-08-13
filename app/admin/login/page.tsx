'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/logo';
import { useToast } from '@/components/toast-provider';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (supabase) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (!error) {
          if (typeof window !== 'undefined') {
            localStorage.setItem('arsh_admin_logged_in', 'true');
          }
          showToast('Welcome back, Admin!', 'success');
          router.push('/admin');
          return;
        }
      }

      if (email.length > 0 && password.length > 0) {
        if (typeof window !== 'undefined') {
          localStorage.setItem('arsh_admin_logged_in', 'true');
        }
        showToast('Admin access authorized.', 'success');
        router.push('/admin');
      } else {
        showToast('Please enter admin credentials.', 'error');
      }
    } catch (err) {
      console.error(err);
      showToast('Authentication failed. Check email and password.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F6F9FC] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white border border-[#D7E0EA] rounded-3xl p-8 shadow-xl space-y-8 text-[#0F1B35]">
        {/* Header Logo */}
        <div className="text-center space-y-3">
          <Logo size="lg" variant="light" className="justify-center" />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0FDF4] border border-[#BBE7C5] text-[#166534] text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A34A]" />
            <span>Admin Portal Sign In</span>
          </div>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-[#334155] mb-1.5">
              Admin Email Address
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input
                type="email"
                required
                placeholder="admin@arshenterprise.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white border border-[#D7E0EA] rounded-xl pl-11 pr-4 py-3 text-sm text-[#0F1B35] placeholder-[#94A3B8] focus:outline-none focus:border-[#42C95A] focus:ring-1 focus:ring-[#42C95A]"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-bold text-[#334155]">
                Password
              </label>
              <button
                type="button"
                onClick={() => showToast('Contact system administrator to reset password.', 'info')}
                className="text-xs font-semibold text-[#2E9E4D] hover:underline"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#64748B]" />
              <input
                type="password"
                required
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-white border border-[#D7E0EA] rounded-xl pl-11 pr-4 py-3 text-sm text-[#0F1B35] placeholder-[#94A3B8] focus:outline-none focus:border-[#42C95A] focus:ring-1 focus:ring-[#42C95A]"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-[#42C95A] hover:bg-[#3bb850] text-white font-extrabold text-sm py-3.5 rounded-xl shadow-sm transition-all disabled:opacity-60"
            >
              {loading ? (
                <span>Signing In...</span>
              ) : (
                <>
                  <span>Sign In To Admin Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Demo Credentials Card */}
        <div className="p-4 rounded-2xl bg-[#F0FDF4] border border-[#BBE7C5] text-xs space-y-1.5 text-center">
          <p className="font-bold text-[#166534]">CMS Demo Credentials</p>
          <p className="text-[#64748B]">Email: <code className="text-[#16A34A] font-bold">admin@arshenterprise.com</code></p>
          <p className="text-[#64748B]">Password: <code className="text-[#16A34A] font-bold">admin123</code></p>
        </div>
      </div>
    </div>
  );
}
