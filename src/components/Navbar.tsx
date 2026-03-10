"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Briefcase, Clock } from "lucide-react";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900">
              Shift<span className="text-primary">Local</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <Link
              href="/shifts"
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-primary rounded-lg hover:bg-blue-50 transition-colors"
            >
              Browse Shifts
            </Link>
            <Link
              href="/worker/dashboard"
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-primary rounded-lg hover:bg-blue-50 transition-colors"
            >
              Worker Dashboard
            </Link>
            <Link
              href="/business/dashboard"
              className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-primary rounded-lg hover:bg-blue-50 transition-colors"
            >
              Business Dashboard
            </Link>
            <div className="w-px h-6 bg-slate-200 mx-2" />
            <Link
              href="/worker/signup"
              className="px-4 py-2 text-sm font-medium text-primary hover:bg-blue-50 rounded-lg transition-colors"
            >
              Find Work
            </Link>
            <Link
              href="/business/signup"
              className="px-4 py-2 text-sm font-semibold text-white bg-primary hover:bg-primary-dark rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Briefcase className="w-4 h-4" />
              Post a Shift
            </Link>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white">
          <div className="px-4 py-3 space-y-1">
            <Link
              href="/shifts"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-primary rounded-lg hover:bg-blue-50"
            >
              Browse Shifts
            </Link>
            <Link
              href="/worker/dashboard"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-primary rounded-lg hover:bg-blue-50"
            >
              Worker Dashboard
            </Link>
            <Link
              href="/business/dashboard"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 text-sm font-medium text-slate-600 hover:text-primary rounded-lg hover:bg-blue-50"
            >
              Business Dashboard
            </Link>
            <hr className="my-2 border-slate-200" />
            <Link
              href="/worker/signup"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 text-sm font-medium text-primary hover:bg-blue-50 rounded-lg"
            >
              Find Work
            </Link>
            <Link
              href="/business/signup"
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary-dark rounded-lg text-center"
            >
              Post a Shift
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
