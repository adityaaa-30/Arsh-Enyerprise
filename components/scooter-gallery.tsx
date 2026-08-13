'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

interface ScooterGalleryProps {
  mainImage: string;
  galleryImages?: string[];
  alt: string;
}

export function ScooterGallery({ mainImage, galleryImages = [], alt }: ScooterGalleryProps) {
  const images = Array.from(new Set([mainImage, ...galleryImages])).filter(Boolean);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const activeImage = images[selectedIndex] || mainImage;

  const nextImage = () => {
    setSelectedIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="space-y-4">
      {/* Main Image Container */}
      <div className="relative aspect-[4/3] w-full bg-white border border-slate-200 group shadow-sm flex items-center justify-center p-4">
        <Image
          src={activeImage}
          alt={alt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-contain transition-all duration-300 p-4"
        />

        {/* Lightbox Zoom Button */}
        <button
          onClick={() => setLightboxOpen(true)}
          className="absolute top-4 right-4 p-2.5 bg-navy text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-blue-brand"
          aria-label="Expand image fullscreen"
        >
          <Maximize2 className="w-4 h-4" />
        </button>

        {/* Quick switcher arrows */}
        {images.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 p-2 bg-navy/80 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-navy"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-navy/80 text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-navy"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails Row */}
      {images.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-2">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedIndex(idx)}
              className={`relative w-20 h-16 bg-white border transition-all shrink-0 p-1 ${
                selectedIndex === idx
                  ? 'border-blue-brand ring-1 ring-blue-brand opacity-100'
                  : 'border-slate-200 opacity-60 hover:opacity-100'
              }`}
            >
              <Image src={img} alt={`${alt} thumbnail ${idx + 1}`} fill className="object-contain" />
            </button>
          ))}
        </div>
      )}

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/95 backdrop-blur-md p-4 animate-in fade-in">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-6 right-6 p-3 bg-charcoal text-white hover:bg-black"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="relative w-full max-w-5xl aspect-[4/3]">
            <Image src={activeImage} alt={alt} fill className="object-contain" />
          </div>

          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-charcoal text-white hover:bg-black"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-charcoal text-white hover:bg-black"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
