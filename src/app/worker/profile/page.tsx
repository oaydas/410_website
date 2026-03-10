"use client";

import { workers, reviews, getInitials, getStarRating } from "@/lib/mockData";
import type { Worker as WorkerType } from "@/lib/types";
import {
  Star,
  Shield,
  AlertTriangle,
  Edit3,
  Briefcase,
  Clock,
  DollarSign,
  CreditCard,
  CheckCircle2,
} from "lucide-react";

export default function WorkerProfilePage() {
  const worker: WorkerType | undefined = workers.find((w) => w.id === "w1");
  const workerReviews = reviews.filter((r) => r.toId === "w1");

  if (!worker) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-slate-600">Worker not found.</p>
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

  const maskPaymentMethod = (method: string) => {
    const match = method.match(/\(ending \d+\)/);
    return match ? method : `${method} (••••)`;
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
        {/* Header Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <span className="text-2xl font-bold text-primary">
                {getInitials(worker.name)}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-900">
                  {worker.name}
                </h1>
                {worker.verified && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-sm font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    Verified
                  </span>
                )}
              </div>
              <p className="text-slate-600 mt-1">
                Member since {formatJoinDate(worker.joinDate)}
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
            <p className="text-xl font-bold text-slate-900">{worker.rating}</p>
            <p className="text-xs text-slate-500">{getStarRating(worker.rating)}</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-slate-600 text-sm mb-1">
              <Shield className="w-4 h-4 text-emerald-600" />
              Reliability
            </div>
            <p className="text-xl font-bold text-slate-900">{worker.reliabilityScore}%</p>
            <div className="mt-1.5 h-2 rounded-full bg-slate-200 overflow-hidden">
              <div
                className={`h-full rounded-full ${getReliabilityColor(worker.reliabilityScore)}`}
                style={{ width: `${worker.reliabilityScore}%` }}
              />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-slate-600 text-sm mb-1">
              <Briefcase className="w-4 h-4 text-primary" />
              Total Shifts
            </div>
            <p className="text-xl font-bold text-slate-900">{worker.totalShifts}</p>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-slate-600 text-sm mb-1">
              <AlertTriangle className="w-4 h-4 text-amber-500" />
              No-Shows
            </div>
            <p
              className={`text-xl font-bold ${worker.noShows > 0 ? "text-amber-600" : "text-slate-900"}`}
            >
              {worker.noShows}
            </p>
          </div>
        </div>

        {/* Bio */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-3">About</h2>
          <p className="text-slate-600 leading-relaxed">{worker.bio}</p>
        </div>

        {/* Skills */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-primary" />
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {worker.skills.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1 rounded-full bg-blue-50 text-primary font-medium text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Experience */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-primary" />
            Experience
          </h2>
          <ul className="space-y-2">
            {worker.experience.map((exp, idx) => (
              <li key={idx} className="flex items-center gap-2 text-slate-600">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                {exp}
              </li>
            ))}
          </ul>
        </div>

        {/* Availability */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-3 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary" />
            Availability
          </h2>
          <div className="flex flex-wrap gap-2">
            {worker.availability.map((avail) => (
              <span
                key={avail}
                className="px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-medium text-sm"
              >
                {avail}
              </span>
            ))}
          </div>
        </div>

        {/* Pay & Payment */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Pay & Payment
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <DollarSign className="w-5 h-5 text-slate-400" />
              <div>
                <p className="text-sm text-slate-500">Preferred Hourly Pay</p>
                <p className="font-semibold text-slate-900">
                  ${worker.preferredPay}/hr
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CreditCard className="w-5 h-5 text-slate-400" />
              <div>
                <p className="text-sm text-slate-500">Payment Method</p>
                <p className="font-medium text-slate-900">
                  {maskPaymentMethod(worker.paymentMethod)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="bg-amber-50 rounded-xl border border-amber-200 p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="text-sm text-amber-800">
              <p className="font-medium">No-show penalty notice</p>
              <p className="mt-1 text-amber-700">
                Repeated no-shows may result in a lower reliability score and
                reduced access to shifts. Please cancel shifts you cannot attend
                in advance.
              </p>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <h2 className="text-lg font-semibold text-slate-900 mb-4">
            Reviews ({workerReviews.length})
          </h2>
          {workerReviews.length === 0 ? (
            <p className="text-slate-500">No reviews yet.</p>
          ) : (
            <div className="space-y-4">
              {workerReviews.map((review) => (
                <div
                  key={review.id}
                  className="pb-4 border-b border-slate-100 last:border-0 last:pb-0"
                >
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-slate-900">{review.fromName}</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                      <span className="text-sm font-medium">{review.rating}</span>
                    </div>
                  </div>
                  <p className="text-slate-600 text-sm">{review.comment}</p>
                  <p className="text-xs text-slate-400 mt-1">{review.date}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
