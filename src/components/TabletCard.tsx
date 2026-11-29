'use client';

import React from 'react';
import { TabletDonation } from '@/lib/types';
import { UrgencyBadge } from './UrgencyBadge';
import { 
  ShieldCheck, 
  MapPin, 
  Layers, 
  Calendar, 
  Factory, 
  CheckCircle, 
  Sparkles,
  ArrowRight 
} from 'lucide-react';

interface TabletCardProps {
  donation: TabletDonation;
  onRequest: (donation: TabletDonation) => void;
  showUrgentHighlight?: boolean;
}

export const TabletCard: React.FC<TabletCardProps> = ({
  donation,
  onRequest,
  showUrgentHighlight = false,
}) => {
  const isCritical = donation.urgencyLevel === 'CRITICAL';

  return (
    <div
      className={`relative bg-white rounded-2xl border transition-card shadow-sm hover:shadow-md flex flex-col justify-between overflow-hidden ${
        isCritical
          ? 'border-red-300 ring-1 ring-red-200'
          : 'border-slate-200/80 hover:border-emerald-300'
      }`}
    >
      {/* Top Banner for Critical Urgency */}
      {isCritical && (
        <div className="bg-gradient-to-r from-red-600 to-rose-600 px-4 py-1 text-white text-[11px] font-bold tracking-wide uppercase flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white animate-ping" />
            Urgent Fast-Rescue Needed
          </span>
          <span>{donation.daysUntilExpiry} days to expiry</span>
        </div>
      )}

      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Header with Urgency and Verified Badge */}
          <div className="flex items-center justify-between gap-2 mb-3">
            <UrgencyBadge
              urgency={donation.urgencyLevel}
              daysRemaining={donation.daysUntilExpiry}
              compact
            />
            {donation.verified ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                Verified Safe
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                Audit Pending
              </span>
            )}
          </div>

          {/* Medicine Names */}
          <div className="mb-3">
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1">
              {donation.tabletName}
            </h3>
            <p className="text-xs font-semibold text-emerald-600 mb-1">
              {donation.dosage}
            </p>
            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
              {donation.genericName}
            </p>
          </div>

          {/* Category tag */}
          <div className="mb-4">
            <span className="inline-block bg-slate-100 text-slate-700 text-[11px] font-medium px-2.5 py-1 rounded-md">
              {donation.category}
            </span>
          </div>

          {/* Key Specifications Grid */}
          <div className="grid grid-cols-2 gap-2.5 p-3 bg-slate-50 rounded-xl text-xs text-slate-600 mb-4 border border-slate-100">
            <div className="flex items-center gap-2">
              <Layers className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <div>
                <span className="block text-[10px] text-slate-400 uppercase font-medium">Quantity</span>
                <span className="font-semibold text-slate-800">
                  {donation.quantityStrips} Strips ({donation.totalTablets} Tabs)
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <div>
                <span className="block text-[10px] text-slate-400 uppercase font-medium">Expiry Date</span>
                <span className={`font-semibold ${isCritical ? 'text-red-600 font-bold' : 'text-slate-800'}`}>
                  {donation.expiryDate}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Factory className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <div className="truncate">
                <span className="block text-[10px] text-slate-400 uppercase font-medium">Batch / Maker</span>
                <span className="font-semibold text-slate-800 truncate block">
                  {donation.batchNumber} • {donation.manufacturer}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <div className="truncate">
                <span className="block text-[10px] text-slate-400 uppercase font-medium">Location</span>
                <span className="font-semibold text-slate-800 truncate block">
                  {donation.donorCity} ({donation.donorPincode})
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="text-[11px] text-slate-500">
            <span className="font-medium text-slate-700">{donation.packagingCondition}</span>
          </div>

          <button
            type="button"
            onClick={() => onRequest(donation)}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold shadow-sm transition-all ${
              isCritical
                ? 'bg-red-600 hover:bg-red-700 text-white shadow-red-200'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200'
            }`}
          >
            <span>Request Tablets</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
