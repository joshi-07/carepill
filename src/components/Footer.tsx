import React from 'react';
import Link from 'next/link';
import { Pill, Heart, ShieldCheck, AlertCircle, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Col 1: Mission */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-500 text-slate-900 flex items-center justify-center font-bold">
                <Pill className="w-4 h-4 rotate-45 text-white" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Pharma<span className="text-emerald-400">Relief</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Pioneering the safe, pharmacist-audited redistribution of unexpired, near-expiry tablets
              from conscious donors and clinics to verified charities, free dispensaries, and underprivileged patients.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400 font-medium">
              <ShieldCheck className="w-4 h-4" />
              <span>WHO Medicine Redistribution Standards Compliant</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">
              Platform Links
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-emerald-400 transition-colors">
                  Home & Impact Dashboard
                </Link>
              </li>
              <li>
                <Link href="/receive" className="hover:text-emerald-400 transition-colors">
                  Available Tablets Catalog
                </Link>
              </li>
              <li>
                <Link href="/urgent" className="hover:text-emerald-400 text-red-400 transition-colors flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
                  Critical Rescue Radar (&lt;30 Days)
                </Link>
              </li>
              <li>
                <Link href="/donate" className="hover:text-emerald-400 transition-colors">
                  Donate Unused Strips
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-emerald-400 transition-colors">
                  Pharmacist Verification Portal
                </Link>
              </li>
              <li>
                <Link href="/safety" className="hover:text-emerald-400 transition-colors">
                  Safety & Disposal Guidelines
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Safety & Compliance */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">
              Donation Guidelines
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>Unopened blister and foil strips only</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>Minimum 15 days validity remaining</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-emerald-400 font-bold">✓</span>
                <span>Batch number & expiry clearly legible</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-red-400 font-bold">✕</span>
                <span>No opened bottles, syrups, or narcotics</span>
              </li>
              <li className="flex items-start gap-1.5">
                <span className="text-red-400 font-bold">✕</span>
                <span>No expired medications (use safe disposal)</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Urgent & Emergency */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-4">
              Emergency Healthcare Help
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Are you an NGO or hospital facing immediate tablet shortages? Contact our Priority Dispatch Coordinator.
            </p>
            <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700 space-y-1 text-xs">
              <span className="block text-slate-400 text-[10px] uppercase font-bold">Emergency Helpline</span>
              <span className="block text-emerald-400 font-mono font-bold">+91 1800-CARE-RELIEF</span>
              <span className="block text-slate-400 text-[11px]">dispatch@pharmarelief.org</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} PharmaRelief Network. Created with a mission to eliminate medicine waste.</p>
          <div className="flex items-center gap-6">
            <Link href="/safety" className="hover:text-slate-400 transition-colors">
              Medical Disclaimer
            </Link>
            <Link href="/safety" className="hover:text-slate-400 transition-colors">
              Privacy & Pharmacovigilance
            </Link>
            <span className="inline-flex items-center gap-1 text-slate-400">
              Built for Community Impact <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
