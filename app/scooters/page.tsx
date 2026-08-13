'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { getScooters, getBrands } from '@/lib/supabase/client';
import { Scooter, Brand } from '@/lib/supabase/types';
import { ScooterCard } from '@/components/scooter-card';
import { ScooterFilters } from '@/components/scooter-filters';
import { WhatsAppButton } from '@/components/whatsapp-button';
import { Layers } from 'lucide-react';

export default function ScootersPage() {
  const [scooters, setScooters] = useState<Scooter[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [stockFilter, setStockFilter] = useState('ALL');
  const [sortBy, setSortBy] = useState('newest');
  const [maxPrice, setMaxPrice] = useState(250000);

  useEffect(() => {
    async function loadInventory() {
      try {
        const [scooterData, brandData] = await Promise.all([
          getScooters(),
          getBrands(),
        ]);
        setScooters(scooterData);
        setBrands(brandData);
      } catch (err) {
        console.error('Error fetching inventory:', err);
      } finally {
        setLoading(false);
      }
    }
    loadInventory();

    const handleDataChange = () => loadInventory();
    window.addEventListener('arsh_data_changed', handleDataChange);
    return () => window.removeEventListener('arsh_data_changed', handleDataChange);
  }, []);

  const resetFilters = () => {
    setSearchTerm('');
    setSelectedBrand('');
    setStockFilter('ALL');
    setSortBy('newest');
    setMaxPrice(250000);
  };

  const filteredScooters = useMemo(() => {
    return scooters
      .filter((s) => {
        const term = searchTerm.toLowerCase().trim();
        const modelStr = s.model || s.model_name || '';
        const brandStr = s.brand_name || '';

        const matchesSearch =
          !term ||
          modelStr.toLowerCase().includes(term) ||
          brandStr.toLowerCase().includes(term);

        const matchesBrand =
          !selectedBrand || brandStr.toLowerCase() === selectedBrand.toLowerCase();

        const matchesStock =
          stockFilter === 'ALL' || s.stock_status === stockFilter;

        const matchesPrice = s.price <= maxPrice;

        return matchesSearch && matchesBrand && matchesStock && matchesPrice;
      })
      .sort((a, b) => {
        if (sortBy === 'price_low') return a.price - b.price;
        if (sortBy === 'price_high') return b.price - a.price;
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      });
  }, [scooters, searchTerm, selectedBrand, stockFilter, maxPrice, sortBy]);

  return (
    <div className="min-h-screen bg-offwhite text-darktext">
      {/* 1. Header (Bright Light-Blue Gradient section) */}
      <section className="bg-gradient-to-b from-white via-slate-50 to-blue-50/40 text-darktext pt-32 pb-16 px-6 sm:px-8 lg:px-12 border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-[2px] bg-brand-green" />
            <span className="eyebrow text-slate-500">SCOOTER CATALOGUE</span>
          </div>
          <h1 className="font-display text-display-xl font-bold uppercase tracking-tight text-darktext">
            EXPLORE OUR SCOOTERS.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-2xl font-normal">
            Browse Kolkata&apos;s complete multi-brand electric scooter inventory. Compare certified range, top speed, battery specs, and check live showroom availability.
          </p>
        </div>
      </section>

      {/* 2. Main Catalogue & Filters */}
      <section className="py-16 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* Filter Bar */}
          <ScooterFilters
            brands={brands}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            selectedBrand={selectedBrand}
            onBrandChange={setSelectedBrand}
            stockFilter={stockFilter}
            onStockChange={setStockFilter}
            sortBy={sortBy}
            onSortChange={setSortBy}
            maxPrice={maxPrice}
            onPriceChange={setMaxPrice}
            onReset={resetFilters}
          />

          {/* Results Summary Bar */}
          <div className="flex items-center justify-between text-xs font-display text-slate-500 border-b border-slate-200 pb-4">
            <span>
              SHOWING <strong className="text-darktext">{filteredScooters.length}</strong> OF{' '}
              <strong className="text-darktext">{scooters.length}</strong> VEHICLES
            </span>
            {(searchTerm || selectedBrand || stockFilter !== 'ALL' || maxPrice < 250000) && (
              <button
                onClick={resetFilters}
                className="text-brand-blue hover:underline font-bold uppercase tracking-wider"
              >
                RESET FILTERS ×
              </button>
            )}
          </div>

          {/* Product Grid */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-96 bg-white animate-pulse border border-slate-200" />
              ))}
            </div>
          ) : filteredScooters.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredScooters.map((scooter) => (
                <ScooterCard key={scooter.id} scooter={scooter} />
              ))}
            </div>
          ) : (
            <div className="py-20 text-center bg-white border border-slate-200 space-y-4 max-w-md mx-auto p-8 shadow-card-light">
              <Layers className="w-8 h-8 text-slate-400 mx-auto" />
              <h3 className="font-display text-lg font-bold uppercase text-darktext">
                NO VEHICLES MATCH CRITERIA
              </h3>
              <p className="text-xs text-slate-500">
                Adjust search keywords, selected brand, or price slider to display available models.
              </p>
              <button
                onClick={resetFilters}
                className="btn-primary text-xs tracking-wider"
              >
                RESET FILTERS
              </button>
            </div>
          )}
        </div>
      </section>

      <WhatsAppButton variant="floating" />
    </div>
  );
}
