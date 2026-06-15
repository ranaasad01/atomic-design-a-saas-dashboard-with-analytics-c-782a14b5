"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Activity, ArrowRight, BarChart2, Users, TrendingUp, Shield, Zap, Star, Check, ChevronRight, Layout, Bell } from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { APP_NAME, APP_TAGLINE, APP_DESCRIPTION } from "@/lib/data";
import {
  fadeInUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideInLeft,
  slideInRight,
} from "@/lib/motion";

// ─── Inline mock data ─────────────────────────────────────────────────────────

const revenueData = [
  { label: "Jan", value: 42000, secondary: 31000 },
  { label: "Feb", value: 51000, secondary: 38000 },
  { label: "Mar", value: 47000, secondary: 35000 },
  { label: "Apr", value: 63000, secondary: 44000 },
  { label: "May", value: 71000, secondary: 52000 },
  { label: "Jun", value: 68000, secondary: 49000 },
  { label: "Jul", value: 84000, secondary: 61000 },
  { label: "Aug", value: 92000, secondary: 67000 },
];

const userGrowthData = [
  { label: "Jan", value: 1200 },
  { label: "Feb", value: 1850 },
  { label: "Mar", value: 2400 },
  { label: "Apr", value: 3100 },
  { label: "May", value: 4200 },
  { label: "Jun", value: 5800 },
  { label: "Jul", value: 7300 },
  { label: "Aug", value: 9100 },
];

const planDistribution = [
  { name: "Enterprise", value: 38, color: "#6366f1" },
  { name: "Pro", value: 45, color: "#8b5cf6" },
  { name: "Free", value: 17, color: "#c4b5fd" },
];

const kpiCards = [
  {
    title: "Monthly Revenue",
    value: "$92,400",
    change: +18.4,
    icon: TrendingUp,
    color: "from-indigo-500 to-violet-600",
    bg: "bg-indigo-50",
    text: "text-indigo-600",
  },
  {
    title: "Active Users",
    value: "9,128",
    change: +24.7,
    icon: Users,
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    text: "text-violet-600",
  },
  {
    title: "Avg. Session",
    value: "4m 32s",
    change: +6.1,
    icon: Activity,
    color: "from-sky-500 to-indigo-500",
    bg: "bg-sky-50",
    text: "text-sky-600",
  },
  {
    title: "Churn Rate",
    value: "1.8%",
    change: -0.4,
    icon: Shield,
    color: "from-emerald-500 to-teal-500",
    bg: "bg-emerald-50",
    text: "text-emerald-600",
  },
];

const features = [
  {
    icon: BarChart2,
    title: "Real-Time Analytics",
    description:
      "Watch your metrics update live. Revenue, signups, and engagement — all streaming in real time with zero lag.",
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    icon: Users,
    title: "User Intelligence",
    description:
      "Segment your audience by plan, behavior, and lifecycle stage. Identify power users and at-risk accounts instantly.",
    color: "bg-violet-100 text-violet-600",
  },
  {
    icon: TrendingUp,
    title: "Revenue Forecasting",
    description:
      "AI-powered MRR projections based on your historical trends. Know your next quarter before it happens.",
    color: "bg-sky-100 text-sky-600",
  },
  {
    icon: Bell,
    title: "Smart Alerts",
    description:
      "Set thresholds on any metric and get notified the moment something needs your attention — Slack, email, or in-app.",
    color: "bg-amber-100 text-amber-600",
  },
  {
    icon: Layout,
    title: "Custom Dashboards",
    description:
      "Drag-and-drop widgets to build the exact view your team needs. Save multiple layouts for different stakeholders.",
    color: "bg-rose-100 text-rose-600",
  },
  {
    icon: Zap,
    title: "One-Click Integrations",
    description:
      "Connect Stripe, Mixpanel, HubSpot, and 40+ tools in seconds. Your data, unified in one place.",
    color: "bg-emerald-100 text-emerald-600",
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Head of Growth, Luma AI",
    avatar: "/images/sarah-chen-headshot.jpg",
    quote:
      "Pulse Analytics replaced four separate tools for us. The revenue forecasting alone saved us from a pricing mistake that would have cost $200k.",
    stars: 5,
  },
  {
    name: "Marcus Webb",
    role: "CTO, Stackflow",
    avatar: "/images/marcus-webb-headshot.jpg",
    quote:
      "The real-time dashboard is genuinely beautiful. Our investors ask about it every board meeting — it's become part of our story.",
    stars: 5,
  },
  {
    name: "Priya Nair",
    role: "Product Lead, Orbit SaaS",
    avatar: "/images/priya-nair-headshot.jpg",
    quote:
      "We went from weekly spreadsheet reviews to daily data-driven standups. Pulse changed how our entire team thinks about metrics.",
    stars: 5,
  },
];

