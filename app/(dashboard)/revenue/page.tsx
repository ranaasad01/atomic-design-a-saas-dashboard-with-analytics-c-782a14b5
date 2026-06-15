"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { TrendingUp, TrendingDown, DollarSign, Users, BarChart2, Star, ChevronLeft, ChevronRight, ArrowUpDown } from 'lucide-react';
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const kpiCards = [
  {
    title: "Gross Revenue",
    value: "$284,520",
    rawValue: 284520,
    change: 18.4,
    changeLabel: "vs last month",
    icon: "DollarSign",
    color: "from-indigo-500 to-violet-600",
    bg: "bg-indigo-50",
    text: "text-indigo-600",
  },
  {
    title: "Net Revenue",
    value: "$241,842",
    rawValue: 241842,
    change: 14.2,
    changeLabel: "vs last month",
    icon: "TrendingUp",
    color: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    text: "text-emerald-600",
  },
  {
    title: "Annual Recurring Revenue",
    value: "$2.9M",
    rawValue: 2900000,
    change: 22.7,
    changeLabel: "vs last year",
    icon: "BarChart2",
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    text: "text-violet-600",
  },
  {
    title: "Avg. Revenue per User",
    value: "$148.30",
    rawValue: 148.3,
    change: -3.1,
    changeLabel: "vs last month",
    icon: "Users",
    color: "from-rose-500 to-pink-600",
    bg: "bg-rose-50",
    text: "text-rose-600",
  },
];

const monthlyRevenueData = [
  { label: "Jan", revenue: 182000, target: 175000 },
  { label: "Feb", revenue: 196000, target: 185000 },
  { label: "Mar", revenue: 210000, target: 195000 },
  { label: "Apr", revenue: 198000, target: 205000 },
  { label: "May", revenue: 224000, target: 215000 },
  { label: "Jun", revenue: 238000, target: 225000 },
  { label: "Jul", revenue: 251000, target: 240000 },
  { label: "Aug", revenue: 244000, target: 250000 },
  { label: "Sep", revenue: 267000, target: 260000 },
  { label: "Oct", revenue: 259000, target: 270000 },
  { label: "Nov", revenue: 278000, target: 275000 },
  { label: "Dec", revenue: 284520, target: 285000 },
];

const planDonutData = [
  { name: "Starter", value: 42800, color: "#a5b4fc" },
  { name: "Pro", value: 118600, color: "#6366f1" },
  { name: "Enterprise", value: 123120, color: "#4338ca" },
];

const allTransactions = [
  { id: "TXN-8821", customer: "Acme Corp", email: "billing@acme.com", plan: "Enterprise", amount: 2400, status: "paid", date: "2024-12-14" },
  { id: "TXN-8820", customer: "Nova Labs", email: "finance@novalabs.io", plan: "Pro", amount: 149, status: "paid", date: "2024-12-14" },
  { id: "TXN-8819", customer: "Bright Minds", email: "admin@brightminds.co", plan: "Pro", amount: 149, status: "pending", date: "2024-12-13" },
  { id: "TXN-8818", customer: "Skyline Tech", email: "ops@skylinetech.com", plan: "Enterprise", amount: 2400, status: "paid", date: "2024-12-13" },
  { id: "TXN-8817", customer: "Pixel Studio", email: "hello@pixelstudio.io", plan: "Starter", amount: 29, status: "paid", date: "2024-12-12" },
  { id: "TXN-8816", customer: "DataFlow Inc", email: "billing@dataflow.com", plan: "Pro", amount: 149, status: "failed", date: "2024-12-12" },
  { id: "TXN-8815", customer: "Orbit Systems", email: "accounts@orbitsys.net", plan: "Enterprise", amount: 2400, status: "paid", date: "2024-12-11" },
  { id: "TXN-8814", customer: "Greenwave Co", email: "pay@greenwave.co", plan: "Starter", amount: 29, status: "paid", date: "2024-12-11" },
  { id: "TXN-8813", customer: "Apex Digital", email: "billing@apexdigital.com", plan: "Pro", amount: 149, status: "pending", date: "2024-12-10" },
  { id: "TXN-8812", customer: "Luminary AI", email: "finance@luminary.ai", plan: "Enterprise", amount: 2400, status: "paid", date: "2024-12-10" },
  { id: "TXN-8811", customer: "Cascade SaaS", email: "ops@cascadesaas.com", plan: "Pro", amount: 149, status: "paid", date: "2024-12-09" },
  { id: "TXN-8810", customer: "Ironclad HQ", email: "billing@ironclad.io", plan: "Starter", amount: 29, status: "paid", date: "2024-12-09" },
  { id: "TXN-8809", customer: "Vortex Media", email: "accounts@vortexmedia.tv", plan: "Pro", amount: 149, status: "failed", date: "2024-12-08" },
  { id: "TXN-8808", customer: "Zenith Cloud", email: "pay@zenithcloud.com", plan: "Enterprise", amount: 2400, status: "paid", date: "2024-12-08" },
  { id: "TXN-8807", customer: "Mosaic Labs", email: "billing@mosaiclabs.io", plan: "Starter", amount: 29, status: "paid", date: "2024-12-07" },
  { id: "TXN-8806", customer: "Prism Works", email: "finance@prismworks.co", plan: "Pro", amount: 149, status: "paid", date: "2024-12-07" },
  { id: "TXN-8805", customer: "Ember Tech", email: "ops@embertech.dev", plan: "Starter", amount: 29, status: "pending", date: "2024-12-06" },
  { id: "TXN-8804", customer: "Solaris Inc", email: "billing@solaris.io", plan: "Enterprise", amount: 2400, status: "paid", date: "2024-12-06" },
  { id: "TXN-8803", customer: "Quasar Digital", email: "accounts@quasar.digital", plan: "Pro", amount: 149, status: "paid", date: "2024-12-05" },
  { id: "TXN-8802", customer: "Titan Ventures", email: "pay@titanventures.vc", plan: "Enterprise", amount: 2400, status: "paid", date: "2024-12-05" },
];

