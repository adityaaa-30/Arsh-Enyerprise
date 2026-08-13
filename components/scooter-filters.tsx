'use client';

import React from 'react';
import { Search, RotateCcw, Filter } from 'lucide-react';
import { Brand } from '@/lib/supabase/types';

interface ScooterFiltersProps {
  brands: Brand[];
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedBrand: string;
  onBrandChange: (value: string) => void;
  stockFilter: string;
  onStockChange: (value: string) => void;
  sortBy: string;
  onSortChange: (value: string) => void;
  maxPrice: number;
  onPriceChange: (value: number) => void;
  onReset: () => void;
}

export function ScooterFilters({
  brands,
  searchTerm,
  onSearchChange,
  selectedBrand,
  onBrandChange,
  stockFilter,
  onStockChange,
  sortBy,
  onSortChange,
  maxPrice,
  onPriceChange,
  onReset,
}: ScooterFiltersProps) {
  return (
    <div className="bg-white border border-slate-200 p-6 space-y-6 shadow-sm text-darktext">
      {/* Search Input Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          type="text"
          placeholder="SEARCH BY BRAND OR MODEL (E.G. OLA, ATHER, TVS)..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-softgrey/60 border border-slate-200 pl-11 pr-4 py-3 text-xs font-display font-medium tracking-wide text-darktext placeholder-slate-400 focus:outline-none focus:border-blue-brand transition-colors uppercase"
        />
        {searchTerm && (
          <button
            onClick={() => onSearchChange('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-display font-bold text-slate-400 hover:text-darktext uppercase"
          >
            CLEAR
          </button>
        )}
      </div>

      {/* Filters Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {/* Brand Dropdown */}
        <div>
          <label className="block eyebrow text-[10px] text-slate-500 mb-2">
            BRAND
          </label>
          <select
            value={selectedBrand}
            onChange={(e) => onBrandChange(e.target.value)}
            className="w-full bg-softgrey/60 border border-slate-200 px-3 py-2.5 text-xs font-display font-medium uppercase text-darktext focus:outline-none focus:border-blue-brand"
          >
            <option value="">ALL BRANDS</option>
            {brands.map((b) => (
              <option key={b.id} value={b.name}>
                {b.name.toUpperCase()}
              </option>
            ))}
          </select>
        </div>

        {/* Stock Status Filter */}
        <div>
          <label className="block eyebrow text-[10px] text-slate-500 mb-2">
            AVAILABILITY
          </label>
          <select
            value={stockFilter}
            onChange={(e) => onStockChange(e.target.value)}
            className="w-full bg-softgrey/60 border border-slate-200 px-3 py-2.5 text-xs font-display font-medium uppercase text-darktext focus:outline-none focus:border-blue-brand"
          >
            <option value="ALL">ALL VEHICLES</option>
            <option value="AVAILABLE">IN STOCK ONLY</option>
            <option value="OUT_OF_STOCK">OUT OF STOCK</option>
          </select>
        </div>

        {/* Sort By Dropdown */}
        <div>
          <label className="block eyebrow text-[10px] text-slate-500 mb-2">
            SORT ORDER
          </label>
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value)}
            className="w-full bg-softgrey/60 border border-slate-200 px-3 py-2.5 text-xs font-display font-medium uppercase text-darktext focus:outline-none focus:border-blue-brand"
          >
            <option value="newest">NEWEST ARRIVALS</option>
            <option value="price_low">PRICE: LOW TO HIGH</option>
            <option value="price_high">PRICE: HIGH TO LOW</option>
          </select>
        </div>

        {/* Price Slider */}
        <div>
          <div className="flex items-center justify-between eyebrow text-[10px] text-slate-500 mb-2">
            <span>MAX PRICE</span>
            <span className="text-blue-brand font-bold font-display">₹{maxPrice.toLocaleString('en-IN')}</span>
          </div>
          <input
            type="range"
            min={80000}
            max={250000}
            step={5000}
            value={maxPrice}
            onChange={(e) => onPriceChange(Number(e.target.value))}
            className="w-full accent-blue-brand cursor-pointer mt-2"
          />
        </div>
      </div>

      {/* Footer info bar */}
      <div className="flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-display">
        <span className="text-slate-400 flex items-center gap-1.5 text-[10px] uppercase tracking-wider">
          <Filter className="w-3.5 h-3.5 text-blue-brand" />
          FILTER INVENTORY DYNAMICALLY
        </span>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-1 text-slate-500 hover:text-darktext text-[10px] font-bold uppercase tracking-wider transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>RESET ALL</span>
        </button>
      </div>
    </div>
  );
}
