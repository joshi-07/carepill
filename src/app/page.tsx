'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { TabletDonation, ImpactStats } from '@/lib/types';
import { TabletCard } from '@/components/TabletCard';
import { RequestModal } from '@/components/RequestModal';
import { formatINR } from '@/lib/utils';
import { 
  Pill, 
  HeartHandshake, 
  Flame, 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle,
  Building2,
  Users,
  Activity,
  Layers,
  Leaf
} from 'lucide-react';

export default function HomePage() {
  const [donations, setDonations] = useState<TabletDonation[]>([]);
  const [stats, setStats] = useState<ImpactStats | null>(null);
  const [selectedDonation, setSelectedDonation] = useState<TabletDonation | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [donationsRes, statsRes] = await Promise.all([
        fetch('/api/donations'),
        fetch('/api/stats'),
      ]);

      const donationsData = await donationsRes.json();
      const statsData = await statsRes.json();

      if (donationsData.success) {
        setDonations(donationsData.data);
      }
      if (statsData.success) {
        setStats(statsData.data);
      }
    } catch (err) {
      console.error('Error loading home data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleOpenRequest = (donation: TabletDonation) => {
    setSelectedDonation(donation);
    setIsModalOpen(true);
  };

  const criticalBatches = donations.filter((d) => d.urgencyLevel === 'CRITICAL');
  const featuredBatches = donations.slice(0, 6);

  return (
    <div className="space-y-16 pb-20">
      {/* Critical Radar Notification Bar (if urgent batches exist) */}
      {criticalBatches.length > 0 && (
        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white px-4 py-2.5 shadow-md">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 font-semibold">
              <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping" />
              <Flame className="w-4 h-4" />
              <span>
                CRITICAL RESCUE ALERT: {criticalBatches.length} tablet batches expiring within 30 days need immediate distribution!
              </span>
            </div>
            <Link
              href="/urgent"
              className="inline-flex items-center gap-1 bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full font-bold transition-colors whitespace-nowrap"
            >
              <span>View Urgent Radar</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative pt-12 sm:pt-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold shadow-xs">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Zero Medicine Waste • 100% Verified Redistribution</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
            Don't Let Life-Saving Tablets{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">
              Expire in Silence.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            Every year, millions of unexpired tablet strips are discarded while charitable clinics and
            underprivileged families face critical shortages. <strong>PharmaRelief</strong> safely bridges
            the gap through registered pharmacist audits and priority redistribution.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              href="/donate"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-200 transition-all text-sm group"
            >
              <Pill className="w-4 h-4 group-hover:rotate-45 transition-transform" />
              <span>Donate Expiring Tablets</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/receive"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold rounded-2xl shadow-xs transition-colors text-sm"
            >
              <HeartHandshake className="w-4 h-4 text-emerald-600" />
              <span>Browse & Request Medicine</span>
            </Link>
          </div>

          {/* Quick trust metrics */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Registered Pharmacist Audited
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Sealed Blister Strips Only
            </span>
            <span className="flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-emerald-600" />
              Prevents Toxic Landfill Waste
            </span>
          </div>
        </div>
      </section>

      {/* Impact Stats Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
            <div className="pt-4 lg:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600 mb-1">
                {stats?.totalTabletsDonated ? stats.totalTabletsDonated.toLocaleString() : '1,200+'}
              </div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Tablets Donated & Cataloged
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Across 10 therapeutic categories</p>
            </div>

            <div className="pt-4 lg:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-blue-600 mb-1">
                {stats?.estimatedHealthcareSavingsINR
                  ? formatINR(stats.estimatedHealthcareSavingsINR)
                  : '₹35,000+'}
              </div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Medical Costs Saved
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Direct economic relief to patients</p>
            </div>

            <div className="pt-4 lg:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-600 mb-1">
                {stats?.activeNearExpiryBatches || '8'}
              </div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Active Near-Expiry Batches
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Available for immediate match</p>
            </div>

            <div className="pt-4 lg:pt-0">
              <div className="text-3xl sm:text-4xl font-extrabold text-teal-600 mb-1">
                {stats?.participatingNGOs || '38'}
              </div>
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Partner Charities & Free Clinics
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Verified redistributors</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Lifecycle: How PharmaRelief Operates */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">
            Safe Redistribution Workflow
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            How The Near-Expiry Rescue Cycle Works
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-2">
            A safe, transparent, and regulated 3-step loop protecting both donors and recipients.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs relative">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-extrabold text-lg mb-4">
              01
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Donor Lists Unused Strips
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Individuals, clinics, or pharmacies list tablets nearing expiration (15 to 180 days remaining).
              Only intact blister packs and sealed foils are permitted.
            </p>
            <div className="text-[11px] text-emerald-700 font-medium bg-emerald-50 px-3 py-1.5 rounded-lg">
              ✓ Automated expiry countdown & category classification
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs relative">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-extrabold text-lg mb-4">
              02
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Pharmacist Quality Audit
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Our registered pharmacist portal reviews batch numbers, manufacturer credibility, physical
              integrity, and storage history before approving the donation.
            </p>
            <div className="text-[11px] text-blue-700 font-medium bg-blue-50 px-3 py-1.5 rounded-lg">
              ✓ Pharmacist ID verification & quality seal
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs relative">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-extrabold text-lg mb-4">
              03
            </div>
            <h3 className="text-base font-bold text-slate-900 mb-2">
              Fast-Track Recipient Dispatch
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              Charitable dispensaries, old age homes, and patients with valid prescriptions request needed
              strips. Urgent batches (&lt;30 days) receive priority courier routing.
            </p>
            <div className="text-[11px] text-amber-700 font-medium bg-amber-50 px-3 py-1.5 rounded-lg">
              ✓ Fast-Track dispatch preventing any medicine expiry
            </div>
          </div>
        </div>
      </section>

      {/* Featured Available Batches */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1 text-xs font-bold text-emerald-600 uppercase tracking-wider mb-1">
              <Activity className="w-3.5 h-3.5" />
              <span>Real-Time Inventory</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Active Near-Expiry Batches Ready For Match
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Browse authentic verified tablets donated by conscious citizens and medical professionals.
            </p>
          </div>

          <Link
            href="/receive"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-4 py-2 rounded-xl hover:bg-emerald-100 transition-colors"
          >
            <span>View All Batches</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-white rounded-2xl h-64 animate-pulse border border-slate-200" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredBatches.map((donation) => (
              <TabletCard
                key={donation.id}
                donation={donation}
                onRequest={handleOpenRequest}
              />
            ))}
          </div>
        )}
      </section>

      {/* Safety & Compliance Pledge Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden">
          <div className="max-w-2xl space-y-4 relative z-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold border border-emerald-500/30">
              <ShieldCheck className="w-4 h-4" />
              Strict Safety Guarantee
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              Safety is Our First Prescription.
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We strictly enforce international medical redistribution protocols. Only factory-sealed
              blister strips with legible expiry and batch prints are accepted. Opened bottles, liquid
              syrups, injectables, and Schedule X / narcotic drugs are strictly barred.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/safety"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold rounded-xl text-xs transition-colors"
              >
                <span>Read Verification Protocols</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-800/80 hover:bg-slate-700 text-white font-bold rounded-xl text-xs border border-slate-700 transition-colors"
              >
                <span>Pharmacist Audit Portal</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Request Modal */}
      <RequestModal
        donation={selectedDonation}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onRequestSubmitted={() => {
          fetchData();
        }}
      />
    </div>
  );
}
