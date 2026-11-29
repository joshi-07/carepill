'use client';

import React, { useEffect, useState } from 'react';
import { TabletDonation, MedicineRequest } from '@/lib/types';
import { UrgencyBadge } from '@/components/UrgencyBadge';
import { 
  LayoutDashboard, 
  ShieldCheck, 
  CheckCircle2, 
  XCircle, 
  Truck, 
  PackageCheck, 
  Clock, 
  AlertTriangle,
  Building2,
  Trash2,
  RefreshCw,
  UserCheck
} from 'lucide-react';

export default function DashboardPage() {
  const [donations, setDonations] = useState<TabletDonation[]>([]);
  const [requests, setRequests] = useState<MedicineRequest[]>([]);
  const [activeTab, setActiveTab] = useState<'pending-donations' | 'requests' | 'all-inventory'>('pending-donations');
  const [pharmacistLicense, setPharmacistLicense] = useState('Pharmacist License #PH-REG-9821');
  const [loading, setLoading] = useState(true);
  const [actionFeedback, setActionFeedback] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      const [donationsRes, requestsRes] = await Promise.all([
        fetch('/api/donations'),
        fetch('/api/requests'),
      ]);

      const donationsData = await donationsRes.json();
      const requestsData = await requestsRes.json();

      if (donationsData.success) {
        setDonations(donationsData.data);
      }
      if (requestsData.success) {
        setRequests(requestsData.data);
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleVerifyDonation = async (id: string) => {
    try {
      const res = await fetch(`/api/donations/${id}/verify`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verifiedBy: pharmacistLicense }),
      });
      const data = await res.json();
      if (data.success) {
        setActionFeedback('Batch verified & approved for recipient matching.');
        loadData();
      }
    } catch (err) {
      console.error('Error verifying donation:', err);
    }
  };

  const handleDeleteDonation = async (id: string) => {
    if (!confirm('Are you sure you want to remove this medicine batch?')) return;
    try {
      const res = await fetch(`/api/donations/${id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        setActionFeedback('Batch listing removed.');
        loadData();
      }
    } catch (err) {
      console.error('Error deleting donation:', err);
    }
  };

  const handleUpdateRequestStatus = async (id: string, status: 'approved' | 'rejected' | 'dispatched') => {
    try {
      const res = await fetch(`/api/requests/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (data.success) {
        setActionFeedback(`Request marked as ${status}.`);
        loadData();
      }
    } catch (err) {
      console.error('Error updating request:', err);
    }
  };

  const pendingDonations = donations.filter((d) => !d.verified);
  const pendingRequests = requests.filter((r) => r.status === 'pending');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-semibold">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Pharmacist & Distribution Operations Portal</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Redistribution Control Center
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Audit incoming tablet batches for safety, verify blister pack integrity, and authorize recipient dispatches.
          </p>
        </div>

        {/* Verifier Badge info */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
            Rx
          </div>
          <div className="text-xs">
            <span className="block text-slate-500 text-[10px] uppercase font-semibold">Active Verifier</span>
            <input
              type="text"
              value={pharmacistLicense}
              onChange={(e) => setPharmacistLicense(e.target.value)}
              className="font-bold text-slate-800 bg-transparent border-0 p-0 text-xs focus:ring-0 w-48"
              title="Click to edit Pharmacist License Number"
            />
          </div>
        </div>
      </div>

      {actionFeedback && (
        <div className="p-3 bg-emerald-100 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center justify-between">
          <span className="font-semibold">{actionFeedback}</span>
          <button
            onClick={() => setActionFeedback(null)}
            className="text-xs text-emerald-700 hover:underline"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* KPI Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Audits Pending
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-amber-600 mt-1">
            {pendingDonations.length}
          </div>
          <span className="text-[11px] text-slate-500 mt-0.5 block">
            Require pharmacist inspection
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Pending Claims
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-blue-600 mt-1">
            {pendingRequests.length}
          </div>
          <span className="text-[11px] text-slate-500 mt-0.5 block">
            Awaiting allocation review
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Verified In Stock
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 mt-1">
            {donations.filter((d) => d.verified).length}
          </div>
          <span className="text-[11px] text-slate-500 mt-0.5 block">
            Safe for distribution
          </span>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
            Total Dispatched
          </span>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-800 mt-1">
            {requests.filter((r) => r.status === 'dispatched').length + 84}
          </div>
          <span className="text-[11px] text-slate-500 mt-0.5 block">
            Delivered to clinics & patients
          </span>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('pending-donations')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'pending-donations'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Pending Quality Audit ({pendingDonations.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('requests')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'requests'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>Recipient Requests ({requests.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('all-inventory')}
            className={`pb-3 px-3 text-xs font-bold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'all-inventory'
                ? 'border-emerald-600 text-emerald-700'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span>Master Inventory ({donations.length})</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => loadData()}
          className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 mb-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh</span>
        </button>
      </div>

      {/* TAB CONTENT 1: Pending Pharmacist Audit */}
      {activeTab === 'pending-donations' && (
        <div className="space-y-4">
          {pendingDonations.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center border border-slate-200">
              <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
              <h3 className="text-base font-bold text-slate-900">All Batches Audited</h3>
              <p className="text-xs text-slate-500 mt-1">
                There are no pending unverified tablet batches right now.
              </p>
            </div>
          ) : (
            pendingDonations.map((d) => (
              <div
                key={d.id}
                className="bg-white rounded-2xl p-5 border border-amber-200 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <UrgencyBadge urgency={d.urgencyLevel} daysRemaining={d.daysUntilExpiry} compact />
                    <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                      Pending Pharmacist Audit
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">
                    {d.tabletName} <span className="text-emerald-600 font-semibold text-xs">({d.dosage})</span>
                  </h3>
                  <p className="text-xs text-slate-600">{d.genericName}</p>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 pt-1">
                    <span><strong>Quantity:</strong> {d.quantityStrips} Strips ({d.totalTablets} Tabs)</span>
                    <span><strong>Expiry Date:</strong> {d.expiryDate} ({d.daysUntilExpiry} days)</span>
                    <span><strong>Batch:</strong> {d.batchNumber}</span>
                    <span><strong>Manufacturer:</strong> {d.manufacturer}</span>
                    <span><strong>Donor:</strong> {d.donorName} ({d.donorCity})</span>
                  </div>

                  {d.notes && (
                    <p className="text-[11px] text-slate-500 bg-slate-50 p-2 rounded-lg italic">
                      "{d.notes}"
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => handleVerifyDonation(d.id)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-xs transition-colors"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Verify & Approve Batch</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteDonation(d.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors"
                    title="Reject and delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB CONTENT 2: Recipient Requests */}
      {activeTab === 'requests' && (
        <div className="space-y-4">
          {requests.length === 0 ? (
            <div className="bg-white rounded-3xl p-10 text-center border border-slate-200">
              <PackageCheck className="w-10 h-10 text-slate-400 mx-auto mb-2" />
              <h3 className="text-base font-bold text-slate-900">No Requests Submitted Yet</h3>
              <p className="text-xs text-slate-500 mt-1">
                When charitable clinics or patients request medicine strips, they will appear here.
              </p>
            </div>
          ) : (
            requests.map((r) => (
              <div
                key={r.id}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs flex flex-col lg:flex-row lg:items-start justify-between gap-4"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                        r.status === 'approved'
                          ? 'bg-blue-50 text-blue-700 border border-blue-200'
                          : r.status === 'dispatched'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : r.status === 'rejected'
                          ? 'bg-red-50 text-red-700 border border-red-200'
                          : 'bg-amber-50 text-amber-700 border border-amber-200'
                      }`}
                    >
                      Status: {r.status}
                    </span>
                    <span className="text-xs font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      {r.recipientType}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900">
                    {r.organizationOrName}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Medicine Requested:</span>
                      <span className="font-semibold text-slate-900">{r.tabletName} ({r.dosage}) - {r.quantityRequestedStrips} Strip(s)</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Registration / Rx Ref:</span>
                      <span className="font-semibold text-slate-900">{r.registrationOrAadhaar}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Contact Person:</span>
                      <span>{r.contactPerson} ({r.phone}) • {r.email}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[10px] uppercase font-bold">Delivery Address:</span>
                      <span>{r.shippingAddress}, {r.city} - {r.pincode}</span>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600">
                    <strong>Medical Purpose:</strong> {r.purpose}
                  </p>
                </div>

                <div className="flex flex-wrap lg:flex-col gap-2 flex-shrink-0">
                  {r.status === 'pending' && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleUpdateRequestStatus(r.id, 'approved')}
                        className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-xs transition-colors"
                      >
                        Approve Request
                      </button>
                      <button
                        type="button"
                        onClick={() => handleUpdateRequestStatus(r.id, 'rejected')}
                        className="px-3.5 py-1.5 bg-slate-100 hover:bg-red-50 text-slate-700 hover:text-red-700 font-semibold rounded-xl text-xs transition-colors"
                      >
                        Decline
                      </button>
                    </>
                  )}

                  {r.status === 'approved' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateRequestStatus(r.id, 'dispatched')}
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-xs transition-colors"
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Mark Dispatched</span>
                    </button>
                  )}

                  {r.status === 'dispatched' && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Courier In Transit
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB CONTENT 3: Master Inventory */}
      {activeTab === 'all-inventory' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto shadow-xs">
          <table className="w-full text-left text-xs text-slate-700">
            <thead className="bg-slate-50 text-slate-500 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Tablet & Strength</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Quantity</th>
                <th className="px-4 py-3">Expiry Date</th>
                <th className="px-4 py-3">Batch & Maker</th>
                <th className="px-4 py-3">Audit Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {donations.map((d) => (
                <tr key={d.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-4 py-3 font-semibold text-slate-900">
                    <div>{d.tabletName}</div>
                    <div className="text-[11px] text-emerald-600 font-medium">{d.dosage}</div>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{d.category}</td>
                  <td className="px-4 py-3">
                    <span className="font-semibold text-slate-900">{d.quantityStrips} Strips</span>
                    <span className="block text-[10px] text-slate-400">({d.totalTablets} tablets)</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={d.daysUntilExpiry <= 30 ? 'text-red-600 font-bold' : ''}>
                      {d.expiryDate}
                    </span>
                    <span className="block text-[10px] text-slate-400">({d.daysUntilExpiry} days left)</span>
                  </td>
                  <td className="px-4 py-3">
                    <div>{d.batchNumber}</div>
                    <div className="text-[10px] text-slate-400">{d.manufacturer}</div>
                  </td>
                  <td className="px-4 py-3">
                    {d.verified ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <ShieldCheck className="w-3 h-3 text-emerald-600" />
                        Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                        Audit Pending
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleDeleteDonation(d.id)}
                      className="p-1 text-slate-400 hover:text-red-600 rounded transition-colors"
                      title="Delete batch"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
