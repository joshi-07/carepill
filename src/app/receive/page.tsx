'use client';

import React, { useEffect, useState } from 'react';
import { TabletDonation, MedicineCategory, UrgencyLevel } from '@/lib/types';
import { TabletCard } from '@/components/TabletCard';
import { RequestModal } from '@/components/RequestModal';
import { 
  Search, 
  Filter, 
  Flame, 
  ShieldCheck, 
  SlidersHorizontal,
  PackageOpen,
  ArrowUpDown,
  RefreshCw
} from 'lucide-react';

const CATEGORIES: (MedicineCategory | 'All')[] = [
  'All',
  'Antibiotics',
  'Cardiac & Blood Pressure',
  'Diabetes Care',
  'Pain Relief & Anti-inflammatory',
  'Gastrointestinal',
  'Respiratory & Asthma',
  'Vitamins & Supplements',
  'Neurology',
  'Dermatology',
  'General Wellness',
];

const URGENCIES: { label: string; value: string; icon?: boolean }[] = [
  { label: 'All Urgencies', value: 'All' },
  { label: 'Critical (<30 Days)', value: 'CRITICAL', icon: true },
  { label: 'High (30-60 Days)', value: 'HIGH' },
  { label: 'Moderate (60-120 Days)', value: 'MODERATE' },
  { label: 'Normal (>120 Days)', value: 'NORMAL' },
];

export default function ReceivePage() {
  const [donations, setDonations] = useState<TabletDonation[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedUrgency, setSelectedUrgency] = useState<string>('All');
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'expiry-asc' | 'expiry-desc' | 'qty-desc'>('expiry-asc');

  const [selectedDonation, setSelectedDonation] = useState<TabletDonation | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchDonations = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (selectedCategory !== 'All') params.append('category', selectedCategory);
      if (selectedUrgency !== 'All') params.append('urgency', selectedUrgency);
      if (verifiedOnly) params.append('verifiedOnly', 'true');
      if (searchQuery.trim()) params.append('search', searchQuery.trim());

      const res = await fetch(`/api/donations?${params.toString()}`);
      const data = await res.json();
      if (data.success) {
        setDonations(data.data);
      }
    } catch (err) {
      console.error('Failed to load donations:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, [selectedCategory, selectedUrgency, verifiedOnly]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchDonations();
  };

  const handleOpenRequest = (donation: TabletDonation) => {
    setSelectedDonation(donation);
    setIsModalOpen(true);
  };

  // Sort client-side
  const sortedDonations = [...donations].sort((a, b) => {
    if (sortBy === 'expiry-asc') {
      return a.daysUntilExpiry - b.daysUntilExpiry;
    }
    if (sortBy === 'expiry-desc') {
      return b.daysUntilExpiry - a.daysUntilExpiry;
    }
    if (sortBy === 'qty-desc') {
      return b.totalTablets - a.totalTablets;
    }
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
            Available Medicine Network
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-1">
            Browse & Request Tablets
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
            Access verified, unexpired tablet strips donated for redistribution to charities,
            dispensaries, and needy patients. Filter by expiry proximity or therapeutic category.
          </p>
        </div>

        {/* Quick Refresh */}
        <button
          type="button"
          onClick={() => fetchDonations()}
          className="self-start md:self-auto inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-50 shadow-xs transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Batches</span>
        </button>
      </div>

      {/* Search and Filters Bar */}
      <div className="bg-white rounded-3xl p-5 border border-slate-200/90 shadow-sm space-y-4">
        {/* Search Input Row */}
        <form onSubmit={handleSearchSubmit} className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by tablet brand, generic active ingredient, city, or batch number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-slate-800 placeholder:text-slate-400"
            />
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-sm transition-colors flex items-center justify-center gap-1.5"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search</span>
          </button>
        </form>

        {/* Urgency Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">
            Urgency:
          </span>
          {URGENCIES.map((urg) => {
            const isSelected = selectedUrgency === urg.value;
            return (
              <button
                key={urg.value}
                type="button"
                onClick={() => setSelectedUrgency(urg.value)}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                  isSelected
                    ? urg.value === 'CRITICAL'
                      ? 'bg-red-600 text-white shadow-xs'
                      : 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {urg.icon && <Flame className="w-3 h-3 text-red-300 animate-pulse" />}
                <span>{urg.label}</span>
              </button>
            );
          })}
        </div>

        {/* Category Pills & Verified Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-3 border-t border-slate-100">
          {/* Categories */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1 flex-shrink-0">
              Category:
            </span>
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-600'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Sort & Verified toggle */}
          <div className="flex items-center gap-4 flex-shrink-0 text-xs">
            <label className="flex items-center gap-2 cursor-pointer font-medium text-slate-700">
              <input
                type="checkbox"
                checked={verifiedOnly}
                onChange={(e) => setVerifiedOnly(e.target.checked)}
                className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
              />
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Pharmacist Verified Only
              </span>
            </label>

            <div className="flex items-center gap-1.5">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-slate-100 text-slate-800 rounded-lg px-2 py-1 text-xs font-medium border-0 focus:ring-2 focus:ring-emerald-500"
              >
                <option value="expiry-asc">Expiry: Nearest First</option>
                <option value="expiry-desc">Expiry: Furthest First</option>
                <option value="qty-desc">Quantity: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count Banner */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <span>
          Showing <strong>{sortedDonations.length}</strong> available medicine batches
        </span>
        {selectedUrgency === 'CRITICAL' && (
          <span className="text-red-600 font-semibold flex items-center gap-1">
            <Flame className="w-3.5 h-3.5" />
            Viewing Critical Rescue Priority (Expiring &lt;30 Days)
          </span>
        )}
      </div>

      {/* Cards Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <div key={n} className="bg-white rounded-2xl h-72 animate-pulse border border-slate-200" />
          ))}
        </div>
      ) : sortedDonations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedDonations.map((donation) => (
            <TabletCard
              key={donation.id}
              donation={donation}
              onRequest={handleOpenRequest}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-lg mx-auto space-y-4">
          <div className="w-16 h-16 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <PackageOpen className="w-8 h-8" />
          </div>
          <h2 className="text-lg font-bold text-slate-800">No Matching Medicine Batches Found</h2>
          <p className="text-xs text-slate-500 leading-relaxed">
            We couldn't find any donated tablets matching your search filters. Try clearing your filters or check back shortly as new batches are verified daily.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedUrgency('All');
              setVerifiedOnly(false);
            }}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      )}

      {/* Request Modal */}
      <RequestModal
        donation={selectedDonation}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onRequestSubmitted={() => {
          fetchDonations();
        }}
      />
    </div>
  );
}
