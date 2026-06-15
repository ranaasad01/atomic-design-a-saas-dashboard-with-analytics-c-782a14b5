"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { Activity, TrendingUp, Users, Clock, Eye, ArrowUpRight, ArrowDownRight, Filter } from 'lucide-react';
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const weeklySignups = [
  { label: "Week 1", value: 142, secondary: 98 },
  { label: "Week 2", value: 189, secondary: 120 },
  { label: "Week 3", value: 167, secondary: 134 },
  { label: "Week 4", value: 234, secondary: 156 },
  { label: "Week 5", value: 198, secondary: 143 },
  { label: "Week 6", value: 276, secondary: 189 },
  { label: "Week 7", value: 312, secondary: 210 },
  { label: "Week 8", value: 289, secondary: 198 },
];

const monthlySignups = [
  { label: "Jan", value: 520, secondary: 380 },
  { label: "Feb", value: 680, secondary: 490 },
  { label: "Mar", value: 740, secondary: 530 },
  { label: "Apr", value: 890, secondary: 620 },
  { label: "May", value: 1020, secondary: 740 },
  { label: "Jun", value: 960, secondary: 700 },
  { label: "Jul", value: 1180, secondary: 850 },
  { label: "Aug", value: 1340, secondary: 980 },
  { label: "Sep", value: 1210, secondary: 890 },
  { label: "Oct", value: 1450, secondary: 1060 },
  { label: "Nov", value: 1380, secondary: 1010 },
  { label: "Dec", value: 1620, secondary: 1190 },
];

const trafficSources = [
  { name: "Organic Search", value: 38, color: "#6366f1" },
  { name: "Paid Ads", value: 24, color: "#8b5cf6" },
  { name: "Referral", value: 21, color: "#a78bfa" },
  { name: "Direct", value: 17, color: "#c4b5fd" },
];

const sessionDuration = [
  { label: "Mon", value: 3.2 },
  { label: "Tue", value: 4.1 },
  { label: "Wed", value: 3.8 },
  { label: "Thu", value: 4.6 },
  { label: "Fri", value: 5.1 },
  { label: "Sat", value: 4.3 },
  { label: "Sun", value: 3.7 },
  { label: "Mon", value: 4.8 },
  { label: "Tue", value: 5.4 },
  { label: "Wed", value: 4.9 },
  { label: "Thu", value: 5.8 },
  { label: "Fri", value: 6.2 },
  { label: "Sat", value: 5.0 },
  { label: "Sun", value: 4.4 },
];

const topPages = [
  { page: "/dashboard", views: 48320, bounceRate: 18.4, avgDuration: "4m 32s" },
  { page: "/analytics", views: 32180, bounceRate: 22.1, avgDuration: "3m 58s" },
  { page: "/pricing", views: 28940, bounceRate: 41.7, avgDuration: "2m 14s" },
  { page: "/users", views: 21560, bounceRate: 15.3, avgDuration: "5m 07s" },
  { page: "/revenue", views: 19870, bounceRate: 19.8, avgDuration: "4m 45s" },
  { page: "/settings", views: 14230, bounceRate: 28.6, avgDuration: "3m 22s" },
  { page: "/sign-up", views: 11890, bounceRate: 54.2, avgDuration: "1m 48s" },
  { page: "/blog/growth-metrics", views: 9640, bounceRate: 62.3, avgDuration: "1m 31s" },
];

const statCards = [
  {
    title: "Total Sessions",
    value: "284,920",
    change: 12.4,
    changeLabel: "vs last month",
    icon: Activity,
    color: "from-indigo-500 to-indigo-600",
    bg: "bg-indigo-50",
    text: "text-indigo-600",
  },
  {
    title: "Unique Visitors",
    value: "142,380",
    change: 8.7,
    changeLabel: "vs last month",
    icon: Users,
    color: "from-violet-500 to-violet-600",
    bg: "bg-violet-50",
    text: "text-violet-600",
  },
  {
    title: "Avg. Session Duration",
    value: "4m 38s",
    change: 5.2,
    changeLabel: "vs last month",
    icon: Clock,
    color: "from-purple-500 to-purple-600",
    bg: "bg-purple-50",
    text: "text-purple-600",
  },
  {
    title: "Page Views",
    value: "1.24M",
    change: -2.1,
    changeLabel: "vs last month",
    icon: Eye,
    color: "from-fuchsia-500 to-fuchsia-600",
    bg: "bg-fuchsia-50",
    text: "text-fuchsia-600",
  },
];

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomBarTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number; name: string; color: string }>; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-sm">
      <p className="font-semibold text-slate-700 mb-1">{label}</p>
      {payload.map((entry) => (
        <p key={entry.name} style={{ color: entry.color }} className="font-medium">
          {entry.name}: <span className="text-slate-800">{(entry.value ?? 0).toLocaleString()}</span>
        </p>
      ))}
    </div>
  );
}

function CustomLineTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-sm">
      <p className="font-semibold text-slate-700 mb-1">{label}</p>
      <p className="text-indigo-600 font-medium">
        Avg Duration: <span className="text-slate-800">{(payload[0]?.value ?? 0).toFixed(1)}m</span>
      </p>
    </div>
  );
}