const PAGE_SIZE = 8;

const iconMap: Record<string, React.ReactNode> = {
  DollarSign: <DollarSign className="w-5 h-5" />,
  TrendingUp: <TrendingUp className="w-5 h-5" />,
  BarChart2: <BarChart2 className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
};

const statusStyles: Record<string, string> = {
  paid: "bg-emerald-100 text-emerald-700 border border-emerald-200",
  pending: "bg-amber-100 text-amber-700 border border-amber-200",
  failed: "bg-rose-100 text-rose-700 border border-rose-200",
};

function formatCurrency(val: number): string {
  return "$" + (val ?? 0).toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 0 });
}

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-sm">
      <p className="font-semibold text-slate-700 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: entry.color }} />
          <span className="text-slate-500 capitalize">{entry.name}:</span>
          <span className="font-medium text-slate-800">{formatCurrency(entry.value ?? 0)}</span>
        </div>
      ))}
    </div>
  );
}

function DonutTooltip({ active, payload }: { active?: boolean; payload?: Array<{ name: string; value: number }> }) {
  if (!active || !payload || payload.length === 0) return null;
  const item = payload[0];
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg p-3 text-sm">
      <p className="font-semibold text-slate-700">{item?.name ?? ""}</p>
      <p className="text-slate-500 mt-0.5">{formatCurrency(item?.value ?? 0)}</p>
    </div>
  );
}

// ─── Page Component ───────────────────────────────────────────────────────────

