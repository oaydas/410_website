"use client";

import {
  businesses,
  shifts,
  reviews,
  getInitials,
  formatDate,
  getStarRating,
} from "@/lib/mockData";
import type { Business, Shift, Review } from "@/lib/types";
import Link from "next/link";
import {
  Star,
  Shield,
  Edit3,
  Mail,
  Phone,
  MapPin,
  Building2,
  Calendar,
  DollarSign,
  CheckCircle2,
  AlertTriangle,
  Info,
  ChevronRight,
} from "lucide-react";

export default function BusinessProfilePage() {
  const business = businesses.find((b) => b.id === "b1");
  const activeShifts = shifts.filter(
    (s) => s.businessId === "b1" && s.status === "open"
  );
  const businessReviews = reviews.filter((r) => r.toId === "b1");

  if (!business) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-slate-600">Business not found.</p>
      </div>
    );
  }

  const formatJoinDate = (dateStr: string) => {
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    });
  };

  const getReliabilityColor = (score: number) => {
    if (score >= 95) return "bg-emerald-500";
    if (score >= 85) return "bg-primary";
    if (score >= 75) return "bg-amber-500";
    return "bg-red-500";
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <span className="text-2xl font-bold text-primary">
                {getInitials(business.name)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-900">
                  {business.name}
                </h1>
                {business.verified && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    Verified
                  </span>
                )}
              </div>
              <p className="text-slate-600 mt-1">{business.type}</p>
              <p className="text-slate-500 text-sm mt-0.5">
                Member since {formatJoinDate(business.joinDate)}
              </p>
            </div>
            <button
              onClick={() => alert("Edit profile coming soon!")}
              className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 font-medium transition-colors"
            >
              <Edit3 className="w-4 h-4" />
              Edit Profile
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-slate-600 text-sm mb-1">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              Rating
            </div>
            <p className="text-xl font-bold text-slate-900">{business.rating}</p>
            <p className="text-xs text-slate-500">
              {getStarRating(business.rating)}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-slate-600 text-sm mb-1">
              <Shield className="w-4 h-4 text-emerald-600" />
              Reliability
            </div>
            <p className="text-xl font-bold text-slate-900">
              {business.reliabilityScore}%
            </p>
            <div className="mt-1.5 h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className={`h-full rounded-full ${getReliabilityColor(business.reliabilityScore)}`}
                style={{ width: `${business.reliabilityScore}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-slate-600 text-sm mb-1">
              <Building2 className="w-4 h-4 text-primary" />
              Shifts Posted
            </div>
            <p className="text-xl font-bold text-slate-900">
              {business.totalShiftsPosted}
            </p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-slate-600 text-sm mb-1">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              Non-Payments
            </div>
            <p
              className={`text-xl font-bold ${
                business.nonPayments > 0 ? "text-red-600" : "text-emerald-600"
              }`}
            >
              {business.nonPayments}
            </p>
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-3">About</h2>
          <p className="text-slate-600 leading-relaxed">
            {business.description}
          </p>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Contact
          </h2>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-slate-400 shrink-0" />
              <a
                href={`mailto:${business.email}`}
                className="text-primary hover:underline font-medium"
              >
                {business.email}
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-slate-400 shrink-0" />
              <a
                href={`tel:${business.phone.replace(/\D/g, "")}`}
                className="text-slate-700 hover:text-primary font-medium"
              >
                {business.phone}
              </a>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
              <p className="text-slate-700">{business.address}</p>
            </div>
          </div>
        </div>

        {/* Active Shifts */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Active Shifts
          </h2>
          {activeShifts.length === 0 ? (
            <p className="text-slate-500">No open shifts at the moment.</p>
          ) : (
            <div className="space-y-3">
              {activeShifts.map((shift) => (
                <Link
                  key={shift.id}
                  href={`/shifts/${shift.id}`}
                  className="flex items-center justify-between p-4 rounded-lg border border-slate-100 hover:border-primary/30 hover:bg-blue-50/50 transition-colors group"
                >
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-slate-900 group-hover:text-primary transition-colors">
                      {shift.title}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mt-1 text-sm text-slate-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {formatDate(shift.date)}
                      </span>
                      <span className="flex items-center gap-1 text-emerald-600 font-medium">
                        <DollarSign className="w-4 h-4" />
                        ${shift.hourlyPay}/hr
                      </span>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400 group-hover:text-primary shrink-0" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Reviews */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Reviews ({businessReviews.length})
          </h2>
          {businessReviews.length === 0 ? (
            <p className="text-slate-500">No reviews yet.</p>
          ) : (
            <div className="space-y-4">
              {businessReviews.map((review) => (
                <div
                  key={review.id}
                  className="pb-4 border-b border-slate-100 last:border-0 last:pb-0"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-slate-900">
                      {review.fromName}
                    </p>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="text-sm font-medium">{review.rating}</span>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm">{review.comment}</p>
                  <p className="text-xs text-slate-400 mt-1">
                    {formatDate(review.date)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Trust Section */}
        <div className="space-y-4">
          <div className="bg-amber-50 rounded-xl border border-amber-200 p-4">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div className="text-sm text-amber-800">
                <p className="font-medium">Non-payment penalty notice</p>
                <p className="mt-1 text-amber-700">
                  Businesses with more than 2 non-payments may be suspended.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl border border-blue-200 p-4">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <div className="text-sm text-slate-700">
                <p className="font-medium text-slate-900">
                  Payment held in escrow
                </p>
                <p className="mt-1 text-slate-600">
                  Shift payments are held in escrow and released to workers upon
                  shift completion confirmation. This protects both businesses
                  and workers.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
