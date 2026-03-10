"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Briefcase,
  Clock,
  DollarSign,
  CreditCard,
  CheckCircle2,
  Plus,
  Trash2,
} from "lucide-react";

const SKILLS = [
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
  "Wine Knowledge",
  "Visual Merchandising",
];

const AVAILABILITY = [
  "Weekday Mornings",
  "Weekday Afternoons",
  "Weekday Evenings",
  "Weekends",
];

const PAYMENT_METHODS = [
  "Direct Deposit",
  "Venmo",
  "PayPal",
  "Cash App",
];

export default function WorkerSignupPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [bio, setBio] = useState("");
  const [skills, setSkills] = useState<string[]>([]);
  const [experience, setExperience] = useState<string[]>([""]);
  const [availability, setAvailability] = useState<string[]>([]);
  const [preferredPay, setPreferredPay] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const toggleSkill = (skill: string) => {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  };

  const toggleAvailability = (avail: string) => {
    setAvailability((prev) =>
      prev.includes(avail)
        ? prev.filter((a) => a !== avail)
        : [...prev, avail]
    );
  };

  const addExperience = () => setExperience((prev) => [...prev, ""]);
  const removeExperience = (idx: number) =>
    setExperience((prev) => prev.filter((_, i) => i !== idx));
  const updateExperience = (idx: number, value: string) =>
    setExperience((prev) => {
      const next = [...prev];
      next[idx] = value;
      return next;
    });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Join ShiftLocal as a Worker
          </h1>
          <p className="mt-2 text-slate-600">
            Create your profile and start claiming shifts at Ann Arbor&apos;s
            best local businesses.
          </p>
        </div>

        {submitted ? (
          <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm text-center">
            <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              Registration Successful!
            </h2>
            <p className="text-slate-600">
              Welcome to ShiftLocal. You can now browse and claim available
              shifts.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Info */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-primary" />
                Basic Information
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors"
                    placeholder="Jordan Rivera"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors"
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Phone
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors"
                      placeholder="(734) 555-0100"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Bio
                  </label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors resize-none"
                    placeholder="Tell businesses a bit about yourself and your work experience..."
                  />
                </div>
              </div>
            </section>

            {/* Skills */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary" />
                Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SKILLS.map((skill) => (
                  <label
                    key={skill}
                    className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={skills.includes(skill)}
                      onChange={() => toggleSkill(skill)}
                      className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-slate-700">{skill}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-primary" />
                Experience
              </h2>
              <p className="text-sm text-slate-600 mb-4">
                Add your work experience (e.g., &quot;Barista - 2 years&quot;)
              </p>
              <div className="space-y-3">
                {experience.map((exp, idx) => (
                  <div key={idx} className="flex gap-2">
                    <input
                      type="text"
                      value={exp}
                      onChange={(e) => updateExperience(idx, e.target.value)}
                      className="flex-1 px-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors"
                      placeholder="e.g., Barista - 2 years"
                    />
                    <button
                      type="button"
                      onClick={() => removeExperience(idx)}
                      disabled={experience.length === 1}
                      className="p-2.5 rounded-lg border border-slate-300 text-slate-500 hover:bg-slate-50 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addExperience}
                  className="flex items-center gap-2 text-sm font-medium text-primary hover:text-primary-dark"
                >
                  <Plus className="w-4 h-4" />
                  Add another
                </button>
              </div>
            </section>

            {/* Availability */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary" />
                Availability
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {AVAILABILITY.map((avail) => (
                  <label
                    key={avail}
                    className="flex items-center gap-2 p-2 rounded-lg hover:bg-slate-50 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={availability.includes(avail)}
                      onChange={() => toggleAvailability(avail)}
                      className="w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm text-slate-700">{avail}</span>
                  </label>
                ))}
              </div>
            </section>

            {/* Pay & Payment */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-lg font-semibold text-slate-900 mb-4 flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-primary" />
                Pay & Payment
              </h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Preferred Hourly Pay ($)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                      type="number"
                      min="0"
                      step="0.5"
                      value={preferredPay}
                      onChange={(e) => setPreferredPay(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors"
                      placeholder="16"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Payment Method
                  </label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-colors appearance-none bg-white"
                      required
                    >
                      <option value="">Select payment method</option>
                      {PAYMENT_METHODS.map((method) => (
                        <option key={method} value={method}>
                          {method}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </section>

            {/* Terms */}
            <section className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-1 w-4 h-4 rounded border-slate-300 text-primary focus:ring-primary"
                  required
                />
                <span className="text-sm text-slate-700">
                  I agree to ShiftLocal&apos;s terms, including no-show penalties
                  and reliability scoring. I understand that repeated no-shows
                  may affect my ability to claim future shifts.
                </span>
              </label>
            </section>

            <button
              type="submit"
              className="w-full py-3.5 px-4 rounded-lg bg-primary hover:bg-primary-dark text-white font-semibold transition-colors flex items-center justify-center gap-2"
            >
              <CheckCircle2 className="w-5 h-5" />
              Create Worker Profile
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
