import Link from "next/link";
import {
  Clock,
  Shield,
  DollarSign,
  MapPin,
  Star,
  Users,
  Building2,
  ChevronRight,
  Zap,
  CheckCircle2,
  ArrowRight,
  Tag,
} from "lucide-react";

const stats = [
  { label: "Active Workers", value: "500+", icon: Users },
  { label: "Local Businesses", value: "120+", icon: Building2 },
  { label: "Shifts Filled", value: "3,200+", icon: Clock },
  { label: "Avg. Rating", value: "4.8★", icon: Star },
];

const features = [
  {
    icon: Zap,
    title: "Instant Matching",
    description:
      "Browse and claim open shifts in seconds. No applications, no waiting — just show up and work.",
  },
  {
    icon: Shield,
    title: "Trust & Safety",
    description:
      "Verified profiles, reliability scores, and a dispute resolution system protect both sides.",
  },
  {
    icon: DollarSign,
    title: "Guaranteed Pay",
    description:
      "Payment is held in escrow and released once the shift is confirmed complete. No chasing invoices.",
  },
  {
    icon: MapPin,
    title: "Hyper-Local",
    description:
      "Focused on Ann Arbor — find shifts walking distance from campus or your neighborhood.",
  },
];

const steps = [
  {
    num: "1",
    title: "Sign Up",
    desc: "Create your profile in under 2 minutes. Add your skills, availability, and preferred pay.",
    forWorker: true,
  },
  {
    num: "2",
    title: "Browse or Post",
    desc: "Workers browse open shifts. Businesses post shifts for just $1 per listing.",
    forWorker: true,
  },
  {
    num: "3",
    title: "Claim & Show Up",
    desc: "Workers claim shifts instantly. Show up, do great work, and build your reputation.",
    forWorker: true,
  },
  {
    num: "4",
    title: "Get Paid",
    desc: "Payment is released after shift completion confirmation. Fast, fair, and transparent.",
    forWorker: true,
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="gradient-hero text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <MapPin className="w-4 h-4" />
              Serving Ann Arbor, MI
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight tracking-tight">
              Pick Up Local Shifts.{" "}
              <span className="text-blue-200">Get Paid Today.</span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-blue-100 leading-relaxed max-w-2xl">
              ShiftLocal connects Ann Arbor small businesses with reliable local
              workers. Like Uber for temporary shifts — browse open gigs, claim
              one, show up, and earn.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link
                href="/worker/signup"
                className="inline-flex items-center justify-center gap-2 bg-white text-primary font-semibold px-8 py-3.5 rounded-xl hover:bg-blue-50 transition-colors text-base"
              >
                Find Work
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/business/signup"
                className="inline-flex items-center justify-center gap-2 bg-white/15 backdrop-blur text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-white/25 transition-colors border border-white/25 text-base"
              >
                <Building2 className="w-5 h-5" />
                Post a Shift
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                  <stat.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xl font-bold text-slate-900">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="bg-surface py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Why ShiftLocal?
            </h2>
            <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">
              Built for the Ann Arbor community — fast, fair, and focused on
              trust.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <div
                key={f.title}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-primary/30 hover:shadow-lg transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {f.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {f.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              How It Works
            </h2>
            <p className="mt-4 text-lg text-muted">
              Four simple steps to start earning or fill your shifts.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <div key={s.num} className="text-center relative">
                <div className="w-14 h-14 rounded-2xl bg-primary text-white text-xl font-bold flex items-center justify-center mx-auto mb-4">
                  {s.num}
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-7 left-[calc(50%+2rem)] w-[calc(100%-4rem)]">
                    <ChevronRight className="w-5 h-5 text-slate-300 mx-auto" />
                  </div>
                )}
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-surface py-16 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
              <Tag className="w-4 h-4" />
              Simple Pricing
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Post a Shift for Just{" "}
              <span className="text-primary">$1</span>
            </h2>
            <p className="mt-4 text-lg text-muted max-w-xl mx-auto">
              No subscriptions, no hidden fees. Each shift listing costs just $1
              — that&apos;s it. Workers browse and claim shifts for free.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto">
              <div className="bg-white rounded-xl p-5 border border-slate-200">
                <div className="text-3xl font-bold text-primary">$1</div>
                <div className="text-sm font-medium text-slate-900 mt-1">Per Listing</div>
                <div className="text-xs text-muted mt-1">For businesses posting shifts</div>
              </div>
              <div className="bg-white rounded-xl p-5 border border-slate-200">
                <div className="text-3xl font-bold text-secondary">Free</div>
                <div className="text-sm font-medium text-slate-900 mt-1">For Workers</div>
                <div className="text-xs text-muted mt-1">Browse and claim shifts at no cost</div>
              </div>
              <div className="bg-white rounded-xl p-5 border border-slate-200">
                <div className="text-3xl font-bold text-slate-900">$0</div>
                <div className="text-sm font-medium text-slate-900 mt-1">No Monthly Fees</div>
                <div className="text-xs text-muted mt-1">Pay only when you post</div>
              </div>
            </div>
            <div className="mt-8">
              <Link
                href="/business/post-shift"
                className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-primary-dark transition-colors"
              >
                Post Your First Shift — $1
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Safety */}
      <section className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-emerald-500/20 text-emerald-400 rounded-full px-4 py-1.5 text-sm font-medium mb-6">
                <Shield className="w-4 h-4" />
                Trust & Safety First
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Work with Confidence
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-8">
                Every transaction on ShiftLocal is protected. We hold payment in
                escrow, verify identities, and track reliability so you always
                know who you&apos;re working with.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Verified Profiles",
                  desc: "ID and background checks for all users",
                },
                {
                  title: "Escrow Payments",
                  desc: "Money held until work is confirmed complete",
                },
                {
                  title: "Reliability Scores",
                  desc: "Track record visible to both sides",
                },
                {
                  title: "No-Show Penalties",
                  desc: "Workers and businesses held accountable",
                },
                {
                  title: "Dispute Resolution",
                  desc: "Fair mediation for any disagreements",
                },
                {
                  title: "Ratings & Reviews",
                  desc: "Transparent feedback after every shift",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="bg-white/5 rounded-xl p-4 border border-white/10"
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <h3 className="font-semibold text-sm">{item.title}</h3>
                  </div>
                  <p className="text-xs text-slate-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-muted max-w-xl mx-auto mb-8">
            Join hundreds of workers and businesses already using ShiftLocal in
            Ann Arbor.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/worker/signup"
              className="inline-flex items-center justify-center gap-2 bg-primary text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-primary-dark transition-colors"
            >
              Sign Up as a Worker
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/business/signup"
              className="inline-flex items-center justify-center gap-2 bg-slate-100 text-slate-900 font-semibold px-8 py-3.5 rounded-xl hover:bg-slate-200 transition-colors"
            >
              Register Your Business
              <Building2 className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
