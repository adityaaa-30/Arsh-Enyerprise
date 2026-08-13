'use client';

import React from 'react';
import { MessageSquare } from 'lucide-react';

interface WhatsAppButtonProps {
  phone?: string;
  scooterModel?: string;
  className?: string;
  variant?: 'primary' | 'outline' | 'floating';
}

export function WhatsAppButton({
  phone = '919876543210',
  scooterModel,
  className = '',
  variant = 'primary',
}: WhatsAppButtonProps) {
  const cleanPhone = phone.replace(/[^0-9]/g, '');
  const message = scooterModel
    ? `Hello Arsh Enterprise, I am interested in ${scooterModel}. I would like to know more about its price and availability.`
    : `Hello Arsh Enterprise, I am interested in buying an electric scooter. Please assist me with models and pricing.`;

  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;

  if (variant === 'floating') {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-[#25D366] text-white px-3.5 py-3 rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all duration-200 font-display ${className}`}
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-4 h-4 fill-current" />
        <span className="text-[11px] font-bold uppercase tracking-wider hidden sm:inline-block">
          WHATSAPP US
        </span>
      </a>
    );
  }

  if (variant === 'outline') {
    return (
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`btn-secondary !border-[#25D366] !text-[#1E7E34] hover:!bg-[#F0FBF0] ${className}`}
      >
        <MessageSquare className="w-4 h-4 fill-current" />
        <span>WHATSAPP</span>
      </a>
    );
  }

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-primary !bg-[#25D366] !text-white hover:!bg-[#20bd5a] ${className}`}
    >
      <MessageSquare className="w-4 h-4 fill-current" />
      <span>CHAT ON WHATSAPP</span>
    </a>
  );
}
