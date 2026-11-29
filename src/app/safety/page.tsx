import React from 'react';
import Link from 'next/link';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Leaf, 
  FileText, 
  ArrowRight,
  Flame,
  Pill
} from 'lucide-react';

export default function SafetyPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Pharmacovigilance & Safety Standards</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
          Medicine Safety & Redistribution Protocols
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          PharmaRelief operates under strict pharmaceutical ethics, modeled after WHO Guidelines for
          Medicine Donations and National Pharmacy Regulations.
        </p>
      </div>

      {/* Comparison Grid: What is Accepted vs What is Prohibited */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Accepted Card */}
        <div className="bg-emerald-50/50 border border-emerald-200 rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5 text-emerald-800">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
            <h2 className="text-lg font-bold">Accepted for Redistribution</h2>
          </div>
          <p className="text-xs text-slate-600">
            These items pass clinical quality benchmarks and can be safely reallocated:
          </p>

          <ul className="space-y-3 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <span className="font-bold text-emerald-600">✓</span>
              <span>
                <strong>Factory-Sealed Blister Strips & Foils:</strong> Tablets and capsules in intact, unbroken blister bubbles where individual pockets have never been pierced.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-emerald-600">✓</span>
              <span>
                <strong>Legible Expiry & Batch Information:</strong> The printed expiration date and batch number on the strip edge must be completely clear and readable.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-emerald-600">✓</span>
              <span>
                <strong>Minimum 15 Days Validity:</strong> Batches must have at least 15 calendar days of shelf life remaining to allow verification and urgent dispatch.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-emerald-600">✓</span>
              <span>
                <strong>Standard Ambient Storage:</strong> Solid oral dosage forms kept away from extreme humidity and direct sunlight.
              </span>
            </li>
          </ul>
        </div>

        {/* Barred Card */}
        <div className="bg-rose-50/50 border border-rose-200 rounded-3xl p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5 text-rose-800">
            <XCircle className="w-6 h-6 text-rose-600" />
            <h2 className="text-lg font-bold">Strictly Barred / Prohibited</h2>
          </div>
          <p className="text-xs text-slate-600">
            These items will be rejected and responsibly destroyed if received:
          </p>

          <ul className="space-y-3 text-xs text-slate-700">
            <li className="flex items-start gap-2">
              <span className="font-bold text-rose-600">✕</span>
              <span>
                <strong>Expired Medications:</strong> Any tablet where the printed calendar month has passed. Expired drugs lose potency and can break down into toxic byproducts.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-rose-600">✕</span>
              <span>
                <strong>Opened Bottles, Syrups & Suspensions:</strong> Liquid formulations and opened loose tablet bottles are prone to microbial contamination.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-rose-600">✕</span>
              <span>
                <strong>Controlled Substances & Schedule X:</strong> Narcotics, sedatives, psychiatric habit-forming drugs, and opioid pain relievers are prohibited by law.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold text-rose-600">✕</span>
              <span>
                <strong>Cold Chain Biologicals:</strong> Insulin, vaccines, and eye drops requiring unbroken refrigeration are excluded to eliminate thermal compromise risks.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Safe Disposal Guide for Already Expired Medicines */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xs">
        <div className="flex items-center gap-2 text-slate-900">
          <Leaf className="w-5 h-5 text-emerald-600" />
          <h2 className="text-xl font-bold">
            What If Your Tablets Have Already Expired? (Safe Disposal Guide)
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Never throw expired medicines into household sinks, toilets, or open water bodies. Flushing antibiotics and hormones leaches hazardous active chemicals into the water table, driving antimicrobial resistance (AMR) and poisoning local fauna.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
            <div className="font-bold text-slate-900 text-sm">Step 1: Drug Take-Back Kiosks</div>
            <p className="text-slate-600 leading-relaxed">
              Drop expired strips at licensed pharmacy take-back boxes or municipal biomedical hazardous waste collection centers.
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
            <div className="font-bold text-slate-900 text-sm">Step 2: Household Deterrent Mix</div>
            <p className="text-slate-600 leading-relaxed">
              If a take-back kiosk is unavailable: Remove tablets from packaging, crush and mix with coffee grounds or soil in a sealed bag before household disposal.
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
            <div className="font-bold text-slate-900 text-sm">Step 3: Deface Personal Labels</div>
            <p className="text-slate-600 leading-relaxed">
              Always scratch out or shred your name, prescription number, and doctor details to safeguard health privacy.
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 space-y-6 shadow-xs">
        <div className="flex items-center gap-2 text-slate-900 mb-2">
          <HelpCircle className="w-5 h-5 text-emerald-600" />
          <h2 className="text-xl font-bold">Frequently Asked Questions</h2>
        </div>

        <div className="space-y-4 divide-y divide-slate-100 text-xs">
          <div className="pt-3">
            <h3 className="font-bold text-slate-900 text-sm mb-1">
              Is near-expiry medicine safe and effective?
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Yes. Up to the last day of the printed expiration month, pharmaceutical manufacturers guarantee 100% active chemical potency and safety. PharmaRelief matches near-expiry items directly with charitable clinics where medicines are consumed within days of arrival.
            </p>
          </div>

          <div className="pt-3">
            <h3 className="font-bold text-slate-900 text-sm mb-1">
              Who verifies the authenticity of donated tablets?
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Every listing is reviewed on our Operations Dashboard by certified pharmacists who cross-reference manufacturer batch numbers against national regulatory databases and confirm strip seal integrity.
            </p>
          </div>

          <div className="pt-3">
            <h3 className="font-bold text-slate-900 text-sm mb-1">
              Can individuals receive tablets directly?
            </h3>
            <p className="text-slate-600 leading-relaxed">
              Individual patients from underprivileged backgrounds can claim tablets provided they upload or provide reference to a valid medical prescription from a registered medical practitioner (RMP).
            </p>
          </div>
        </div>
      </div>

      {/* CTA Box */}
      <div className="bg-emerald-600 text-white rounded-3xl p-8 text-center space-y-4 shadow-md shadow-emerald-200">
        <h2 className="text-2xl font-bold">Ready to Save Valid Medicines From Landfills?</h2>
        <p className="text-xs sm:text-sm text-emerald-100 max-w-xl mx-auto">
          Every strip you donate today gives a patient relief tomorrow. Takes less than 2 minutes to list.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link
            href="/donate"
            className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-900 font-bold rounded-xl text-xs shadow-md transition-colors inline-flex items-center gap-2"
          >
            <Pill className="w-4 h-4 text-emerald-600" />
            <span>Donate Your Near-Expiry Tablets</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
