"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { TrendingUp, TrendingDown, Users, DollarSign, Activity, AlertCircle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import type { KPICard, ChartDataPoint, Transaction } from "@/lib/data";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const kpiCards: KPICard[] = [
  {
    title: "Total Revenue",
    value: "$284,520",
    change: 12.4,
    changeLabel: "vs last month",
    icon: "DollarSign",
    color: "#6366f1",
  },
  {
    title: "Active Users",
    value: "18,340",
    change: 8.1,
    changeLabel: "vs last month",
    icon: "Users",
    color: "#8b5cf6",
  },
  {
    title: "Monthly Recurring Revenue",
    value: "$52,180",
    change: 5.7,
    changeLabel: "vs last month",
    icon: "Activity",
    color: "#06b6d4",
  },
  {
    title: "Churn Rate",
    value: "2.4%",
    change: -0.6,
    changeLabel: "vs last month",
    icon: "AlertCircle",
    color: "#f43f5e",
  },
];

const sparklineData: Record<string, number[]> = {
  "Total Revenue": [210, 225, 218, 240, 255, 248, 262, 270, 265, 278, 280, 284],
  "Active Users": [14200, 14800, 15100, 15600, 15900, 16200, 16800, 17100, 17400, 17900, 18100, 18340],
  "Monthly Recurring Revenue": [44000, 45200, 45800, 46500, 47200, 47900, 48600, 49400, 50100, 50900, 51500, 52180],
  "Churn Rate": [3.8, 3.6, 3.5, 3.3, 3.2, 3.1, 3.0, 2.9, 2.8, 2.7, 2.5, 2.4],
};

const activeUsersData: ChartDataPoint[] = [
  { label: "Jan", value: 14200, secondary: 12800 },
  { label: "Feb", value: 14800, secondary: 13200 },
  { label: "Mar", value: 15100, secondary: 13600 },
  { label: "Apr", value: 15600, secondary: 14100 },
  { label: "May", value: 15900, secondary: 14400 },
  { label: "Jun", value: 16200, secondary: 14700 },
  { label: "Jul", value: 16800, secondary: 15200 },
  { label: "Aug", value: 17100, secondary: 15500 },
  { label: "Sep", value: 17400, secondary: 15800 },
  { label: "Oct", value: 17900, secondary: 16200 },
  { label: "Nov", value: 18100, secondary: 16500 },
  { label: "Dec", value: 18340, secondary: 16800 },
];

const mrrData: ChartDataPoint[] = [
  { label: "Jan", value: 44000, secondary: 38000 },
  { label: "Feb", value: 45200, secondary: 39100 },
  { label: "Mar", value: 45800, secondary: 39800 },
  { label: "Apr", value: 46500, secondary: 40200 },
  { label: "May", value: 47200, secondary: 41000 },
  { label: "Jun", value: 47900, secondary: 41800 },
  { label: "Jul", value: 48600, secondary: 42500 },
  { label: "Aug", value: 49400, secondary: 43100 },
  { label: "Sep", value: 50100, secondary: 43900 },
  { label: "Oct", value: 50900, secondary: 44600 },
  { label: "Nov", value: 51500, secondary: 45200 },
  { label: "Dec", value: 52180, secondary: 46000 },
];

const recentTransactions: Transaction[] = [
  {
    id: "TXN-001",
    customer: "Acme Corp",
    email: "billing@acme.com",
    amount: 1200,
    status: "paid",
    date: "2024-12-18",
    plan: "Enterprise",
  },
  {
    id: "TXN-002",
    customer: "Nova Labs",
    email: "finance@novalabs.io",
    amount: 299,
    status: "paid",
    date: "2024-12-17",
    plan: "Pro",
  },
  {
    id: "TXN-003",
    customer: "Bright Studio",
    email: "hello@brightstudio.co",
    amount: 299,
    status: "pending",
    date: "2024-12-17",
    plan: "Pro",
  },
  {
    id: "TXN-004",
    customer: "Orbit Systems",
    email: "ops@orbitsys.com",
    amount: 1200,
    status: "failed",
    date: "2024-12-16",
    plan: "Enterprise",
  },
  {
    id: "TXN-005",
    customer: "Maple Digital",
    email: "accounts@mapledigital.ca",
    amount: 49,
    status: "paid",
    date: "2024-12-15",
    plan: "Free",
  },
];

// ─── Sparkline Component ──────────────────────────────────────────────────────

