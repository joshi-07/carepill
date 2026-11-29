'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { MedicineCategory, PackagingCondition, UrgencyLevel } from '@/lib/types';
import { calculateDaysUntilExpiry, getUrgencyLevel, getUrgencyBadgeStyle } from '@/lib/utils';
import { 
  Pill, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  Flame, 
  ArrowRight,
  Info,
  Calendar,
  Layers,
  Heart
} from 'lucide-react';

const CATEGORIES: MedicineCategory[] = [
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

export default function DonatePage() {
  const [tabletName, setTabletName] = useState('');
  const [genericName, setGenericName] = useState('');
  const [dosage, setDosage] = useState('');
  const [category, setCategory] = useState<MedicineCategory>('Antibiotics');
  const [quantityStrips, setQuantityStrips] = useState(2);
  const [tabletsPerStrip, setTabletsPerStrip] = useState(10);
  const [expiryDate, setExpiryDate] = useState('');
  const [batchNumber, setBatchNumber] = useState('');
  const [manufacturer, setManufacturer] = useState('');
  const [packagingCondition, setPackagingCondition] = useState<PackagingCondition>('Intact Blister Strip');
  const [storageCondition, setStorageCondition] = useState<'Room Temperature (15-25°C)' | 'Cool & Dry Place' | 'Do Not Expose to Light'>('Cool & Dry Place');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [donorCity, setDonorCity] = useState('');
  const [donorPincode, setDonorPincode] = useState('');
  const [notes, setNotes] = useState('');

  // Checkboxes
  const [checkUnopened, setCheckUnopened] = useState(false);
  const [checkStorage, setCheckStorage] = useState(false);
  const [checkNotNarcotic, setCheckNotNarcotic] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [submittedDonation, setSubmittedDonation] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Dynamic calculations
  const totalTablets = (Number(quantityStrips) || 0) * (Number(tabletsPerStrip) || 0);
  const daysUntilExpiry = expiryDate ? calculateDaysUntilExpiry(expiryDate) : null;
  const urgencyLevel: UrgencyLevel | null = daysUntilExpiry !== null ? getUrgencyLevel(daysUntilExpiry) : null;
  const urgencyStyle = urgencyLevel ? getUrgencyBadgeStyle(urgencyLevel) : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!checkUnopened || !checkStorage || !checkNotNarcotic) {
      setError('Please check all three safety affirmations before proceeding.');
      return;
    }

    if (daysUntilExpiry !== null && daysUntilExpiry <= 0) {
      setError('Expired medicines cannot be donated. Please refer to our Safe Disposal Guide.');
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch('/api/donations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tabletName,
          genericName,
          dosage,
          category,
          quantityStrips,
          tabletsPerStrip,
          expiryDate,
          batchNumber,
          manufacturer,
          packagingCondition,
          storageCondition,
          donorName,
          donorEmail,
          donorPhone,
          donorCity,
          donorPincode,
          notes,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to list tablet donation');
      }

      setSubmittedDonation(data.data);
    } catch (err: any) {
      setError(err.message || 'Something went wrong while submitting.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
          <Pill className="w-3.5 h-3.5 text-emerald-600" />
          <span>Community Medicine Donation</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
          Donate Near-Expiry Tablets
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          List your sealed, unexpired medicines. Our volunteer pharmacists verify every batch
          and redirect them to charitable health centers before they expire.
        </p>
      </div>

      {submittedDonation ? (
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-emerald-200 shadow-md text-center max-w-xl mx-auto space-y-6">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-slate-900">
              Thank You for Donating!
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Your donation of <span className="font-semibold text-slate-900">{submittedDonation.tabletName}</span> (
              {submittedDonation.quantityStrips} strips, {submittedDonation.totalTablets} tablets) has been listed with reference ID{' '}
              <span className="font-mono text-emerald-700 font-bold">{submittedDonation.id}</span>.
            </p>
          </div>

          <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-left text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-500">Days to Expiry:</span>
              <span className="font-semibold text-slate-800">{submittedDonation.daysUntilExpiry} Days</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Urgency Tag:</span>
              <span className="font-semibold text-emerald-700">{submittedDonation.urgencyLevel}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Verification Status:</span>
              <span className="font-semibold text-amber-600">Queued for Pharmacist Check</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setSubmittedDonation(null);
                setTabletName('');
                setGenericName('');
                setExpiryDate('');
                setBatchNumber('');
                setNotes('');
                setCheckUnopened(false);
                setCheckStorage(false);
                setCheckNotNarcotic(false);
              }}
              className="flex-1 py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs transition-colors shadow-sm"
            >
              Donate Another Tablet Batch
            </button>
            <Link
              href="/receive"
              className="flex-1 py-3 px-4 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-bold rounded-xl text-xs transition-colors text-center"
            >
              View Medicine Catalog
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200 shadow-sm space-y-8">
          {error && (
            <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-2xl text-xs flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 flex-shrink-0 text-red-600" />
              <span className="font-medium">{error}</span>
            </div>
          )}

          {/* Section 1: Medicine Details */}
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Pill className="w-4 h-4 text-emerald-600" />
                1. Tablet & Formulation Information
              </h2>
              <span className="text-xs text-slate-400">* Required</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Brand / Commercial Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Augmentin 625 Duo, Dolo 650, Telma 40"
                  value={tabletName}
                  onChange={(e) => setTabletName(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Dosage / Strength *
                </label>
                <input
                  type="text"
                  placeholder="e.g. 500mg, 10mg/5mg, 625mg"
                  value={dosage}
                  onChange={(e) => setDosage(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Generic Active Chemical Composition *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Amoxicillin & Clavulanate Potassium, Metformin HCl"
                  value={genericName}
                  onChange={(e) => setGenericName(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Therapeutic Category *
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as MedicineCategory)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  required
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Manufacturer Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Cipla, Sun Pharma, GSK, Abbott"
                  value={manufacturer}
                  onChange={(e) => setManufacturer(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2: Expiry & Quantity Intelligence */}
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-600" />
                2. Expiry Timeline & Strip Count
              </h2>
              <span className="text-xs text-slate-400">Automated Urgency Tagging</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Printed Expiry Date *
                </label>
                <input
                  type="date"
                  value={expiryDate}
                  onChange={(e) => setExpiryDate(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Number of Full Strips *
                </label>
                <input
                  type="number"
                  min="1"
                  max="1000"
                  value={quantityStrips}
                  onChange={(e) => setQuantityStrips(Number(e.target.value))}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Tablets Per Strip *
                </label>
                <input
                  type="number"
                  min="1"
                  max="50"
                  value={tabletsPerStrip}
                  onChange={(e) => setTabletsPerStrip(Number(e.target.value))}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>

            {/* Live Expiry Feedback Card */}
            {expiryDate && daysUntilExpiry !== null && (
              <div
                className={`p-4 rounded-2xl border text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                  daysUntilExpiry <= 0
                    ? 'bg-red-50 border-red-200 text-red-800'
                    : urgencyStyle
                    ? `${urgencyStyle.bg} ${urgencyStyle.border}`
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  {daysUntilExpiry <= 30 ? (
                    <Flame className="w-5 h-5 text-red-600 animate-pulse flex-shrink-0" />
                  ) : (
                    <Clock className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  )}
                  <div>
                    <span className="font-bold block">
                      {daysUntilExpiry > 0
                        ? `${daysUntilExpiry} Days Remaining Until Expiry`
                        : 'Warning: This medicine has already expired!'}
                    </span>
                    <span className="text-[11px] opacity-80">
                      {daysUntilExpiry <= 0
                        ? 'Expired medicines are hazardous and will NOT be accepted.'
                        : daysUntilExpiry <= 30
                        ? 'Flagged for CRITICAL FAST-RESCUE: Matches directly with urgent care clinics.'
                        : daysUntilExpiry <= 60
                        ? 'High-priority redistribution: Will be dispatched within 48 hours of audit.'
                        : 'Standard verified catalog listing.'}
                    </span>
                  </div>
                </div>

                <div className="bg-white/80 px-3 py-1.5 rounded-xl border border-slate-200/60 font-semibold text-slate-900 whitespace-nowrap">
                  Total Tablets: {totalTablets}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Batch Number (from packaging) *
                </label>
                <input
                  type="text"
                  placeholder="e.g. B-49021 or 24X09"
                  value={batchNumber}
                  onChange={(e) => setBatchNumber(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Packaging Condition *
                </label>
                <select
                  value={packagingCondition}
                  onChange={(e) => setPackagingCondition(e.target.value as PackagingCondition)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  required
                >
                  <option value="Intact Blister Strip">Intact Blister Strip (Unopened)</option>
                  <option value="Full Unopened Box">Full Factory Box (Sealed)</option>
                  <option value="Sealed Foil Unit">Sealed Foil Unit</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Storage Condition Maintained *
                </label>
                <select
                  value={storageCondition}
                  onChange={(e) => setStorageCondition(e.target.value as any)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  required
                >
                  <option value="Cool & Dry Place">Cool & Dry Place</option>
                  <option value="Room Temperature (15-25°C)">Room Temperature (15-25°C)</option>
                  <option value="Do Not Expose to Light">Do Not Expose to Light</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3: Donor Details */}
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <Heart className="w-4 h-4 text-emerald-600" />
                3. Donor Contact & Pickup Location
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Your Full Name / Clinic Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dr. Rajesh Kumar or Ananya Rao"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  placeholder="donor@example.com"
                  value={donorEmail}
                  onChange={(e) => setDonorEmail(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number (for pickup coordination) *
                </label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={donorPhone}
                  onChange={(e) => setDonorPhone(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  City *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Bengaluru, Mumbai, Pune"
                  value={donorCity}
                  onChange={(e) => setDonorCity(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pincode *
                </label>
                <input
                  type="text"
                  placeholder="e.g. 560001"
                  value={donorPincode}
                  onChange={(e) => setDonorPincode(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Additional Notes (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. Purchased for course, unused remaining"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Mandatory Safety Affirmations */}
          <div className="p-5 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              Mandatory Donor Safety Affirmations
            </h3>

            <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={checkUnopened}
                onChange={(e) => setCheckUnopened(e.target.checked)}
                className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
              />
              <span>
                I certify that all strips are <strong>factory-sealed in intact blister/foil packaging</strong> and have not been cut, pierced, or exposed to moisture.
              </span>
            </label>

            <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={checkStorage}
                onChange={(e) => setCheckStorage(e.target.checked)}
                className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
              />
              <span>
                I confirm the medicine was kept in appropriate <strong>cool, dry storage</strong> away from direct sunlight and extreme temperatures.
              </span>
            </label>

            <label className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={checkNotNarcotic}
                onChange={(e) => setCheckNotNarcotic(e.target.checked)}
                className="mt-0.5 rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
              />
              <span>
                I confirm this medication is <strong>NOT a Schedule X, narcotic, psychotropic substance</strong> or habit-forming drug.
              </span>
            </label>
          </div>

          {/* Submit Action */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              Listing is free. Registered pharmacist audits all submissions before courier pickup.
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-8 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-200 transition-all text-xs disabled:opacity-50 flex items-center justify-center gap-2"
            >
              <Pill className="w-4 h-4" />
              <span>{submitting ? 'Verifying & Submitting...' : 'Submit Tablet Donation'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
