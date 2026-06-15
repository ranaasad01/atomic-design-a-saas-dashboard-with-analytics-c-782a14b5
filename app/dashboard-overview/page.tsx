"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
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
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, Star, ArrowUpRight, ArrowDownRight, MoreHorizontal, Download, Filter, Bell, Settings, Search, ChevronRight, Layout, Eye, AlertCircle, Check, Clock } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";
import { APP_NAME } from "@/lib/data";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const kpiCards = [
  {
    id: "mrr",
    title: "Monthly Revenue",
    value: "$48,295",
    rawValue: 48295,
    change: 12.4,
    changeLabel: "vs last month",
    icon: DollarSign,
    color: "indigo",
    gradient: "from-indigo-500 to-indigo-600",
    bg: "bg-indigo-50",
    text: "text-indigo-600",
  },
  {
    id: "users",
    title: "Active Users",
    value: "3,842",
    rawValue: 3842,
    change: 8.1,
    changeLabel: "vs last month",
    icon: Users,
    color: "violet",
    gradient: "from-violet-500 to-violet-600",
    bg: "bg-violet-50",
    text: "text-violet-600",
  },
  {
    id: "churn",
    title: "Churn Rate",
    value: "2.3%",
    rawValue: 2.3,
    change: -0.4,
    changeLabel: "vs last month",
    icon: Activity,
    color: "emerald",
    gradient: "from-emerald-500 to-emerald-600",
    bg: "bg-emerald-50",
    text: "text-emerald-600",
  },
  {
    id: "arpu",
    title: "Avg. Revenue / User",
    value: "$12.57",
    rawValue: 12.57,
    change: 3.9,
    changeLabel: "vs last month",
    icon: Star,
    color: "amber",
    gradient: "from-amber-500 to-amber-600",
    bg: "bg-amber-50",
    text: "text-amber-600",
  },
];

const revenueData = [
  { label: "Jan", value: 28400, secondary: 21000 },
  { label: "Feb", value: 32100, secondary: 24500 },
  { label: "Mar", value: 29800, secondary: 22300 },
  { label: "Apr", value: 35600, secondary: 27800 },
  { label: "May", value: 38200, secondary: 29100 },
  { label: "Jun", value: 41500, secondary: 31400 },
  { label: "Jul", value: 39800, secondary: 30200 },
  { label: "Aug", value: 44300, secondary: 33600 },
  { label: "Sep", value: 46100, secondary: 35000 },
  { label: "Oct", value: 43700, secondary: 33200 },
  { label: "Nov", value: 47900, secondary: 36500 },
  { label: "Dec", value: 48295, secondary: 37800 },
];

const userGrowthData = [
  { label: "Jan", value: 1200 },
  { label: "Feb", value: 1480 },
  { label: "Mar", value: 1750 },
  { label: "Apr", value: 2100 },
  { label: "May", value: 2430 },
  { label: "Jun", value: 2780 },
  { label: "Jul", value: 2950 },
  { label: "Aug", value: 3210 },
  { label: "Sep", value: 3490 },
  { label: "Oct", value: 3620 },
  { label: "Nov", value: 3740 },
  { label: "Dec", value: 3842 },
];

const planDistribution = [
  { name: "Free", value: 1840, color: "#e2e8f0" },
  { name: "Pro", value: 1420, color: "#6366f1" },
  { name: "Enterprise", value: 582, color: "#8b5cf6" },
];

const transactions = [
  {
    id: "txn_001",
    customer: "Acme Corp",
    email: "billing@acme.com",
    amount: 2400,
    status: "paid" as const,
    date: "Dec 18, 2024",
    plan: "Enterprise",
  },
  {
    id: "txn_002",
    customer: "Nova Labs",
    email: "finance@novalabs.io",
    amount: 149,
    status: "paid" as const,
    date: "Dec 17, 2024",
    plan: "Pro",
  },
  {
    id: "txn_003",
    customer: "Bright Studio",
    email: "hello@brightstudio.co",
    amount: 149,
    status: "pending" as const,
    date: "Dec 17, 2024",
    plan: "Pro",
  },
  {
    id: "txn_004",
    customer: "Vertex Systems",
    email: "ops@vertexsys.com",
    amount: 2400,
    status: "paid" as const,
    date: "Dec 16, 2024",
    plan: "Enterprise",
  },
  {
    id: "txn_005",
    customer: "Pixel Works",
    email: "team@pixelworks.design",
    amount: 149,
    status: "failed" as const,
    date: "Dec 15, 2024",
    plan: "Pro",
  },
  {
    id: "txn_006",
    customer: "Orbit Cloud",
    email: "billing@orbitcloud.dev",
    amount: 2400,
    status: "paid" as const,
    date: "Dec 14, 2024",
    plan: "Enterprise",
  },
];

