"use client";

import { useState } from "react";
import {
  Building2,
  Mail,
  Phone,
  MapPin,
  FileText,
  Shield,
  CheckCircle2,
  CreditCard,
} from "lucide-react";

const BUSINESS_TYPES = [
  "Restaurant",
  "Cafe",
  "Retail",
  "Bookstore",
  "Outdoor/Sports",
  "Service",
  "Other",
];

export default function BusinessSignupPage() {
  const [form, setForm] = useState({
    businessName: "",
    ownerName: "",
    email: "",
    phone: "",
    businessType: "",
    address: "",
    description: "",
    ein: "",
    termsAccepted: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-xl mx-auto">
          <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm text-center">
            <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-900 mb-2">Registration Successful!</h2>
            <p className="text-slate-600">Your business has been registered. We&apos;ll verify your details and reach out soon.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Register Your Business on ShiftLocal</h1>
          <p className="mt-2 text-slate-600">Post shifts and find local workers for your Ann Arbor business.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-primary" />
              Business Details
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Business Name</label>
                <input type="text" name="businessName" value={form.businessName} onChange={handleChange} required
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  placeholder="Joe's Coffee House" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Owner/Manager Name</label>
                <input type="text" name="ownerName" value={form.ownerName} onChange={handleChange} required
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                  placeholder="Jane Smith" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="email" name="email" value={form.email} onChange={handleChange} required
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    placeholder="contact@business.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="tel" name="phone" value={form.phone} onChange={handleChange} required
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    placeholder="(734) 555-0100" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Business Type</label>
                <select name="businessType" value={form.businessType} onChange={handleChange} required
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none bg-white">
                  <option value="">Select type</option>
                  {BUSINESS_TYPES.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="text" name="address" value={form.address} onChange={handleChange} required
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    placeholder="123 Main St, Ann Arbor, MI" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Business Description</label>
                <textarea name="description" value={form.description} onChange={handleChange} rows={4}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
                  placeholder="Tell workers about your business..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">EIN/Tax ID <span className="text-slate-400">(optional)</span></label>
                <div className="relative">
                  <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="text" name="ein" value={form.ein} onChange={handleChange}
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
                    placeholder="XX-XXXXXXX" />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900 mb-2 flex items-center gap-2">
              <Shield className="w-5 h-5 text-primary" />
              Verification
            </h2>
            <p className="text-sm text-slate-600">
              All businesses are verified before going live. Once verified, you can earn a trusted badge that helps workers find and trust your listings.
            </p>
          </section>

          <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <label className="flex items-start gap-3 cursor-pointer">
              <input type="checkbox" name="termsAccepted" checked={form.termsAccepted} onChange={handleChange} required
                className="mt-1 w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary" />
              <span className="text-sm text-slate-700">
                I agree to payment obligations for posted shifts and understand that non-payment may result in penalties and account suspension.
              </span>
            </label>
          </section>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-3">
            <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-primary" />
              Pricing
            </h2>
            <p className="text-sm text-slate-600">
              Posting a shift costs just <span className="font-semibold text-slate-900">$1.00 per listing</span>. No subscriptions, no monthly fees — you only pay when you post.
            </p>
            <p className="flex items-center gap-2 text-sm text-slate-500">
              You&apos;ll be asked to add a payment method before posting your first shift.
            </p>
          </div>

          <button type="submit"
            className="w-full py-3.5 px-4 rounded-lg bg-primary hover:bg-primary-dark text-white font-semibold transition-colors flex items-center justify-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            Register Business
          </button>
        </form>
      </div>
    </div>
  );
}
