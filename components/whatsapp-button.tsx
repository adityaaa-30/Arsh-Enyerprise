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
        className={`fixed bottom-6 left-6 z-40 flex items-center gap-2.5 bg-[#25D366] text-white px-4 py-3 shadow-2xl hover:scale-105 active:scale-95 transition-all duration-200 font-display ${className}`}
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-4 h-4 fill-current" />
        <span className="text-xs font-bold uppercase tracking-wider hidden sm:inline-block">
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
        className={`btn-ghost font-display text-xs tracking-wider !border-[#25D366] !text-[#25D366] hover:!bg-[#25D366] hover:!text-navy ${className}`}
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
      className={`btn-primary font-display text-xs tracking-wider !bg-[#25D366] hover:!bg-[#20ba5a] ${className}`}
    >
      <MessageSquare className="w-4 h-4 fill-current" />
      <span>WHATSAPP ENQUIRY</span>
    </a>
  );
}
