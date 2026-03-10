"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  DollarSign,
  Building2,
  Banknote,
  Star,
  BadgeCheck,
  Info,
} from "lucide-react";
import {
  shifts,
  businesses,
  reviews,
  formatDate,
} from "@/lib/mockData";
import type { Shift, Business, Review } from "@/lib/types";

function parseTimeToHours(timeStr: string): number {
  const match = timeStr.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = match[3].toUpperCase();
  if (period === "PM" && hours !== 12) hours += 12;
  if (period === "AM" && hours === 12) hours = 0;
  return hours + minutes / 60;
}

function calculateEscrowAmount(shift: Shift): number {
  const start = parseTimeToHours(shift.startTime);
  const end = parseTimeToHours(shift.endTime);
  const hours = Math.max(0, end - start);
  return Math.round(hours * shift.hourlyPay);
}

function getStatusStyles(status: Shift["status"]) {
  switch (status) {
    case "open":
      return "bg-green-100 text-green-800";
    case "claimed":
    case "in-progress":
      return "bg-amber-100 text-amber-800";
    case "completed":
      return "bg-blue-100 text-blue-800";
    case "disputed":
      return "bg-slate-100 text-slate-600";
    default:
      return "bg-slate-100 text-slate-600";
  }
}

function StarRating({ rating }: { rating: number }) {
  const full = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <span className="flex items-center gap-0.5 text-amber-500">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < full
              ? "fill-amber-500"
              : i === full && hasHalf
                ? "fill-amber-500 opacity-70"
                : "fill-slate-200"
          }`}
        />
      ))}
    </span>
  );
}

export default function ShiftDetailPage() {
  const params = useParams();
  const id = params.id as string;

  const shift = shifts.find((s) => s.id === id);
  const business = shift
    ? businesses.find((b) => b.id === shift.businessId)
    : undefined;
  const businessReviews = shift
    ? reviews.filter((r) => r.toId === shift.businessId)
    : [];

  if (!shift) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-slate-900">
            Shift not found
          </h1>
          <p className="mt-2 text-slate-600">
            The shift you&apos;re looking for doesn&apos;t exist or has been
            removed.
          </p>
          <Link
            href="/shifts"
            className="mt-6 inline-flex items-center gap-2 text-primary hover:text-primary-dark font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to shifts
          </Link>
        </div>
      </div>
    );
  }

  const escrowAmount = calculateEscrowAmount(shift);
  const canClaim = shift.status === "open";

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/shifts"
          className="mb-6 inline-flex items-center gap-2 text-slate-600 hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to shifts
        </Link>

        <div className="flex flex-col gap-8 lg:flex-row lg:gap-12">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-medium capitalize ${getStatusStyles(shift.status)}`}
                >
                  {shift.status.replace("-", " ")}
                </span>
              </div>

              <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
                {shift.title}
              </h1>

              <div className="mt-3 flex items-center gap-2">
                <span className="font-medium text-slate-700">
                  {shift.businessName}
                </span>
                {business?.verified && (
                  <BadgeCheck className="h-5 w-5 text-primary" />
                )}
              </div>

              {/* Key details grid */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/50 p-4">
                  <Calendar className="h-5 w-5 text-slate-500" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Date</p>
                    <p className="font-medium text-slate-900">
                      {formatDate(shift.date)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/50 p-4">
                  <Clock className="h-5 w-5 text-slate-500" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Time</p>
                    <p className="font-medium text-slate-900">
                      {shift.startTime} – {shift.endTime}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-green-100 bg-green-50/50 p-4">
                  <DollarSign className="h-5 w-5 text-green-600" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Pay/hr</p>
                    <p className="text-lg font-bold text-green-600">
                      ${shift.hourlyPay}/hr
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/50 p-4">
                  <MapPin className="h-5 w-5 text-slate-500" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">Location</p>
                    <p className="font-medium text-slate-900">{shift.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/50 p-4">
                  <Building2 className="h-5 w-5 text-slate-500" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Business Type
                    </p>
                    <p className="font-medium text-slate-900">
                      {shift.businessType}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 rounded-lg border border-slate-100 bg-slate-50/50 p-4">
                  <Banknote className="h-5 w-5 text-slate-500" />
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      Cash Handling
                    </p>
                    <p className="font-medium text-slate-900">
                      {shift.cashHandling ? "Yes" : "No"}
                    </p>
                  </div>
                </div>
              </div>

              {/* Description */}
              <section className="mt-8">
                <h2 className="text-lg font-semibold text-slate-900">
                  Description
                </h2>
                <p className="mt-2 text-slate-600 leading-relaxed">
                  {shift.description}
                </p>
              </section>

              {/* Required Experience */}
              {shift.requiredExperience.length > 0 && (
                <section className="mt-8">
                  <h2 className="text-lg font-semibold text-slate-900">
                    Required Experience
                  </h2>
                  <ul className="mt-2 list-inside list-disc space-y-1 text-slate-600">
                    {shift.requiredExperience.map((exp) => (
                      <li key={exp}>{exp}</li>
                    ))}
                  </ul>
                </section>
              )}

              {/* Required Skills */}
              {shift.requiredSkills.length > 0 && (
                <section className="mt-8">
                  <h2 className="text-lg font-semibold text-slate-900">
                    Required Skills
                  </h2>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {shift.requiredSkills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </section>
              )}

              {/* Escrow Notice */}
              <div className="mt-8 flex gap-3 rounded-lg border border-blue-100 bg-blue-50/50 p-4">
                <Info className="h-5 w-5 shrink-0 text-primary" />
                <p className="text-sm text-slate-700">
                  Payment of ${escrowAmount} will be held in escrow and released
                  upon shift completion confirmation.
                </p>
              </div>

              {/* Claim button */}
              <div className="mt-8">
                {canClaim ? (
                  <button
                    onClick={() => {
                      window.alert("Shift claimed successfully!");
                    }}
                    className="w-full rounded-lg bg-primary px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-primary-dark sm:w-auto"
                  >
                    Claim This Shift
                  </button>
                ) : (
                  <button
                    disabled
                    className="w-full cursor-not-allowed rounded-lg bg-slate-200 px-6 py-3.5 text-base font-semibold text-slate-500 sm:w-auto"
                  >
                    Already Claimed
                  </button>
                )}
              </div>
            </div>

            {/* Reviews - below main card on mobile, could stay in main flow */}
            {businessReviews.length > 0 && (
              <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:hidden">
                <h2 className="text-lg font-semibold text-slate-900">
                  Reviews for {shift.businessName}
                </h2>
                <div className="mt-4 space-y-4">
                  {businessReviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar - Business info + Reviews on desktop */}
          <aside className="lg:w-80 shrink-0">
            <div className="sticky top-8 space-y-6">
              {business && (
                <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
                  <h3 className="font-semibold text-slate-900">
                    {business.name}
                  </h3>
                  {business.verified && (
                    <div className="mt-1 flex items-center gap-1 text-primary text-sm">
                      <BadgeCheck className="h-4 w-4" />
                      Verified
                    </div>
                  )}
                  <div className="mt-3 flex items-center gap-2">
                    <StarRating rating={business.rating} />
                    <span className="text-sm text-slate-600">
                      {business.rating}
                    </span>
                  </div>
                  <div className="mt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-500">Reliability</span>
                      <span className="font-medium text-slate-700">
                        {business.reliabilityScore}%
                      </span>
                    </div>
                    <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{
                          width: `${business.reliabilityScore}%`,
                        }}
                      />
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-600">
                    <span className="font-medium text-slate-700">
                      {business.totalShiftsPosted}
                    </span>{" "}
                    shifts posted
                  </p>
                </div>
              )}

              {/* Reviews - desktop sidebar */}
              {businessReviews.length > 0 && (
                <div className="hidden rounded-xl border border-slate-200 bg-white p-6 shadow-sm lg:block">
                  <h3 className="font-semibold text-slate-900">
                    Reviews for {shift.businessName}
                  </h3>
                  <div className="mt-4 max-h-80 space-y-4 overflow-y-auto">
                    {businessReviews.map((review) => (
                      <ReviewCard key={review.id} review={review} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>

      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="rounded-lg border border-slate-100 bg-slate-50/30 p-4">
      <div className="flex items-center justify-between">
        <span className="font-medium text-slate-900">{review.fromName}</span>
        <StarRating rating={review.rating} />
      </div>
      <p className="mt-2 text-sm text-slate-600">{review.comment}</p>
      <p className="mt-2 text-xs text-slate-500">{formatDate(review.date)}</p>
    </div>
  );
}
