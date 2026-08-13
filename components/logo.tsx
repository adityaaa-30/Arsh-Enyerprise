import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'full' | 'icon' | 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className = '', variant = 'full', size = 'md' }: LogoProps) {
  const containerHeights = {
    sm: 'h-8',
    md: 'h-11',
    lg: 'h-16',
  };

  const imgHeights = {
    sm: 'h-7',
    md: 'h-10',
    lg: 'h-14',
  };

  const isDark = variant === 'dark';

  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`}>
      <div className={`relative flex items-center justify-center bg-white p-1 rounded-lg shadow-sm border border-slate-200/80 ${containerHeights[size]}`}>
        {/* Actual Arsh Enterprise Logo Image */}
        <img
          src="/arsh-logo.jpg"
          alt="Arsh Enterprise Logo"
          className={`${imgHeights[size]} w-auto object-contain rounded-md`}
        />
      </div>

      {variant !== 'icon' && (
        <div className="flex flex-col leading-none">
          <div className="flex items-center gap-1 font-display font-extrabold text-base sm:text-lg tracking-tight">
            <span className={isDark ? 'text-white' : 'text-darktext'}>
              ARSH
            </span>
            <span className={isDark ? 'text-[#3B82F6]' : 'text-brand-blue'}>
              ENTERPRISE
            </span>
          </div>
          <span className={`eyebrow text-[9px] tracking-widest mt-0.5 ${isDark ? 'text-[#42C95A]' : 'text-brand-greenDark'}`}>
            ELECTRIC MOBILITY
          </span>
        </div>
      )}
    </div>
  );
}