const pricingPlans = [
  {
    name: "Starter",
    price: "$29",
    period: "/mo",
    description: "Perfect for early-stage startups tracking core metrics.",
    features: [
      "Up to 5,000 tracked users",
      "Revenue & MRR dashboard",
      "7-day data history",
      "Email alerts",
      "2 team seats",
    ],
    cta: "Start free trial",
    highlight: false,
  },
  {
    name: "Pro",
    price: "$89",
    period: "/mo",
    description: "For growing teams that need depth and collaboration.",
    features: [
      "Up to 50,000 tracked users",
      "Advanced cohort analysis",
      "90-day data history",
      "Slack + email alerts",
      "10 team seats",
      "Custom dashboards",
      "API access",
    ],
    cta: "Start free trial",
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "$299",
    period: "/mo",
    description: "Full power for scaling companies with complex needs.",
    features: [
      "Unlimited tracked users",
      "AI revenue forecasting",
      "Unlimited data history",
      "Priority support (SLA)",
      "Unlimited team seats",
      "SSO & audit logs",
      "Dedicated onboarding",
    ],
    cta: "Contact sales",
    highlight: false,
  },
];

const integrationLogos = [
  { name: "Stripe", color: "#635BFF" },
  { name: "Mixpanel", color: "#7856FF" },
  { name: "HubSpot", color: "#FF7A59" },
  { name: "Segment", color: "#52BD94" },
  { name: "Slack", color: "#4A154B" },
  { name: "Intercom", color: "#1F8DED" },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function KPICardWidget({
  card,
  index,
}: {
  card: (typeof kpiCards)[0];
  index: number;
}) {
  const Icon = card.icon;
  const isPositive = card.change >= 0;
  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -4, boxShadow: "0 20px 40px rgba(99,102,241,0.12)" }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${card.text}`} />
        </div>
        <span
          className={`text-xs font-semibold px-2 py-1 rounded-full ${
            isPositive
              ? "bg-emerald-50 text-emerald-600"
              : "bg-rose-50 text-rose-600"
          }`}
        >
          {isPositive ? "+" : ""}
          {card.change}%
        </span>
      </div>
      <p className="text-2xl font-bold text-slate-900 mb-1">{card.value}</p>
      <p className="text-sm text-slate-500">{card.title}</p>
    </motion.div>
  );
}

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
      ))}
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function HomePage() {
  const shouldReduce = useReducedMotion();
  const [activePlan, setActivePlan] = useState<"monthly" | "annual">("monthly");

  const motionProps = (variants: typeof fadeInUp) =>
    shouldReduce
      ? {}
      : {
          variants,
          initial: "hidden",
          whileInView: "visible",
          viewport: { once: true, margin: "-80px" },
        };

  return (
    <main className="overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-[#1e1b4b] via-[#2d2a6e] to-[#1e1b4b] px-4 pt-24 pb-16 overflow-hidden">
        {/* Background orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        <motion.div
          {...(shouldReduce ? {} : { initial: "hidden", animate: "visible" })}
          variants={staggerContainer}
          className="relative z-10 max-w-4xl mx-auto text-center"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
            <span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span className="text-sm text-slate-200 font-medium">
              Live analytics · 9,128 teams tracking growth
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight tracking-tight mb-6"
          >
            {APP_TAGLINE}
            <br />
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              Every metric.
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {APP_DESCRIPTION} Stop guessing. Start growing with{" "}
            <span className="text-indigo-300 font-semibold">{APP_NAME}</span>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          >
            <Link href="/dashboard">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-shadow cursor-pointer"
              >
                Open Dashboard
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </Link>
            <Link href="/analytics">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/20 transition-colors cursor-pointer"
              >
                View Analytics
                <ChevronRight className="w-4 h-4" />
              </motion.span>
            </Link>
          </motion.div>

          {/* Mini dashboard preview */}
          <motion.div
            variants={scaleIn}
            className="relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl"
          >
            {/* KPI row */}
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6"
            >
              {kpiCards.map((card, i) => (
                <KPICardWidget key={card.title} card={card} index={i} />
              ))}
            </motion.div>

            {/* Mini chart */}
            <div className="bg-white rounded-2xl p-4 border border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-semibold text-slate-700">Revenue Overview</p>
                <span className="text-xs text-slate-400">Last 8 months</span>
              </div>
              <ResponsiveContainer width="100%" height={140}>
                <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="heroGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
                    formatter={(v: number) => [`$${(v ?? 0).toLocaleString()}`, "Revenue"]}
                  />
                  <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2.5} fill="url(#heroGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────────────────── */}
      <section className="py-24 bg-slate-50 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div {...motionProps(fadeInUp)} className="text-center mb-16">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full mb-4">
              Everything you need
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Built for data-driven teams
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              From real-time revenue tracking to AI-powered forecasting, Pulse gives your team the clarity to move fast and grow confidently.
            </p>
          </motion.div>

          <motion.div
            {...(shouldReduce ? {} : { variants: staggerContainer, initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-80px" } })}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {features.map((feat) => {
              const Icon = feat.icon;
              return (
                <motion.div
                  key={feat.title}
                  variants={fadeInUp}
                  whileHover={{ y: -6, boxShadow: "0 24px 48px rgba(99,102,241,0.10)" }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm group cursor-default"
                >
                  <div className={`w-12 h-12 rounded-xl ${feat.color} flex items-center justify-center mb-5`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{feat.description}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ── ANALYTICS SHOWCASE ───────────────────────────────────────────── */}
      <section className="py-24 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div {...motionProps(fadeInUp)} className="text-center mb-16">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-violet-600 bg-violet-50 px-3 py-1.5 rounded-full mb-4">
              Live charts
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Your data, beautifully visualized
            </h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Interactive charts that update in real time. Drill down, compare periods, and share insights with your team in one click.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Revenue chart */}
            <motion.div
              {...motionProps(slideInLeft)}
              className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-slate-900">Revenue vs. Costs</h3>
                  <p className="text-sm text-slate-400">Jan – Aug 2024</p>
                </div>
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-indigo-500 inline-block" />
                    Revenue
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-violet-300 inline-block" />
                    Costs
                  </span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={revenueData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="costGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
                    formatter={(v: number, name: string) => [`$${(v ?? 0).toLocaleString()}`, name === "value" ? "Revenue" : "Costs"]}
                  />
                  <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={2.5} fill="url(#revGrad)" dot={false} />
                  <Area type="monotone" dataKey="secondary" stroke="#8b5cf6" strokeWidth={2} fill="url(#costGrad)" dot={false} />
                </AreaChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Plan distribution */}
            <motion.div
              {...motionProps(slideInRight)}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 flex flex-col"
            >
              <div className="mb-6">
                <h3 className="font-bold text-slate-900">Plan Distribution</h3>
                <p className="text-sm text-slate-400">Current subscribers</p>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <ResponsiveContainer width="100%" height={180}>
                  <PieChart>
                    <Pie
                      data={planDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={52}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {planDistribution.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
                      formatter={(v: number) => [`${v}%`, "Share"]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-2">
                {planDistribution.map((p) => (
                  <div key={p.name} className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 text-slate-600">
                      <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: p.color }} />
                      {p.name}
                    </span>
                    <span className="font-semibold text-slate-800">{p.value}%</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* User growth bar chart */}
            <motion.div
              {...motionProps(fadeInUp)}
              className="lg:col-span-3 bg-white rounded-2xl border border-slate-100 shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-bold text-slate-900">User Growth</h3>
                  <p className="text-sm text-slate-400">New signups per month</p>
                </div>
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-3 py-1.5 rounded-full">
                  +658% YTD
                </span>
              </div>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={userGrowthData} margin={{ top: 4, right: 4, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`} />
                  <Tooltip
                    contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }}
                    formatter={(v: number) => [`${(v ?? 0).toLocaleString()} users`, "Signups"]}
                  />
                  <Bar dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SOCIAL PROOF ─────────────────────────────────────────────────── */}
      <section className="py-24 bg-gradient-to-br from-slate-50 to-indigo-50/40 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div {...motionProps(fadeInUp)} className="text-center mb-16">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-full mb-4">
              Loved by teams
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Trusted by 9,000+ SaaS teams
            </h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto">
              From seed-stage startups to Series B companies — teams that care about growth choose Pulse.
            </p>
          </motion.div>

          <motion.div
            {...(shouldReduce ? {} : { variants: staggerContainer, initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-80px" } })}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {testimonials.map((t) => (
              <motion.div
                key={t.name}
                variants={fadeInUp}
                whileHover={{ y: -6, boxShadow: "0 24px 48px rgba(99,102,241,0.10)" }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
              >
                <StarRating count={t.stars} />
                <p className="text-slate-700 text-sm leading-relaxed mt-4 mb-6">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover bg-indigo-100"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src =
                        `https://ui-avatars.com/api/?name=${encodeURIComponent(t.name)}&background=6366f1&color=fff`;
                    }}
                  />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Integration logos */}
          <motion.div {...motionProps(fadeInUp)} className="mt-16 text-center">
            <p className="text-sm text-slate-400 mb-6 uppercase tracking-widest font-medium">
              Integrates with your stack
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              {integrationLogos.map((logo) => (
                <motion.div
                  key={logo.name}
                  whileHover={{ scale: 1.08, y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="bg-white border border-slate-100 rounded-xl px-5 py-3 shadow-sm text-sm font-semibold text-slate-600 hover:border-indigo-200 transition-colors cursor-default"
                >
                  {logo.name}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <section className="py-24 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div {...motionProps(fadeInUp)} className="text-center mb-12">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-violet-600 bg-violet-50 px-3 py-1.5 rounded-full mb-4">
              Simple pricing
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
              Grow without surprises
            </h2>
            <p className="text-lg text-slate-500 max-w-xl mx-auto mb-8">
              Transparent, predictable pricing. Start free, upgrade when you need more power.
            </p>
            {/* Toggle */}
            <div className="inline-flex items-center bg-slate-100 rounded-xl p-1 gap-1">
              {(["monthly", "annual"] as const).map((period) => (
                <button
                  key={period}
                  onClick={() => setActivePlan(period)}
                  className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    activePlan === period
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {period === "monthly" ? "Monthly" : "Annual · 20% off"}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...(shouldReduce ? {} : { variants: staggerContainer, initial: "hidden", whileInView: "visible", viewport: { once: true, margin: "-80px" } })}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
          >
            {pricingPlans.map((plan) => (
              <motion.div
                key={plan.name}
                variants={scaleIn}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className={`relative rounded-2xl p-7 border flex flex-col ${
                  plan.highlight
                    ? "bg-gradient-to-br from-indigo-600 to-violet-700 border-transparent shadow-2xl shadow-indigo-500/30 text-white"
                    : "bg-white border-slate-100 shadow-sm text-slate-900"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 to-orange-400 text-white text-xs font-bold px-4 py-1 rounded-full shadow">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <h3 className={`text-lg font-bold mb-1 ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-sm mb-4 ${plan.highlight ? "text-indigo-200" : "text-slate-500"}`}>
                    {plan.description}
                  </p>
                  <div className="flex items-end gap-1">
                    <span className={`text-4xl font-extrabold ${plan.highlight ? "text-white" : "text-slate-900"}`}>
                      {activePlan === "annual"
                        ? `$${Math.round(parseInt(plan.price.replace("$", "")) * 0.8)}`
                        : plan.price}
                    </span>
                    <span className={`text-sm mb-1 ${plan.highlight ? "text-indigo-200" : "text-slate-400"}`}>
                      {plan.period}
                    </span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                          plan.highlight ? "text-indigo-200" : "text-indigo-500"
                        }`}
                      />
                      <span className={plan.highlight ? "text-indigo-100" : "text-slate-600"}>
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard">
                  <motion.span
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={`block text-center py-3 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                      plan.highlight
                        ? "bg-white text-indigo-600 hover:bg-indigo-50 shadow-md"
                        : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm"
                    }`}
                  >
                    {plan.cta}
                  </motion.span>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────────────── */}
      <section className="py-24 px-4 bg-gradient-to-br from-[#1e1b4b] via-[#2d2a6e] to-[#1e1b4b] relative overflow-hidden">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-violet-600/20 rounded-full blur-3xl pointer-events-none" />
        <motion.div
          {...motionProps(fadeInUp)}
          className="relative z-10 max-w-3xl mx-auto text-center"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold text-white mb-6 tracking-tight">
            Ready to see your data
            <br />
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              come alive?
            </span>
          </h2>
          <p className="text-lg text-slate-300 mb-10 max-w-xl mx-auto">
            Join 9,000+ SaaS teams who replaced spreadsheets and fragmented tools with one beautiful, powerful dashboard. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold px-8 py-4 rounded-xl shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-shadow cursor-pointer"
              >
                Start for free
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </Link>
            <Link href="/analytics">
              <motion.span
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white font-semibold px-8 py-4 rounded-xl hover:bg-white/20 transition-colors cursor-pointer"
              >
                Explore analytics
                <ChevronRight className="w-4 h-4" />
              </motion.span>
            </Link>
          </div>
          <p className="text-sm text-slate-400 mt-6">
            14-day free trial · No credit card · Cancel anytime
          </p>
        </motion.div>
      </section>
    </main>
  );
}