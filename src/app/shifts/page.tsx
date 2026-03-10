"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Clock,
  MapPin,
  DollarSign,
  Search,
  Filter,
  Banknote,
  Building2,
  Calendar,
} from "lucide-react";
import { shifts, formatDate } from "@/lib/mockData";
import type { Shift } from "@/lib/types";

const BUSINESS_TYPES = ["All", "Restaurant", "Retail", "Cafe"] as const;
const SORT_OPTIONS = ["Newest", "Highest Pay", "Soonest"] as const;

function matchesBusinessType(shift: Shift, filter: string): boolean {
  if (filter === "All") return true;
  return shift.businessType.toLowerCase().includes(filter.toLowerCase());
}

function matchesSearch(shift: Shift, query: string): boolean {
  if (!query.trim()) return true;
  const q = query.toLowerCase();
  return (
    shift.businessName.toLowerCase().includes(q) ||
    shift.title.toLowerCase().includes(q) ||
    shift.location.toLowerCase().includes(q) ||
    shift.requiredSkills.some((s) => s.toLowerCase().includes(q))
  );
}

export default function BrowseShiftsPage() {
  const [search, setSearch] = useState("");
  const [businessType, setBusinessType] = useState<(typeof BUSINESS_TYPES)[number]>("All");
  const [sortBy, setSortBy] = useState<(typeof SORT_OPTIONS)[number]>("Newest");

  const filteredAndSortedShifts = useMemo(() => {
    const open = shifts.filter((s) => s.status === "open");
    const filtered = open.filter(
      (s) => matchesSearch(s, search) && matchesBusinessType(s, businessType)
    );
    return [...filtered].sort((a, b) => {
      if (sortBy === "Highest Pay") return b.hourlyPay - a.hourlyPay;
      if (sortBy === "Soonest") return a.date.localeCompare(b.date);
      return b.date.localeCompare(a.date); // Newest
    });
  }, [search, businessType, sortBy]);

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-4 py-8 sm:px-6 lg:px-8">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          Browse Open Shifts
        </h1>
        <p className="mt-1 text-slate-600">
          Find flexible shifts that fit your schedule
        </p>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search shifts, businesses, skills..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-4 text-slate-900 placeholder-slate-400 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-slate-500" />
              <select
                value={businessType}
                onChange={(e) =>
                  setBusinessType(e.target.value as (typeof BUSINESS_TYPES)[number])
                }
                className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
              >
                {BUSINESS_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as (typeof SORT_OPTIONS)[number])
              }
              className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-slate-700 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o} value={o}>
                  Sort: {o}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAndSortedShifts.map((shift) => (
            <article
              key={shift.id}
              className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-2 py-0.5 text-xs font-medium text-primary">
                  <Building2 className="h-3 w-3" />
                  {shift.businessType}
                </span>
                {shift.cashHandling && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-700">
                    <Banknote className="h-3 w-3" />
                    Cash
                  </span>
                )}
              </div>
              <h2 className="font-semibold text-slate-900">{shift.businessName}</h2>
              <p className="text-primary font-medium">{shift.title}</p>
              <div className="mt-3 flex flex-wrap gap-3 text-sm text-slate-600">
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDate(shift.date)}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {shift.startTime} – {shift.endTime}
                </span>
              </div>
              <p className="mt-1 flex items-center gap-1 text-sm text-slate-600">
                <MapPin className="h-4 w-4 shrink-0" />
                {shift.location}
              </p>
              <p className="mt-3 flex items-center gap-1 text-lg font-bold text-green-600">
                <DollarSign className="h-5 w-5" />
                {shift.hourlyPay}/hr
              </p>
              {shift.requiredSkills.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {shift.requiredSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md bg-blue-50 px-2 py-0.5 text-xs text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              )}
              <Link
                href={`/shifts/${shift.id}`}
                className="mt-4 inline-flex items-center justify-center rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-dark"
              >
                View Details
              </Link>
            </article>
          ))}
        </div>

        {filteredAndSortedShifts.length === 0 && (
          <p className="py-12 text-center text-slate-500">
            No open shifts match your filters. Try adjusting your search.
          </p>
        )}
      </main>
    </div>
  );
}