const topPages = [
  { page: "/dashboard", views: 14820, change: 5.2 },
  { page: "/analytics", views: 9340, change: 12.8 },
  { page: "/users", views: 7210, change: -2.1 },
  { page: "/revenue", views: 6540, change: 8.4 },
  { page: "/settings", views: 3120, change: 1.7 },
];

const recentActivity = [
  {
    id: "act_1",
    type: "new_user",
    message: "Sarah Chen signed up for Pro",
    time: "2 min ago",
    icon: Users,
    color: "text-indigo-500",
    bg: "bg-indigo-50",
  },
  {
    id: "act_2",
    type: "payment",
    message: "Acme Corp renewed Enterprise plan",
    time: "18 min ago",
    icon: DollarSign,
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
  {
    id: "act_3",
    type: "alert",
    message: "Pixel Works payment failed — retry scheduled",
    time: "1 hr ago",
    icon: AlertCircle,
    color: "text-red-500",
    bg: "bg-red-50",
  },
  {
    id: "act_4",
    type: "upgrade",
    message: "Nova Labs upgraded from Free to Pro",
    time: "3 hr ago",
    icon: TrendingUp,
    color: "text-violet-500",
    bg: "bg-violet-50",
  },
  {
    id: "act_5",
    type: "milestone",
    message: "Monthly revenue crossed $48K milestone",
    time: "5 hr ago",
    icon: Star,
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: "paid" | "pending" | "failed" }) {
  const map = {
    paid: {
      label: "Paid",
      cls: "bg-emerald-50 text-emerald-700 border border-emerald-200",
      icon: Check,
    },
    pending: {
      label: "Pending",
      cls: "bg-amber-50 text-amber-700 border border-amber-200",
      icon: Clock,
    },
    failed: {
      label: "Failed",
      cls: "bg-red-50 text-red-700 border border-red-200",
      icon: AlertCircle,
    },
  };
  const { label, cls, icon: Icon } = map[status];
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${cls}`}
    >
      <Icon className="w-3 h-3" />
      {label}
    </span>
  );
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-sm">
      <p className="font-semibold text-slate-700 mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color }} className="text-xs">
          {entry.name === "value" ? "Revenue" : "Expenses"}: $
          {(entry.value ?? 0).toLocaleString()}
        </p>
      ))}
    </div>
  );
}

function UserTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ value: number }>;
  label?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-sm">
      <p className="font-semibold text-slate-700 mb-1">{label}</p>
      <p className="text-indigo-600 text-xs">
        Users: {(payload[0]?.value ?? 0).toLocaleString()}
      </p>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function DashboardOverviewPage() {
  const [activeRange, setActiveRange] = useState<"7d" | "30d" | "90d" | "1y">(
    "1y"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const filteredTransactions = (transactions ?? []).filter(
    (tx) =>
      tx.customer?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.plan?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Sidebar ── */}
      <aside className="fixed left-0 top-0 h-full w-64 bg-[#1e1b4b] flex flex-col z-40 shadow-xl hidden lg:flex">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-6 py-5 border-b border-white/10">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center shadow">
            <Activity className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white text-lg tracking-tight">
            {APP_NAME}
          </span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
          {[
            { label: "Overview", href: "/dashboard-overview", icon: Layout, active: true },
            { label: "Analytics", href: "/analytics", icon: Activity, active: false },
            { label: "Users", href: "/users", icon: Users, active: false },
            { label: "Revenue", href: "/revenue", icon: DollarSign, active: false },
            { label: "Settings", href: "/settings", icon: Settings, active: false },
          ].map((item) => (
            <Link key={item.href} href={item.href}>
              <motion.div
                whileHover={{ x: 4 }}
                whileTap={{ scale: 0.97 }}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  item.active
                    ? "bg-indigo-500/20 text-white border border-indigo-400/30"
                    : "text-slate-400 hover:text-white hover:bg-white/10"
                }`}
              >
                <item.icon className="w-4 h-4 flex-shrink-0" />
                {item.label}
                {item.active && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-indigo-400" />
                )}
              </motion.div>
            </Link>
          ))}
        </nav>

        {/* User */}
        <div className="px-4 py-4 border-t border-white/10">
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/10 transition-colors cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
              JD
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">
                Jamie Doe
              </p>
              <p className="text-xs text-slate-400 truncate">Admin</p>
            </div>
            <Settings className="w-4 h-4 text-slate-400 ml-auto flex-shrink-0" />
          </div>
        </div>
      </aside>

      {/* ── Main content ── */}
      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-slate-200 px-6 py-3 flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold text-slate-900 leading-tight">
              Dashboard Overview
            </h1>
            <p className="text-xs text-slate-500">
              Welcome back, Jamie — here's what's happening today.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative hidden sm:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search transactions…"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2 text-sm bg-slate-100 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 w-52 transition"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative p-2 rounded-lg text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full" />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg shadow-sm transition-colors"
            >
              <Download className="w-4 h-4" />
              <span className="hidden sm:inline">Export</span>
            </motion.button>
          </div>
        </header>

        <main className="px-4 sm:px-6 py-8 space-y-8 max-w-[1400px] mx-auto">
          {/* ── KPI Cards ── */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
          >
            {kpiCards.map((card) => (
              <motion.div
                key={card.id}
                variants={scaleIn}
                whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(99,102,241,0.12)" }}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm cursor-default"
              >
                <div className="flex items-start justify-between mb-4">
                  <div
                    className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}
                  >
                    <card.icon className={`w-5 h-5 ${card.text}`} />
                  </div>
                  <span
                    className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                      card.change >= 0
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {card.change >= 0 ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    {Math.abs(card.change)}%
                  </span>
                </div>
                <p className="text-2xl font-bold text-slate-900 mb-0.5">
                  {card.value}
                </p>
                <p className="text-sm text-slate-500">{card.title}</p>
                <p className="text-xs text-slate-400 mt-1">{card.changeLabel}</p>
              </motion.div>
            ))}
          </motion.div>

          {/* ── Revenue Chart + Plan Distribution ── */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Revenue Area Chart */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Revenue Overview
                  </h2>
                  <p className="text-sm text-slate-500">
                    Revenue vs. expenses over time
                  </p>
                </div>
                <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
                  {(["7d", "30d", "90d", "1y"] as const).map((r) => (
                    <button
                      key={r}
                      onClick={() => setActiveRange(r)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                        activeRange === r
                          ? "bg-white text-indigo-600 shadow-sm"
                          : "text-slate-500 hover:text-slate-700"
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <ResponsiveContainer width="100%" height={260}>
                <AreaChart
                  data={revenueData}
                  margin={{ top: 4, right: 4, left: -16, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.18} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.12} />
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="secondary"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    fill="url(#expGrad)"
                    dot={false}
                  />
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#6366f1"
                    strokeWidth={2.5}
                    fill="url(#revGrad)"
                    dot={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
              <div className="flex items-center gap-5 mt-4">
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span className="w-3 h-0.5 bg-indigo-500 rounded-full inline-block" />
                  Revenue
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <span className="w-3 h-0.5 bg-violet-500 rounded-full inline-block" />
                  Expenses
                </span>
              </div>
            </motion.div>

            {/* Plan Distribution Pie */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col"
            >
              <h2 className="text-base font-semibold text-slate-900 mb-1">
                Plan Distribution
              </h2>
              <p className="text-sm text-slate-500 mb-4">
                Users by subscription tier
              </p>
              <div className="flex-1 flex items-center justify-center">
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={planDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {planDistribution.map((entry) => (
                        <Cell key={entry.name} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => [
                        value.toLocaleString(),
                        "Users",
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2.5 mt-2">
                {planDistribution.map((item) => (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-sm text-slate-600">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-slate-900">
                        {item.value.toLocaleString()}
                      </span>
                      <span className="text-xs text-slate-400">
                        {((item.value / 3842) * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── User Growth Bar Chart + Top Pages ── */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* User Growth */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    User Growth
                  </h2>
                  <p className="text-sm text-slate-500">
                    Cumulative active users this year
                  </p>
                </div>
                <span className="flex items-center gap-1 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                  <TrendingUp className="w-3 h-3" />
                  +220% YoY
                </span>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart
                  data={userGrowthData}
                  margin={{ top: 4, right: 4, left: -16, bottom: 0 }}
                  barSize={22}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "#94a3b8" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `${(v / 1000).toFixed(1)}k`}
                  />
                  <Tooltip content={<UserTooltip />} />
                  <Bar dataKey="value" fill="#6366f1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </motion.div>

            {/* Top Pages */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Top Pages
                  </h2>
                  <p className="text-sm text-slate-500">By page views this month</p>
                </div>
                <Eye className="w-4 h-4 text-slate-400" />
              </div>
              <div className="space-y-4">
                {topPages.map((page, i) => (
                  <motion.div
                    key={page.page}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.4, ease: "easeOut" }}
                    className="flex items-center gap-3"
                  >
                    <span className="text-xs font-bold text-slate-400 w-4 text-right flex-shrink-0">
                      {i + 1}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-700 truncate">
                        {page.page}
                      </p>
                      <div className="mt-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{
                            width: `${((page.views / 14820) * 100).toFixed(0)}%`,
                          }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.2 + i * 0.07, duration: 0.6, ease: "easeOut" }}
                          className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
                        />
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-sm font-semibold text-slate-900">
                        {page.views.toLocaleString()}
                      </p>
                      <p
                        className={`text-xs font-medium ${
                          page.change >= 0 ? "text-emerald-600" : "text-red-500"
                        }`}
                      >
                        {page.change >= 0 ? "+" : ""}
                        {page.change}%
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* ── Transactions Table + Activity Feed ── */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            {/* Transactions */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Recent Transactions
                  </h2>
                  <p className="text-sm text-slate-500">
                    Latest billing activity across all plans
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors"
                  >
                    <Filter className="w-3.5 h-3.5" />
                    Filter
                  </motion.button>
                  <Link href="/revenue">
                    <motion.span
                      whileHover={{ scale: 1.04 }}
                      className="flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700 cursor-pointer"
                    >
                      View all
                      <ChevronRight className="w-3.5 h-3.5" />
                    </motion.span>
                  </Link>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-100">
                      <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Customer
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden sm:table-cell">
                        Plan
                      </th>
                      <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">
                        Date
                      </th>
                      <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3" />
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {(filteredTransactions ?? []).map((tx, i) => (
                      <motion.tr
                        key={tx.id}
                        initial={{ opacity: 0, y: 8 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05, duration: 0.35 }}
                        className="hover:bg-slate-50/70 transition-colors"
                      >
                        <td className="px-6 py-3.5">
                          <div>
                            <p className="font-medium text-slate-900">
                              {tx.customer ?? "—"}
                            </p>
                            <p className="text-xs text-slate-400">{tx.email ?? ""}</p>
                          </div>
                        </td>
                        <td className="px-4 py-3.5 hidden sm:table-cell">
                          <span
                            className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                              tx.plan === "Enterprise"
                                ? "bg-violet-50 text-violet-700"
                                : tx.plan === "Pro"
                                ? "bg-indigo-50 text-indigo-700"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {tx.plan ?? "—"}
                          </span>
                        </td>
                        <td className="px-4 py-3.5 text-slate-500 hidden md:table-cell">
                          {tx.date ?? "—"}
                        </td>
                        <td className="px-4 py-3.5 text-right font-semibold text-slate-900">
                          ${(tx.amount ?? 0).toLocaleString()}
                        </td>
                        <td className="px-4 py-3.5 text-center">
                          <StatusBadge status={tx.status} />
                        </td>
                        <td className="px-4 py-3.5">
                          <button className="p-1 rounded-md text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors">
                            <MoreHorizontal className="w-4 h-4" />
                          </button>
                        </td>
                      </motion.tr>
                    ))}
                    {filteredTransactions.length === 0 && (
                      <tr>
                        <td
                          colSpan={6}
                          className="px-6 py-10 text-center text-sm text-slate-400"
                        >
                          No transactions match your search.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </motion.div>

            {/* Activity Feed */}
            <motion.div
              variants={fadeInUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
            >
              <div className="flex items-center justify-between mb-5">
                <div>
                  <h2 className="text-base font-semibold text-slate-900">
                    Recent Activity
                  </h2>
                  <p className="text-sm text-slate-500">Live event stream</p>
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="text-xs text-indigo-600 font-medium hover:text-indigo-700"
                >
                  View all
                </motion.button>
              </div>
              <div className="space-y-4">
                {recentActivity.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4, ease: "easeOut" }}
                    className="flex items-start gap-3"
                  >
                    <div
                      className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0 mt-0.5`}
                    >
                      <item.icon className={`w-4 h-4 ${item.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-700 leading-snug">
                        {item.message}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">{item.time}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Quick stats */}
              <div className="mt-6 pt-5 border-t border-slate-100 grid grid-cols-2 gap-3">
                <div className="bg-indigo-50 rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-indigo-700">98.7%</p>
                  <p className="text-xs text-indigo-500 mt-0.5">Uptime SLA</p>
                </div>
                <div className="bg-emerald-50 rounded-xl p-3 text-center">
                  <p className="text-lg font-bold text-emerald-700">4.9ms</p>
                  <p className="text-xs text-emerald-500 mt-0.5">Avg. Latency</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── Footer spacer ── */}
          <div className="h-6" />
        </main>
      </div>
    </div>
  );
}