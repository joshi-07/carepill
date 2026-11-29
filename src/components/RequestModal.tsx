'use client';

import React, { useEffect, useRef, useState } from 'react';
import { TabletDonation, RecipientType } from '@/lib/types';
import { UrgencyBadge } from './UrgencyBadge';
import { X, CheckCircle2, AlertCircle, Building2, UserCheck, Shield } from 'lucide-react';

interface RequestModalProps {
  donation: TabletDonation | null;
  isOpen: boolean;
  onClose: () => void;
  onRequestSubmitted: () => void;
}

export const RequestModal: React.FC<RequestModalProps> = ({
  donation,
  isOpen,
  onClose,
  onRequestSubmitted,
}) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [recipientType, setRecipientType] = useState<RecipientType>('Charitable Free Clinic');
  const [organizationOrName, setOrganizationOrName] = useState('');
  const [registrationOrAadhaar, setRegistrationOrAadhaar] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');
  const [quantityRequestedStrips, setQuantityRequestedStrips] = useState(1);
  const [purpose, setPurpose] = useState('');
  const [prescriptionDetails, setPrescriptionDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      setSubmitted(false);
      setError(null);
      if (donation) {
        setQuantityRequestedStrips(Math.min(2, donation.quantityStrips));
      }
    } else {
      if (dialog.open) {
        dialog.close();
      }
    }
  }, [isOpen, donation]);

  // Handle ESC or backdrop dismiss
  const handleCancel = (e: React.SyntheticEvent) => {
    e.preventDefault();
    onClose();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!donation) return;

    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          donationId: donation.id,
          quantityRequestedStrips,
          recipientType,
          organizationOrName,
          registrationOrAadhaar,
          contactPerson,
          email,
          phone,
          shippingAddress,
          city,
          pincode,
          purpose,
          prescriptionDetails,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to submit request');
      }

      setSubmitted(true);
      onRequestSubmitted();
    } catch (err: any) {
      setError(err.message || 'Error sending request');
    } finally {
      setSubmitting(false);
    }
  };

  if (!donation) return null;

  return (
    <dialog
      ref={dialogRef}
      onCancel={handleCancel}
      aria-labelledby="request-modal-title"
      className="p-0 rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl bg-white text-slate-800 backdrop:bg-slate-900/60"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50">
        <div>
          <h1 id="request-modal-title" className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-emerald-600" />
            Request Tablet Allocation
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Connecting valid near-expiry medicine to patients & charitable clinics in need
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-200/60 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="p-6 max-h-[80vh] overflow-y-auto">
        {submitted ? (
          <div className="text-center py-8 px-4">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Request Successfully Queued!</h2>
            <p className="text-slate-600 max-w-md mx-auto text-sm mb-6 leading-relaxed">
              Your request for <span className="font-semibold text-slate-800">{quantityRequestedStrips} strip(s)</span> of{' '}
              <span className="font-semibold text-slate-800">{donation.tabletName}</span> has been dispatched to the
              regional pharmacist verification hub. Tracking details have been sent to{' '}
              <span className="font-medium text-emerald-700">{email}</span>.
            </p>
            <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-xl max-w-md mx-auto text-left text-xs text-emerald-800 mb-6 flex items-start gap-2.5">
              <Shield className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <span>
                <strong>Quality Assurance Protocol:</strong> Tablets are verified for intact blister seal and valid
                expiry before cold-chain/express courier delivery.
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl shadow-md transition-colors text-sm"
            >
              Done & Return to Catalog
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Tablet Summary Box */}
            <div className="p-4 bg-emerald-50/60 border border-emerald-100 rounded-xl">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-800">
                  Target Medicine Batch
                </span>
                <UrgencyBadge urgency={donation.urgencyLevel} daysRemaining={donation.daysUntilExpiry} compact />
              </div>
              <h2 className="text-lg font-bold text-slate-900">{donation.tabletName} ({donation.dosage})</h2>
              <p className="text-xs text-slate-600 mb-2">{donation.genericName}</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-slate-600 pt-2 border-t border-emerald-100/60">
                <div>
                  <span className="block text-slate-400">Available:</span>
                  <span className="font-semibold text-slate-800">{donation.quantityStrips} Strips ({donation.totalTablets} Tabs)</span>
                </div>
                <div>
                  <span className="block text-slate-400">Batch No:</span>
                  <span className="font-semibold text-slate-800">{donation.batchNumber}</span>
                </div>
                <div>
                  <span className="block text-slate-400">Expiry Date:</span>
                  <span className="font-semibold text-red-600">{donation.expiryDate}</span>
                </div>
                <div>
                  <span className="block text-slate-400">Condition:</span>
                  <span className="font-semibold text-slate-800">{donation.packagingCondition}</span>
                </div>
              </div>
            </div>

            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Recipient Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Recipient Category *
                </label>
                <select
                  value={recipientType}
                  onChange={(e) => setRecipientType(e.target.value as RecipientType)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500 bg-white"
                  required
                >
                  <option value="Registered NGO">Registered NGO / Healthcare Non-profit</option>
                  <option value="Charitable Free Clinic">Charitable Free Clinic / Dispensary</option>
                  <option value="Old Age Care Home">Old Age Care Home / Senior Center</option>
                  <option value="Rural Health Worker">Rural Health Worker (ASHA / PHC)</option>
                  <option value="Individual Patient (with Rx)">Individual Patient (Valid Prescription)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Strips Requested * (Max: {donation.quantityStrips})
                </label>
                <input
                  type="number"
                  min="1"
                  max={donation.quantityStrips}
                  value={quantityRequestedStrips}
                  onChange={(e) => setQuantityRequestedStrips(Number(e.target.value))}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Organization or Patient Name *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Hope Community Health Trust"
                  value={organizationOrName}
                  onChange={(e) => setOrganizationOrName(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Registration ID / Aadhaar / Rx Ref *
                </label>
                <input
                  type="text"
                  placeholder="e.g. NGO Reg #19208 or Doctor Rx No"
                  value={registrationOrAadhaar}
                  onChange={(e) => setRegistrationOrAadhaar(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contact Person *
                </label>
                <input
                  type="text"
                  placeholder="Full name"
                  value={contactPerson}
                  onChange={(e) => setContactPerson(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Official Email Address *
                </label>
                <input
                  type="email"
                  placeholder="contact@organisation.org"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Delivery / Shipping Address *
                </label>
                <textarea
                  rows={2}
                  placeholder="Complete postal address for medicine dispatch"
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  City *
                </label>
                <input
                  type="text"
                  placeholder="e.g. Mumbai, Bengaluru"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Pincode *
                </label>
                <input
                  type="text"
                  placeholder="e.g. 400001"
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Medical Purpose / Clinical Justification *
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe patient diagnosis or community clinic requirement"
                  value={purpose}
                  onChange={(e) => setPurpose(e.target.value)}
                  className="w-full text-xs rounded-xl border border-slate-300 px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  required
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-semibold shadow-md transition-colors flex items-center gap-2 disabled:opacity-50"
              >
                {submitting ? 'Submitting...' : 'Confirm Medicine Request'}
              </button>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
};
