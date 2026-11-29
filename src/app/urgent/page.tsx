'use client';

import React, { useEffect, useState } from 'react';
import { TabletDonation } from '@/lib/types';
import { TabletCard } from '@/components/TabletCard';
import { RequestModal } from '@/components/RequestModal';
import { 
  Flame, 
  Clock, 
  AlertTriangle, 
  ShieldAlert, 
  Building2, 
  ArrowRight,
  PhoneCall,
  CheckCircle2
} from 'lucide-react';

export default function UrgentRadarPage() {
  const [urgentDonations, setUrgentDonations] = useState<TabletDonation[]>([]);
  const [selectedDonation, setSelectedDonation] = useState<TabletDonation | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchUrgent = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/donations');
      const data = await res.json();
      if (data.success) {
        // Filter for tablets with <= 45 days remaining
        const urgent = data.data.filter((d: TabletDonation) => d.daysUntilExpiry <= 45);
        setUrgentDonations(urgent);
      }
    } catch (err) {
      console.error('Error fetching urgent batches:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUrgent();
  }, []);

  const handleOpenRequest = (donation: TabletDonation) => {
    setSelectedDonation(donation);
    setIsModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-700 text-white rounded-3xl p-8 sm:p-12 shadow-lg relative overflow-hidden">
        <div className="max-w-3xl space-y-4 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-bold tracking-wide uppercase backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            <Flame className="w-4 h-4 text-amber-200" />
            <span>Priority Fast-Rescue Radar</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Near-Expiry Emergency Redistribution
          </h1>

          <p className="text-xs sm:text-sm text-red-100 leading-relaxed max-w-2xl">
            These authentic, sealed tablet batches are expiring within <strong>15 to 45 days</strong>.
            They are fully viable and effective right now, but will become unusable if not consumed promptly.
            We prioritize expedited same-day courier dispatch to charitable clinics and senior care centers.
          </p>

          <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold text-white">
            <div className="flex items-center gap-2 bg-black/20 px-4 py-2 rounded-xl backdrop-blur-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-300" />
              <span>Free Express Logistics for NGOs</span>
            </div>
            <div className="flex items-center gap-2 bg-black/20 px-4 py-2 rounded-xl backdrop-blur-xs">
              <PhoneCall className="w-4 h-4 text-amber-300" />
              <span>Priority Hotline: +91 1800-CARE-RELIEF</span>
            </div>
          </div>
        </div>
      </div>

      {/* Critical Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 bg-white border border-red-200 rounded-2xl shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">
            <Flame className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <span className="text-2xl font-extrabold text-slate-900 block">
              {urgentDonations.length}
            </span>
            <span className="text-xs font-medium text-slate-500">
              Batches on Critical Countdown
            </span>
          </div>
        </div>

        <div className="p-5 bg-white border border-amber-200 rounded-2xl shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center flex-shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-extrabold text-slate-900 block">
              &lt; 45 Days
            </span>
            <span className="text-xs font-medium text-slate-500">
              Immediate Consumption Window
            </span>
          </div>
        </div>

        <div className="p-5 bg-white border border-emerald-200 rounded-2xl shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center flex-shrink-0">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-2xl font-extrabold text-slate-900 block">
              100% Free
            </span>
            <span className="text-xs font-medium text-slate-500">
              Zero Cost to Verified Charities
            </span>
          </div>
        </div>
      </div>

      {/* Urgent Batches List */}
      <div>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span>Batches Requiring Urgent Claim</span>
          </h2>
          <span className="text-xs text-slate-500 font-medium">
            Sorted by nearest expiry date
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl h-72 animate-pulse border border-slate-200" />
            ))}
          </div>
        ) : urgentDonations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {urgentDonations.map((donation) => (
              <TabletCard
                key={donation.id}
                donation={donation}
                onRequest={handleOpenRequest}
                showUrgentHighlight
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 max-w-md mx-auto space-y-3">
            <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
            <h3 className="text-base font-bold text-slate-900">No Critical Batches Pending</h3>
            <p className="text-xs text-slate-500">
              All near-expiry medicines are currently matched or distributed. Check the general catalog for other available tablets.
            </p>
          </div>
        )}
      </div>

      {/* Request Modal */}
      <RequestModal
        donation={selectedDonation}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onRequestSubmitted={() => fetchUrgent()}
      />
    </div>
  );
}
