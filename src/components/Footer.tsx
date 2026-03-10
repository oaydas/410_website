import Link from "next/link";
import { Clock, Shield, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">
                Shift<span className="text-primary-light">Local</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed">
              The local shift marketplace connecting Ann Arbor businesses with reliable workers.
            </p>
            <div className="flex items-center gap-1.5 mt-3 text-sm">
              <MapPin className="w-4 h-4 text-primary-light" />
              <span>Ann Arbor, Michigan</span>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              For Workers
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/shifts" className="hover:text-white transition-colors">
                  Browse Shifts
                </Link>
              </li>
              <li>
                <Link href="/worker/signup" className="hover:text-white transition-colors">
                  Sign Up
                </Link>
              </li>
              <li>
                <Link href="/worker/dashboard" className="hover:text-white transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/worker/profile" className="hover:text-white transition-colors">
                  My Profile
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              For Businesses
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/business/post-shift" className="hover:text-white transition-colors">
                  Post a Shift
                </Link>
              </li>
              <li>
                <Link href="/business/signup" className="hover:text-white transition-colors">
                  Sign Up
                </Link>
              </li>
              <li>
                <Link href="/business/dashboard" className="hover:text-white transition-colors">
                  Dashboard
                </Link>
              </li>
              <li>
                <Link href="/business/profile" className="hover:text-white transition-colors">
                  Business Profile
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Trust & Safety
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-secondary-light" />
                <span>Identity Verification</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-secondary-light" />
                <span>Payment Protection</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-secondary-light" />
                <span>Dispute Resolution</span>
              </li>
              <li className="flex items-center gap-1.5">
                <Shield className="w-3.5 h-3.5 text-secondary-light" />
                <span>Reliability Scoring</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <p>&copy; 2026 ShiftLocal. Built for ENTR 410 — University of Michigan.</p>
          <div className="flex gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Terms</span>
            <span className="hover:text-white cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Support</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
