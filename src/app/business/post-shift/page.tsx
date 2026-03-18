"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Briefcase,
  Calendar,
  Clock,
  DollarSign,
  MapPin,
  Shield,
  CheckCircle2,
  Banknote,
  ArrowLeft,
} from "lucide-react";

const EXPERIENCE_OPTIONS = [
  "Food Service",
  "Retail",
  "Kitchen / Line Cook",
  "Catering",
  "Warehouse",
  "None Required",
] as const;

const SKILL_OPTIONS = [
  "Customer Service",
  "Cash Handling",
  "Food Prep",
  "Food Service",
  "POS Systems",
  "Sales",
  "Heavy Lifting",
  "Inventory Management",
  "Organization",
  "Multitasking",
  "Kitchen Safety",
  "Knife Skills",
  "Grill",
  "Fryer",
] as const;

function parseTimeToMinutes(time: string): number {
  if (!time) return 0;
  const [h, m] = time.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

function formatTimeForDisplay(time: string): string {
  if (!time) return "—";
  const [h, m] = time.split(":").map(Number);
  const hour = h ?? 0;
  const min = m ?? 0;
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${min.toString().padStart(2, "0")} ${period}`;
}

export default function PostShiftPage() {
  const [jobTitle, setJobTitle] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [hourlyPay, setHourlyPay] = useState("");
  const [requiredExperience, setRequiredExperience] = useState<string[]>([]);
  const [requiredSkills, setRequiredSkills] = useState<string[]>([]);
  const [cashHandlingInvolved, setCashHandlingInvolved] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const businessType = "Restaurant / Deli";
  const address = "422 Detroit St, Ann Arbor, MI 48104";

  const hours = useMemo(() => {
    const start = parseTimeToMinutes(startTime);
    const end = parseTimeToMinutes(endTime);
    if (end <= start) return 0;
    return (end - start) / 60;
  }, [startTime, endTime]);

  const estimatedTotal = useMemo(() => {
    const pay = parseFloat(hourlyPay) || 0;
    return pay * hours;
  }, [hourlyPay, hours]);

  const toggleExperience = (exp: string) => {
    setRequiredExperience((prev) =>
      prev.includes(exp) ? prev.filter((e) => e !== exp) : [...prev, exp]
    );
  };

  const toggleSkill = (skill: string) => {
    setRequiredSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    alert(
      "Shift posted successfully! $1.00 listing fee charged. Workers will be able to claim it immediately."
    );
  };

  const formatDateForDisplay = (d: string) => {
    if (!d) return "—";
    const dateObj = new Date(d + "T00:00:00");
    return dateObj.toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
              Post a New Shift
            </h1>
            <p className="mt-1 text-slate-600">
              Fill in the details below to post a shift for workers to claim
            </p>
          </div>
          <Link
            href="/business/dashboard"
            className="inline-flex items-center gap-2 text-slate-600 hover:text-primary font-medium transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* 1. Shift Details */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 mb-4">
              <Briefcase className="w-5 h-5 text-primary" />
              Shift Details
            </h2>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="jobTitle"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Job Title
                </label>
                <input
                  id="jobTitle"
                  type="text"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  placeholder="e.g. Line Cook, Cashier"
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Description
                </label>
                <textarea
                  id="description"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the shift duties and expectations..."
                  rows={4}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 placeholder-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Business Type
                </label>
                <input
                  type="text"
                  value={businessType}
                  readOnly
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-600 cursor-not-allowed"
                />
              </div>
            </div>
          </section>

          {/* 2. Schedule */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 mb-4">
              <Calendar className="w-5 h-5 text-primary" />
              Schedule
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="date"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Date
                </label>
                <input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label
                  htmlFor="startTime"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Start Time
                </label>
                <input
                  id="startTime"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label
                  htmlFor="endTime"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  End Time
                </label>
                <input
                  id="endTime"
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2.5 text-slate-900 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>
            </div>
          </section>

          {/* 3. Compensation */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 mb-4">
              <DollarSign className="w-5 h-5 text-primary" />
              Compensation
            </h2>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="hourlyPay"
                  className="block text-sm font-medium text-slate-700 mb-1"
                >
                  Hourly Pay
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-medium">
                    $
                  </span>
                  <input
                    id="hourlyPay"
                    type="number"
                    min="0"
                    step="0.01"
                    value={hourlyPay}
                    onChange={(e) => setHourlyPay(e.target.value)}
                    placeholder="0.00"
                    className="w-full rounded-lg border border-slate-300 pl-8 pr-4 py-2.5 text-slate-900 placeholder-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>
              {hours > 0 && (
                <p className="text-sm text-slate-600">
                  <span className="font-medium text-emerald-600">
                    Estimated Total: ${estimatedTotal.toFixed(2)}
                  </span>{" "}
                  ({hours.toFixed(1)} hrs × ${parseFloat(hourlyPay) || 0}/hr)
                </p>
              )}
            </div>
          </section>

          {/* 4. Requirements */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 mb-4">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              Requirements
            </h2>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Required Experience
                </label>
                <div className="flex flex-wrap gap-2">
                  {EXPERIENCE_OPTIONS.map((exp) => (
                    <label
                      key={exp}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:checked]:text-primary"
                    >
                      <input
                        type="checkbox"
                        checked={requiredExperience.includes(exp)}
                        onChange={() => toggleExperience(exp)}
                        className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary"
                      />
                      <span className="text-sm font-medium">{exp}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Required Skills
                </label>
                <div className="flex flex-wrap gap-2">
                  {SKILL_OPTIONS.map((skill) => (
                    <label
                      key={skill}
                      className="inline-flex items-center gap-2 px-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 hover:bg-slate-50 cursor-pointer transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/10 has-[:checked]:text-primary"
                    >
                      <input
                        type="checkbox"
                        checked={requiredSkills.includes(skill)}
                        onChange={() => toggleSkill(skill)}
                        className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary"
                      />
                      <span className="text-sm font-medium">{skill}</span>
                    </label>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-lg border border-slate-200 bg-amber-50/50 p-4">
                <input
                  id="cashHandling"
                  type="checkbox"
                  checked={cashHandlingInvolved}
                  onChange={(e) => setCashHandlingInvolved(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary"
                />
                <div>
                  <label
                    htmlFor="cashHandling"
                    className="flex items-center gap-2 font-medium text-slate-900 cursor-pointer"
                  >
                    <Banknote className="w-4 h-4 text-amber-600" />
                    Cash Handling Involved
                  </label>
                  <p className="mt-1 text-sm text-slate-600">
                    Check this if the worker will handle cash, register, or
                    payment processing during the shift.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 5. Location */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-lg font-semibold text-slate-900 mb-4">
              <MapPin className="w-5 h-5 text-primary" />
              Location
            </h2>
            <div>
              <label
                htmlFor="address"
                className="block text-sm font-medium text-slate-700 mb-1"
              >
                Address
              </label>
              <input
                id="address"
                type="text"
                value={address}
                readOnly
                className="w-full rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-slate-600 cursor-not-allowed"
              />
            </div>
          </section>

          {/* 6. Listing Fee & Payment Notice */}
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <div className="flex items-start gap-3">
              <DollarSign className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-sm text-slate-700">
                <p className="font-medium text-slate-900">Listing Fee: $1.00</p>
                <p className="mt-1 text-slate-600">
                  A flat <span className="font-semibold">$1.00 listing fee</span> will
                  be charged when this shift is posted. No subscriptions or hidden fees.
                </p>
              </div>
            </div>
          </div>

          {estimatedTotal > 0 && (
            <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div className="text-sm text-slate-700">
                  <p className="font-medium text-slate-900">Escrow Payment</p>
                  <p className="mt-1 text-slate-600">
                    The estimated worker payment of{" "}
                    <span className="font-semibold text-emerald-600">
                      ${estimatedTotal.toFixed(2)}
                    </span>{" "}
                    will be held in escrow when this shift is posted. It will be
                    released to the worker upon completion confirmation.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Preview Section */}
          <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-4">
              Preview
            </h2>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-primary">
                  {businessType}
                </span>
                {cashHandlingInvolved && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                    <Banknote className="h-3 w-3" />
                    Cash
                  </span>
                )}
              </div>
              <h3 className="font-semibold text-slate-900">
                {jobTitle || "Job Title"}
              </h3>
              {description && (
                <p className="mt-1 text-sm text-slate-600 line-clamp-2">
                  {description}
                </p>
              )}
              <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-600">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDateForDisplay(date)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {formatTimeForDisplay(startTime)} – {formatTimeForDisplay(endTime)}
                </span>
              </div>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-600">
                <MapPin className="h-4 w-4 shrink-0" />
                {address}
              </p>
              <p className="mt-2 flex items-center gap-1 text-lg font-bold text-emerald-600">
                <DollarSign className="h-5 w-5" />
                {parseFloat(hourlyPay) || 0}/hr
              </p>
              {requiredSkills.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {requiredSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-blue-50 px-2 py-0.5 text-xs text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Success message */}
          {submitted && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <p className="font-medium text-emerald-800">
                  Shift posted successfully! Workers will be able to claim it
                  immediately.
                </p>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
            <Link
              href="/business/dashboard"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Cancel
            </Link>
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-primary text-white font-semibold hover:bg-primary-dark transition-colors"
            >
              <CheckCircle2 className="w-4 h-4" />
              Post Shift — $1.00
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