export default function RevenuePage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<string>("all");

  const filtered = (allTransactions ?? []).filter((tx) =>
    statusFilter === "all" ? true : tx.status === statusFilter
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginated = filtered.slice((safeCurrentPage - 1) * PAGE_SIZE, safeCurrentPage * PAGE_SIZE);

  const totalDonut = planDonutData.reduce((sum, d) => sum + (d.value ?? 0), 0);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* ── Page Header ── */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
          >
            <motion.div variants={fadeInUp}>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Revenue</h1>
              <p className="text-slate-500 text-sm mt-1">Track your earnings, recurring revenue, and transaction history.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex items-center gap-3">
              <select
                value={statusFilter}
                onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
                className="text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                <option value="all">All Statuses</option>
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-medium rounded-lg shadow-sm hover:shadow-md transition-shadow"
              >
                <Star className="w-4 h-4" />
                Export Report
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* ── KPI Cards ── */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5"
        >
          {kpiCards.map((card) => (
            <motion.div
              key={card.title}
              variants={scaleIn}
              whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(99,102,241,0.12)" }}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm cursor-default transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center text-white shadow-md`}>
                  {iconMap[card.icon] ?? <DollarSign className="w-5 h-5" />}
                </div>
                <span
                  className={`flex items-center gap-1 text-xs font-semibold px-2 py-1 rounded-full ${
                    card.change >= 0
                      ? "bg-emerald-50 text-emerald-600"
                      : "bg-rose-50 text-rose-600"
                  }`}
                >
                  {card.change >= 0 ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {Math.abs(card.change)}%
                </span>
              </div>
              <p className="text-2xl font-bold text-slate-900 tracking-tight">{card.value}</p>
              <p className="text-sm text-slate-500 mt-1">{card.title}</p>
              <p className="text-xs text-slate-400 mt-0.5">{card.changeLabel}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Charts Row ── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

          {/* ComposedChart: Monthly Revenue vs Target */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="xl:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-base font-semibold text-slate-900">Monthly Revenue vs Target</h2>
                <p className="text-xs text-slate-400 mt-0.5">Bar = actual revenue · Line = monthly target</p>
              </div>
              <span className="text-xs font-medium text-slate-500 bg-slate-100 px-3 py-1 rounded-full">FY 2024</span>
            </div>
            <ResponsiveContainer width="100%" height={280}>
              <ComposedChart data={monthlyRevenueData} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="label" tick={{ fontSize: 12, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: "#94a3b8" }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "12px", color: "#64748b", paddingTop: "12px" }}
                />
                <Bar dataKey="revenue" name="Revenue" fill="#6366f1" radius={[4, 4, 0, 0]} maxBarSize={32} />
                <Line
                  type="monotone"
                  dataKey="target"
                  name="Target"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={{ r: 3, fill: "#f59e0b", strokeWidth: 0 }}
                  activeDot={{ r: 5 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Donut Chart: Revenue by Plan */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col"
          >
            <div className="mb-4">
              <h2 className="text-base font-semibold text-slate-900">Revenue by Plan</h2>
              <p className="text-xs text-slate-400 mt-0.5">December 2024 breakdown</p>
            </div>
            <div className="flex-1 flex items-center justify-center">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={planDonutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {planDonutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                    ))}
                  </Pie>
                  <Tooltip content={<DonutTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3 mt-2">
              {planDonutData.map((item) => {
                const pct = totalDonut > 0 ? ((item.value / totalDonut) * 100).toFixed(1) : "0.0";
                return (
                  <div key={item.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: item.color }} />
                      <span className="text-sm text-slate-600">{item.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-400">{pct}%</span>
                      <span className="text-sm font-semibold text-slate-800">{formatCurrency(item.value)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* ── Transactions Table ── */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-slate-900">Transaction History</h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Showing {paginated.length} of {filtered.length} transactions
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <ArrowUpDown className="w-3.5 h-3.5" />
              <span>Sorted by date (newest first)</span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">ID</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Customer</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Plan</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Amount</th>
                  <th className="text-center px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Status</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wide">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {(paginated ?? []).map((tx, idx) => (
                  <motion.tr
                    key={tx.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.3 }}
                    className="hover:bg-slate-50/70 transition-colors group"
                  >
                    <td className="px-6 py-4 font-mono text-xs text-slate-400">{tx.id}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-slate-800">{tx.customer ?? "—"}</div>
                      <div className="text-xs text-slate-400">{tx.email ?? ""}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          tx.plan === "Enterprise"
                            ? "bg-violet-100 text-violet-700 border border-violet-200"
                            : tx.plan === "Pro"
                            ? "bg-indigo-100 text-indigo-700 border border-indigo-200"
                            : "bg-slate-100 text-slate-600 border border-slate-200"
                        }`}
                      >
                        {tx.plan}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right font-semibold text-slate-800">
                      {formatCurrency(tx.amount ?? 0)}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${
                          statusStyles[tx.status] ?? "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                            tx.status === "paid"
                              ? "bg-emerald-500"
                              : tx.status === "pending"
                              ? "bg-amber-500"
                              : "bg-rose-500"
                          }`}
                        />
                        {tx.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-500 text-xs">{tx.date ?? "—"}</td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div className="px-6 py-4 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-xs text-slate-400">
              Page {safeCurrentPage} of {totalPages} · {filtered.length} total transactions
            </p>
            <div className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safeCurrentPage === 1}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Previous
              </motion.button>
              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <motion.button
                    key={page}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setCurrentPage(page)}
                    className={`w-7 h-7 text-xs font-medium rounded-lg transition-colors ${
                      page === safeCurrentPage
                        ? "bg-indigo-600 text-white shadow-sm"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {page}
                  </motion.button>
                ))}
              </div>
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safeCurrentPage === totalPages}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                Next
                <ChevronRight className="w-3.5 h-3.5" />
              </motion.button>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}