"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  DollarSign,
  Clock,
  Star,
  AlertTriangle,
  ArrowRight,
  Calendar,
  MapPin,
  TrendingUp,
  CheckCircle2,
  XCircle,
  Plus,
  User,
  Building2,
  CreditCard,
  Flag,
} from "lucide-react";
import {
  businesses,
  shifts,
  workers,
  reviews,
  formatDate,
  getInitials,
} from "@/lib/mockData";
import type { Business, Shift, Worker, Review } from "@/lib/types";

const BUSINESS_ID = "b1";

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

function calculateShiftCost(shift: Shift): number {
  const start = parseTimeToHours(shift.startTime);
  const end = parseTimeToHours(shift.endTime);
  const hours = Math.max(0, end - start);
  return Math.round(hours * shift.hourlyPay * 100) / 100;
}

function getStatusBadgeStyles(status: Shift["status"]) {
  switch (status) {
    case "open":
      return "bg-green-100 text-green-800";
    case "claimed":
    case "in-progress":
      return "bg-amber-100 text-amber-800";
    case "completed":
      return "bg-blue-100 text-blue-800";
    case "disputed":
      return "bg-red-100 text-red-800";
    default:
      return "bg-slate-100 text-slate-600";
  }
}

export default function BusinessDashboardPage() {
  const business = businesses.find((b) => b.id === BUSINESS_ID) as
    | Business
    | undefined;

  const businessShifts = shifts.filter((s) => s.businessId === BUSINESS_ID);
  const openShiftsCount = businessShifts.filter((s) => s.status === "open").length;
  const completedShifts = businessShifts.filter((s) => s.status === "completed");
  const totalSpent = completedShifts.reduce(
    (sum, s) => sum + calculateShiftCost(s),
    0
  );
  const claimedShifts = businessShifts.filter((s) => s.status === "claimed");
  const reviewsAboutBusiness = reviews
    .filter((r) => r.toId === BUSINESS_ID)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  if (!business) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-slate-900">
            Business not found
          </h1>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Welcome back, {business.name}
            </h1>
            <p className="mt-1 text-slate-600">
              Manage your shifts and workers
            </p>
          </div>
          <Link
            href="/business/profile"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200"
          >
            <Building2 className="h-4 w-4" />
            Business Profile
          </Link>
        </header>

        {/* Stats Cards */}
        <section className="mb-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2.5">
                  <Clock className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Open Shifts
                  </p>
                  <p className="text-2xl font-bold text-slate-900">
                    {openShiftsCount}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-green-100 p-2.5">
                  <DollarSign className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Total Spent
                  </p>
                  <p className="text-2xl font-bold text-green-600">
                    ${totalSpent.toFixed(2)}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-amber-100 p-2.5">
                  <Star className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Avg. Rating
                  </p>
                  <p className="text-2xl font-bold text-slate-900">
                    {business.rating}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-primary/10 p-2.5">
                  <TrendingUp className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Reliability Score
                  </p>
                  <p className="text-2xl font-bold text-slate-900">
                    {business.reliabilityScore}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main content - 2 columns */}
          <div className="space-y-8 lg:col-span-2">
            {/* Your Posted Shifts */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900">
                  <LayoutDashboard className="h-5 w-5 text-primary" />
                  Your Posted Shifts
                </h2>
                <Link
                  href="/business/post-shift"
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
                >
                  <Plus className="h-4 w-4" />
                  Post New Shift
                </Link>
              </div>

              {businessShifts.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-12 text-center">
                  <Clock className="mx-auto h-12 w-12 text-slate-300" />
                  <p className="mt-2 text-slate-600">
                    No shifts posted yet. Post your first shift to get started.
                  </p>
                  <Link
                    href="/business/post-shift"
                    className="mt-4 inline-flex items-center gap-2 text-primary font-medium hover:underline"
                  >
                    Post New Shift
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <>
                  {/* Mobile: card list */}
                  <div className="space-y-3 md:hidden">
                    {businessShifts.map((shift) => {
                      const claimedWorker = shift.claimedBy
                        ? workers.find((w) => w.id === shift.claimedBy)
                        : null;
                      return (
                        <Link
                          key={shift.id}
                          href={`/shifts/${shift.id}`}
                          className="block rounded-lg border border-slate-100 bg-slate-50/50 p-4 transition-colors hover:bg-slate-100/80"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="font-medium text-slate-900">
                                {shift.title}
                              </p>
                              <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-600">
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-3.5 w-3" />
                                  {formatDate(shift.date)}
                                </span>
                                <span>
                                  {shift.startTime} – {shift.endTime}
                                </span>
                              </div>
                              <div className="mt-2 flex items-center gap-2">
                                <span className="font-medium text-green-600">
                                  ${shift.hourlyPay}/hr
                                </span>
                                <span
                                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${getStatusBadgeStyles(shift.status)}`}
                                >
                                  {shift.status}
                                </span>
                              </div>
                              {claimedWorker && (
                                <p className="mt-1 text-xs text-slate-500">
                                  Claimed by {claimedWorker.name}
                                </p>
                              )}
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                  {/* Desktop: table */}
                  <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[500px]">
                      <thead>
                        <tr className="border-b border-slate-200">
                          <th className="pb-3 text-left text-sm font-medium text-slate-500">
                            Title
                          </th>
                          <th className="pb-3 text-left text-sm font-medium text-slate-500">
                            Date
                          </th>
                          <th className="pb-3 text-left text-sm font-medium text-slate-500">
                            Time
                          </th>
                          <th className="pb-3 text-left text-sm font-medium text-slate-500">
                            Pay
                          </th>
                          <th className="pb-3 text-left text-sm font-medium text-slate-500">
                            Status
                          </th>
                          <th className="pb-3 text-left text-sm font-medium text-slate-500">
                            Claimed By
                          </th>
                          <th className="pb-3 text-right text-sm font-medium text-slate-500">
                            Action
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {businessShifts.map((shift) => {
                          const claimedWorker = shift.claimedBy
                            ? workers.find((w) => w.id === shift.claimedBy)
                            : null;
                          return (
                            <tr
                              key={shift.id}
                              className="border-b border-slate-100 last:border-0"
                            >
                              <td className="py-3">
                                <Link
                                  href={`/shifts/${shift.id}`}
                                  className="font-medium text-slate-900 hover:text-primary"
                                >
                                  {shift.title}
                                </Link>
                              </td>
                              <td className="py-3 text-sm text-slate-600">
                                {formatDate(shift.date)}
                              </td>
                              <td className="py-3 text-sm text-slate-600">
                                {shift.startTime} – {shift.endTime}
                              </td>
                              <td className="py-3 font-medium text-green-600">
                                ${shift.hourlyPay}/hr
                              </td>
                              <td className="py-3">
                                <span
                                  className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusBadgeStyles(shift.status)}`}
                                >
                                  {shift.status}
                                </span>
                              </td>
                              <td className="py-3 text-sm text-slate-600">
                                {claimedWorker?.name ?? "—"}
                              </td>
                              <td className="py-3 text-right">
                                <Link
                                  href={`/shifts/${shift.id}`}
                                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                                >
                                  View
                                  <ArrowRight className="h-3.5 w-3.5" />
                                </Link>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </section>

            {/* Claimed Shifts */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <User className="h-5 w-5 text-primary" />
                Claimed Shifts
              </h2>
              {claimedShifts.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-8 text-center">
                  <User className="mx-auto h-10 w-10 text-slate-300" />
                  <p className="mt-2 text-sm text-slate-600">
                    No shifts are currently claimed. Workers will appear here when they claim your shifts.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {claimedShifts.map((shift) => {
                    const worker = shift.claimedBy
                      ? workers.find((w) => w.id === shift.claimedBy)
                      : null;
                    return (
                      <div
                        key={shift.id}
                        className="rounded-lg border border-slate-100 bg-slate-50/50 p-4"
                      >
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                          <div className="min-w-0 flex-1">
                            <p className="font-medium text-slate-900">
                              {shift.title}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-3 text-sm text-slate-600">
                              <span className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                {formatDate(shift.date)}
                              </span>
                              <span>
                                {shift.startTime} – {shift.endTime}
                              </span>
                              <span className="font-medium text-green-600">
                                ${shift.hourlyPay}/hr
                              </span>
                            </div>
                            {worker && (
                              <div className="mt-3 flex items-center gap-3 rounded-lg bg-white p-3">
                                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                                  {getInitials(worker.name)}
                                </div>
                                <div>
                                  <p className="font-medium text-slate-900">
                                    {worker.name}
                                  </p>
                                  <div className="mt-0.5 flex items-center gap-3 text-xs text-slate-500">
                                    <span className="flex items-center gap-0.5">
                                      <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                                      {worker.rating}
                                    </span>
                                    <span>
                                      Reliability: {worker.reliabilityScore}%
                                    </span>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                          <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
                            <button
                              type="button"
                              onClick={() =>
                                alert(
                                  "Shift marked as completed. Payment will be released to the worker."
                                )
                              }
                              className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-green-700"
                            >
                              <CheckCircle2 className="h-4 w-4" />
                              Confirm Completion
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                alert(
                                  "Dispute resolution: Our team will review the dispute and contact both parties. Please provide details in the dispute form."
                                )
                              }
                              className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-100"
                            >
                              <Flag className="h-4 w-4" />
                              Raise Dispute
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Recent Activity - Reviews */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <Star className="h-5 w-5 text-amber-500" />
                Recent Activity
              </h2>
              <p className="mb-3 text-sm text-slate-500">
                Reviews about your business
              </p>
              {reviewsAboutBusiness.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No reviews yet. Complete shifts with workers to receive reviews.
                </p>
              ) : (
                <div className="space-y-3">
                  {reviewsAboutBusiness.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
                </div>
              )}
            </section>

            {/* Payment Section */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <CreditCard className="h-5 w-5 text-primary" />
                Payment
              </h2>
              <div className="space-y-4">
                <div className="rounded-lg border border-slate-100 bg-slate-50/50 p-4">
                  <p className="text-sm font-medium text-slate-500">
                    Escrow Balance
                  </p>
                  <p className="mt-1 text-xl font-bold text-slate-900">
                    $0.00
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Funds held for claimed shifts until completion
                  </p>
                </div>
                <div className="rounded-lg border border-slate-100 bg-slate-50/50 p-4">
                  <p className="text-sm font-medium text-slate-500">
                    Payment History
                  </p>
                  <p className="mt-1 text-sm text-slate-600">
                    No recent payments
                  </p>
                  <button
                    type="button"
                    onClick={() => alert("Payment history coming soon!")}
                    className="mt-2 text-sm font-medium text-primary hover:underline"
                  >
                    View all
                  </button>
                </div>
              </div>
            </section>

            {/* Trust Section */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <TrendingUp className="h-5 w-5 text-primary" />
                Trust
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">
                    Non-payment record
                  </span>
                  <span
                    className={`flex items-center gap-1 font-semibold ${
                      business.nonPayments > 0 ? "text-red-600" : "text-green-600"
                    }`}
                  >
                    {business.nonPayments > 0 && (
                      <XCircle className="h-4 w-4 text-red-500" />
                    )}
                    {business.nonPayments > 0 ? (
                      business.nonPayments
                    ) : (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                        0
                      </>
                    )}
                  </span>
                </div>
                {business.nonPayments > 0 && (
                  <div className="flex gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
                    <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
                    <p className="text-sm text-amber-800">
                      Non-payment may result in account suspension, penalties, and removal from the platform. Ensure timely payment to workers.
                    </p>
                  </div>
                )}
                {business.nonPayments === 0 && (
                  <p className="text-sm text-slate-600">
                    Keep up the good standing. Pay workers promptly to maintain your reliability score.
                  </p>
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="rounded-lg border border-slate-100 bg-slate-50/30 p-3">
      <div className="flex items-center justify-between">
        <span className="font-medium text-slate-900">{review.fromName}</span>
        <span className="flex items-center gap-0.5 text-amber-500">
          <Star className="h-4 w-4 fill-amber-500" />
          {review.rating}
        </span>
      </div>
      <p className="mt-1.5 line-clamp-2 text-sm text-slate-600">
        {review.comment}
      </p>
      <p className="mt-1 text-xs text-slate-500">{formatDate(review.date)}</p>
    </div>
  );
}