function Sparkline({ data, color }: { data: number[]; color: string }) {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const width = 80;
  const height = 32;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * width;
      const y = height - ((v - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.85"
      />
      <polyline
        points={`0,${height} ${points} ${width},${height}`}
        fill={color}
        opacity="0.12"
        strokeWidth="0"
      />
    </svg>
  );
}

// ─── KPI Card Component ───────────────────────────────────────────────────────

const iconMap: Record<string, React.ReactNode> = {
  DollarSign: <DollarSign className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
  Activity: <Activity className="w-5 h-5" />,
  AlertCircle: <AlertCircle className="w-5 h-5" />,
};

function KPICardWidget({ card }: { card: KPICard }) {
  const isPositive = card.change >= 0;
  const isChurn = card.title === "Churn Rate";
  const isGood = isChurn ? !isPositive : isPositive;
  const sparkData = sparklineData[card.title] ?? [0];

  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -4, boxShadow: "0 20px 40px -12px rgba(99,102,241,0.18)" }}
      transition={{ duration: 0.25 }}
      className="bg-white rounded-2xl border border-slate-200/80 p-5 flex flex-col gap-4 shadow-sm cursor-default"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-slate-400 mb-1">
            {card.title}
          </p>
          <p className="text-2xl font-bold text-slate-900 tracking-tight">
            {card.value}
          </p>
        </div>
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-md"
          style={{ background: `linear-gradient(135deg, ${card.color}cc, ${card.color})` }}
        >
          {iconMap[card.icon] ?? <Activity className="w-5 h-5" />}
        </div>
      </div>

      <div className="flex items-end justify-between">
        <div className="flex items-center gap-1.5">
          <span
            className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-0.5 rounded-full ${
              isGood
                ? "bg-emerald-50 text-emerald-600"
                : "bg-rose-50 text-rose-600"
            }`}
          >
            {isPositive ? (
              <ArrowUpRight className="w-3 h-3" />
            ) : (
              <ArrowDownRight className="w-3 h-3" />
            )}
            {Math.abs(card.change)}%
          </span>
          <span className="text-xs text-slate-400">{card.changeLabel}</span>
        </div>
        <Sparkline data={sparkData} color={card.color} />
      </div>
    </motion.div>
  );
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({
  active,
  payload,
  label,
  prefix = "",
  suffix = "",
}: {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
  prefix?: string;
  suffix?: string;
}) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-xl px-4 py-3 text-sm">
      <p className="font-semibold text-slate-700 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full inline-block"
            style={{ background: entry.color }}
          />
          <span className="text-slate-500 capitalize">{entry.name}:</span>
          <span className="font-bold text-slate-800">
            {prefix}
            {(entry.value ?? 0).toLocaleString()}
            {suffix}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Status Badge ─────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: Transaction["status"] }) {
  const styles: Record<Transaction["status"], string> = {
    paid: "bg-emerald-50 text-emerald-700 border-emerald-200",
    pending: "bg-amber-50 text-amber-700 border-amber-200",
    failed: "bg-rose-50 text-rose-700 border-rose-200",
  };
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${styles[status]}`}
    >
      {status}
    </span>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const [activeChart, setActiveChart] = useState<"users" | "mrr">("users");

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="fixed top-0 left-0 h-full w-60 bg-[#1e1b4b] flex flex-col z-40 shadow-2xl">
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-6 py-5 border-b border-white/10">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center shadow">
            <Activity className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white text-base tracking-tight">Pulse Analytics</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-6 space-y-1">
          {[
            { label: "Overview", icon: <Activity className="w-4 h-4" />, active: true },
            { label: "Analytics", icon: <TrendingUp className="w-4 h-4" />, active: false },
            { label: "Users", icon: <Users className="w-4 h-4" />, active: false },
            { label: "Revenue", icon: <DollarSign className="w-4 h-4" />, active: false },
            { label: "Settings", icon: <AlertCircle className="w-4 h-4" />, active: false },
          ].map((item) => (
            <motion.div
              key={item.label}
              whileHover={{ x: 4 }}
              transition={{ duration: 0.18 }}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium cursor-pointer transition-colors ${
                item.active
                  ? "bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
                  : "text-slate-400 hover:text-white hover:bg-white/8"
              }`}
            >
              {item.icon}
              {item.label}
            </motion.div>
          ))}
        </nav>

        {/* User */}
        <div className="px-4 py-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">Jane Doe</p>
              <p className="text-xs text-slate-400 truncate">Admin</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-60 px-8 py-8">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Welcome back, Jane. Here&apos;s what&apos;s happening with Pulse Analytics today.
          </p>
        </motion.div>

        {/* KPI Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8"
        >
          {kpiCards.map((card) => (
            <KPICardWidget key={card.title} card={card} />
          ))}
        </motion.div>

        {/* Chart Section */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 mb-8"
        >
          {/* Chart toggle */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {activeChart === "users" ? "Active Users Trend" : "MRR Growth"}
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {activeChart === "users"
                  ? "New vs returning active users over 12 months"
                  : "Monthly recurring revenue vs prior year — 12 months"}
              </p>
            </div>
            <div className="flex items-center gap-2 bg-slate-100 rounded-xl p-1">
              {(["users", "mrr"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveChart(tab)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeChart === tab
                      ? "bg-white text-indigo-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {tab === "users" ? "Active Users" : "MRR"}
                </button>
              ))}
            </div>
          </div>

          <ResponsiveContainer width="100%" height={280}>
            {activeChart === "users" ? (
              <AreaChart data={activeUsersData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="gradNew" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gradReturn" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                <Area type="monotone" dataKey="value" name="New Users" stroke="#6366f1" strokeWidth={2.5} fill="url(#gradNew)" dot={false} activeDot={{ r: 5, fill: "#6366f1" }} />
                <Area type="monotone" dataKey="secondary" name="Returning" stroke="#8b5cf6" strokeWidth={2} fill="url(#gradReturn)" dot={false} activeDot={{ r: 4, fill: "#8b5cf6" }} />
              </AreaChart>
            ) : (
              <LineChart data={mrrData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                <Tooltip content={<CustomTooltip prefix="$" />} />
                <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12 }} />
                <Line type="monotone" dataKey="value" name="This Year" stroke="#6366f1" strokeWidth={2.5} dot={false} activeDot={{ r: 5, fill: "#6366f1" }} />
                <Line type="monotone" dataKey="secondary" name="Last Year" stroke="#06b6d4" strokeWidth={2} strokeDasharray="5 4" dot={false} activeDot={{ r: 4, fill: "#06b6d4" }} />
              </LineChart>
            )}
          </ResponsiveContainer>
        </motion.div>

        {/* Bottom row: Transactions + Mini Stats */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Transactions Table */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="xl:col-span-2 bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div>
                <h2 className="text-base font-bold text-slate-900">Recent Transactions</h2>
                <p className="text-xs text-slate-400 mt-0.5">Last 5 billing events</p>
              </div>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 px-3 py-1.5 rounded-lg hover:bg-indigo-50 transition-colors"
              >
                View all →
              </motion.button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50/70">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Customer</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Plan</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Amount</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {(recentTransactions ?? []).map((tx, i) => (
                    <motion.tr
                      key={tx.id}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07, duration: 0.35 }}
                      className="hover:bg-slate-50/60 transition-colors"
                    >
                      <td className="px-6 py-3.5">
                        <div>
                          <p className="font-semibold text-slate-800">{tx.customer}</p>
                          <p className="text-xs text-slate-400">{tx.email}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                          {tx.plan}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-slate-800">
                        ${(tx.amount ?? 0).toLocaleString()}
                      </td>
                      <td className="px-4 py-3.5">
                        <StatusBadge status={tx.status} />
                      </td>
                      <td className="px-4 py-3.5 text-xs text-slate-400">{tx.date}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Quick Stats Panel */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="flex flex-col gap-4"
          >
            {/* Plan Distribution */}
            <motion.div
              variants={scaleIn}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5"
            >
              <h3 className="text-sm font-bold text-slate-900 mb-4">Plan Distribution</h3>
              <div className="space-y-3">
                {[
                  { label: "Enterprise", count: 142, pct: 12, color: "#6366f1" },
                  { label: "Pro", count: 834, pct: 45, color: "#8b5cf6" },
                  { label: "Free", count: 802, pct: 43, color: "#e2e8f0" },
                ].map((plan) => (
                  <div key={plan.label}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="font-medium text-slate-600">{plan.label}</span>
                      <span className="text-slate-400">{plan.count} users</span>
                    </div>
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${plan.pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                        className="h-full rounded-full"
                        style={{ background: plan.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Top Metrics */}
            <motion.div
              variants={scaleIn}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5"
            >
              <h3 className="text-sm font-bold text-slate-900 mb-4">Key Metrics</h3>
              <div className="space-y-3">
                {[
                  { label: "Avg. Revenue / User", value: "$15.52", trend: "up" },
                  { label: "Trial Conversion", value: "34.8%", trend: "up" },
                  { label: "Support Tickets", value: "23 open", trend: "down" },
                  { label: "NPS Score", value: "72", trend: "up" },
                ].map((metric) => (
                  <div key={metric.label} className="flex items-center justify-between py-1 border-b border-slate-50 last:border-0">
                    <span className="text-xs text-slate-500">{metric.label}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-bold text-slate-800">{metric.value}</span>
                      {metric.trend === "up" ? (
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
                      ) : (
                        <TrendingDown className="w-3.5 h-3.5 text-rose-500" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* CTA */}
            <motion.div
              variants={scaleIn}
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl p-5 text-white shadow-lg cursor-pointer"
            >
              <h3 className="text-sm font-bold mb-1">Upgrade to Enterprise</h3>
              <p className="text-xs text-indigo-200 mb-3 leading-relaxed">
                Unlock advanced analytics, custom reports, and dedicated support.
              </p>
              <button className="w-full bg-white/20 hover:bg-white/30 text-white text-xs font-semibold py-2 rounded-lg transition-colors">
                Learn More →
              </button>
            </motion.div>
          </motion.div>
        </div>
      </main>
    </div>
  );
}