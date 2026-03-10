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
  User,
  Edit3,
  History,
} from "lucide-react";
import {
  workers,
  shifts,
  reviews,
  formatDate,
  getInitials,
} from "@/lib/mockData";
import type { Worker as WorkerType, Shift, Review } from "@/lib/types";

const WORKER_ID = "w1";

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

function calculateShiftEarnings(shift: Shift): number {
  const start = parseTimeToHours(shift.startTime);
  const end = parseTimeToHours(shift.endTime);
  const hours = Math.max(0, end - start);
  return Math.round(hours * shift.hourlyPay * 100) / 100;
}

export default function WorkerDashboardPage() {
  const worker = workers.find((w) => w.id === WORKER_ID) as WorkerType | undefined;

  const completedShifts = shifts.filter(
    (s) => s.claimedBy === WORKER_ID && s.status === "completed"
  );
  const totalEarnings = completedShifts.reduce(
    (sum, s) => sum + calculateShiftEarnings(s),
    0
  );

  const upcomingShifts = shifts.filter(
    (s) =>
      s.claimedBy === WORKER_ID &&
      (s.status === "claimed" || s.status === "in-progress")
  );

  const availableShifts = shifts.filter((s) => s.status === "open").slice(0, 4);

  const workerReviews = reviews.filter((r) => r.toId === WORKER_ID);

  if (!worker) {
    return (
      <div className="min-h-screen bg-slate-50 px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
          <h1 className="text-xl font-semibold text-slate-900">
            Worker not found
          </h1>
          <p className="mt-2 text-slate-600">
            The worker you&apos;re looking for doesn&apos;t exist.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Welcome back, {worker.name.split(" ")[0]}
            </h1>
            <p className="mt-1 text-slate-600">
              Here&apos;s your overview for today
            </p>
          </div>
          <Link
            href="/worker/profile"
            className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-200"
          >
            <User className="h-4 w-4" />
            View Profile
          </Link>
        </header>

        {/* Stats Cards */}
        <section className="mb-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-green-100 p-2.5">
                  <DollarSign className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Total Earnings
                  </p>
                  <p className="text-2xl font-bold text-green-600">
                    ${totalEarnings.toFixed(2)}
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
                    {worker.reliabilityScore}%
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-100 p-2.5">
                  <CheckCircle2 className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-500">
                    Shifts Completed
                  </p>
                  <p className="text-2xl font-bold text-slate-900">
                    {worker.totalShifts}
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
                  <p className="text-sm font-medium text-slate-500">Rating</p>
                  <p className="text-2xl font-bold text-slate-900">
                    {worker.rating}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Main content - 2 columns */}
          <div className="space-y-8 lg:col-span-2">
            {/* Upcoming Shifts */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <LayoutDashboard className="h-5 w-5 text-primary" />
                Upcoming Shifts
              </h2>
              {upcomingShifts.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-200 bg-slate-50/50 py-12 text-center">
                  <Clock className="mx-auto h-12 w-12 text-slate-300" />
                  <p className="mt-2 text-slate-600">
                    No upcoming shifts. Browse available shifts to get started.
                  </p>
                  <Link
                    href="/shifts"
                    className="mt-4 inline-flex items-center gap-2 text-primary font-medium hover:underline"
                  >
                    Browse Shifts
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {upcomingShifts.map((shift) => (
                    <Link
                      key={shift.id}
                      href={`/shifts/${shift.id}`}
                      className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-slate-100 bg-slate-50/50 p-4 transition-colors hover:bg-slate-100/80 sm:flex-nowrap"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-slate-900">
                          {shift.businessName}
                        </p>
                        <p className="text-sm text-slate-600">{shift.title}</p>
                        <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3.5 w-3" />
                            {formatDate(shift.date)}
                          </span>
                          <span>
                            {shift.startTime} – {shift.endTime}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-green-600">
                          ${shift.hourlyPay}/hr
                        </span>
                        <ArrowRight className="h-4 w-4 text-slate-400" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>

            {/* Available Shifts */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <Calendar className="h-5 w-5 text-primary" />
                Available Shifts
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {availableShifts.map((shift) => (
                  <div
                    key={shift.id}
                    className="rounded-lg border border-slate-100 bg-slate-50/30 p-4"
                  >
                    <p className="font-medium text-slate-900">{shift.title}</p>
                    <p className="mt-0.5 text-sm text-slate-600">
                      {shift.businessName}
                    </p>
                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <span>{formatDate(shift.date)}</span>
                      <span>
                        <MapPin className="inline h-3.5 w-3" /> {shift.location}
                      </span>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="font-semibold text-green-600">
                        ${shift.hourlyPay}/hr
                      </span>
                      <Link
                        href={`/shifts/${shift.id}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                      >
                        View
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                href="/shifts"
                className="mt-4 inline-flex items-center gap-2 text-primary font-medium hover:underline"
              >
                View all shifts
                <ArrowRight className="h-4 w-4" />
              </Link>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Recent Reviews */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <Star className="h-5 w-5 text-amber-500" />
                Recent Reviews
              </h2>
              {workerReviews.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No reviews yet. Complete shifts to earn reviews.
                </p>
              ) : (
                <div className="space-y-3">
                  {workerReviews.map((review) => (
                    <ReviewCard key={review.id} review={review} />
                  ))}
                </div>
              )}
            </section>

            {/* Penalty / Trust */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-slate-900">
                <TrendingUp className="h-5 w-5 text-primary" />
                Trust & Reliability
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-600">No-shows</span>
                  <span
                    className={`flex items-center gap-1 font-semibold ${
                      worker.noShows > 3 ? "text-red-600" : "text-slate-900"
                    }`}
                  >
                    {worker.noShows > 0 && (
                      <XCircle className="h-4 w-4 text-red-500" />
                    )}
                    {worker.noShows}
                  </span>
                </div>
                {worker.noShows > 0 && (
                  <div className="flex gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
                    <AlertTriangle className="h-5 w-5 shrink-0 text-amber-600" />
                    <p className="text-sm text-amber-800">
                      Workers with more than 3 no-shows may be suspended.
                    </p>
                  </div>
                )}
                <div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Reliability Score</span>
                    <span className="font-medium text-slate-700">
                      {worker.reliabilityScore}%
                    </span>
                  </div>
                  <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full bg-primary transition-all ${
                        worker.reliabilityScore >= 95
                          ? "bg-green-500"
                          : worker.reliabilityScore >= 80
                            ? "bg-primary"
                            : "bg-amber-500"
                      }`}
                      style={{ width: `${worker.reliabilityScore}%` }}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Actions */}
            <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-lg font-semibold text-slate-900">
                Quick Actions
              </h2>
              <div className="space-y-2">
                <Link
                  href="/shifts"
                  className="flex w-full items-center justify-between rounded-lg bg-primary px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
                >
                  Browse Shifts
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/worker/profile/edit"
                  className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
                >
                  Edit Profile
                  <Edit3 className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={() => window.alert("Payment history coming soon!")}
                  className="flex w-full items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
                >
                  View Payment History
                  <History className="h-4 w-4" />
                </button>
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