function CustomPieTooltip({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number }> }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-sm">
      <p className="font-semibold text-slate-700">{payload[0]?.name}</p>
      <p className="text-indigo-600 font-medium">{payload[0]?.value}%</p>
    </div>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const [signupView, setSignupView] = useState<"weekly" | "monthly">("weekly");

  const signupData = signupView === "weekly" ? weeklySignups : monthlySignups;

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Analytics</h1>
            <p className="text-sm text-slate-500 mt-0.5">Deep-dive into traffic, engagement, and growth trends.</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-200 bg-white text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors shadow-sm"
          >
            <Filter className="w-4 h-4" />
            Filter
          </motion.button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ── Stat Cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
        >
          {statCards.map((card) => {
            const Icon = card.icon;
            const isUp = card.change >= 0;
            return (
              <motion.div
                key={card.title}
                variants={fadeInUp}
                whileHover={{ y: -3, boxShadow: "0 12px 32px rgba(99,102,241,0.10)" }}
                className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm transition-shadow"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${card.text}`} />
                  </div>
                  <span
                    className={`flex items-center gap-0.5 text-xs font-semibold px-2 py-1 rounded-full ${
                      isUp ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-500"
                    }`}
                  >
                    {isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {Math.abs(card.change)}%
                  </span>
                </div>
                <p className="text-2xl font-bold text-slate-900 mb-0.5">{card.value}</p>
                <p className="text-sm text-slate-500">{card.title}</p>
                <p className="text-xs text-slate-400 mt-1">{card.changeLabel}</p>
              </motion.div>
            );
          })}
        </motion.div>

        {/* ── Bar Chart: User Signups ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-bold text-slate-900">User Signups</h2>
              <p className="text-sm text-slate-500 mt-0.5">New vs. returning user registrations over time</p>
            </div>
            <div className="flex items-center gap-1 bg-slate-100 rounded-lg p-1">
              {(["weekly", "monthly"] as const).map((v) => (
                <button
                  key={v}
                  onClick={() => setSignupView(v)}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                    signupView === v
                      ? "bg-white text-indigo-600 shadow-sm"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {v.charAt(0).toUpperCase() + v.slice(1)}
                </button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={signupData} barGap={4} barCategoryGap="28%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="label"
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
                width={40}
              />
              <Tooltip content={<CustomBarTooltip />} />
              <Legend
                wrapperStyle={{ fontSize: "12px", paddingTop: "16px" }}
                formatter={(value) => <span style={{ color: "#64748b" }}>{value}</span>}
              />
              <Bar dataKey="value" name="New Users" fill="#6366f1" radius={[6, 6, 0, 0]} />
              <Bar dataKey="secondary" name="Returning Users" fill="#c4b5fd" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* ── Pie + Line Charts Row ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Donut Chart: Traffic Sources */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
          >
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900">Traffic Sources</h2>
              <p className="text-sm text-slate-500 mt-0.5">Breakdown of where your visitors come from</p>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={trafficSources}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={95}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {trafficSources.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col gap-3 min-w-[160px]">
                {trafficSources.map((source) => (
                  <div key={source.name} className="flex items-center gap-3">
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: source.color }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-700 truncate">{source.name}</p>
                    </div>
                    <span className="text-sm font-bold text-slate-900">{source.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Line Chart: Session Duration */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
          >
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900">Session Duration</h2>
              <p className="text-sm text-slate-500 mt-0.5">Average session length (minutes) over the past 2 weeks</p>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={sessionDuration}>
                <defs>
                  <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis
                  dataKey="label"
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                  width={32}
                  domain={[0, 8]}
                  tickFormatter={(v) => `${v}m`}
                />
                <Tooltip content={<CustomLineTooltip />} />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  dot={{ fill: "#6366f1", r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: "#6366f1", strokeWidth: 2, stroke: "#fff" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* ── Top Pages Table ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Top Pages</h2>
              <p className="text-sm text-slate-500 mt-0.5">Most visited pages ranked by total views</p>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-indigo-500" />
              <span className="text-sm font-medium text-indigo-600">Last 30 days</span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Page</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Views</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Bounce Rate</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Avg. Duration</th>
                </tr>
              </thead>
              <tbody>
                {(topPages ?? []).map((row, i) => (
                  <motion.tr
                    key={row.page}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05, duration: 0.35, ease: "easeOut" }}
                    className="border-b border-slate-50 hover:bg-indigo-50/40 transition-colors group"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <span className="w-6 h-6 rounded-md bg-indigo-100 text-indigo-600 text-xs font-bold flex items-center justify-center flex-shrink-0">
                          {i + 1}
                        </span>
                        <span className="font-mono text-slate-700 group-hover:text-indigo-700 transition-colors text-sm">
                          {row.page}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-slate-800">
                      {(row.views ?? 0).toLocaleString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                          row.bounceRate < 25
                            ? "bg-emerald-50 text-emerald-700"
                            : row.bounceRate < 45
                            ? "bg-amber-50 text-amber-700"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        {(row.bounceRate ?? 0).toFixed(1)}%
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right text-slate-600 font-medium">
                      {row.avgDuration}
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between">
            <p className="text-sm text-slate-500">Showing {topPages.length} pages</p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700 transition-colors"
            >
              View all pages →
            </motion.button>
          </div>
        </motion.div>

      </div>
    </div>
  );
}