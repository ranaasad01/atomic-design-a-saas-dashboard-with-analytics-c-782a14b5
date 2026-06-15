"use client";

import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Users, UserPlus, UserMinus, Search, ChevronUp, ChevronDown, ArrowUpDown, Mail, Star, Activity } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";
import { UserRow } from "@/lib/data";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const mockUsers: UserRow[] = [
  { id: "u1", name: "Sophia Carter", email: "sophia.carter@acme.io", plan: "Enterprise", status: "active", joined: "2023-01-15", mrr: 499 },
  { id: "u2", name: "Liam Nguyen", email: "liam.nguyen@brightco.com", plan: "Pro", status: "active", joined: "2023-03-08", mrr: 79 },
  { id: "u3", name: "Emma Patel", email: "emma.patel@stackify.dev", plan: "Pro", status: "active", joined: "2023-04-22", mrr: 79 },
  { id: "u4", name: "Noah Williams", email: "noah.w@cloudbase.io", plan: "Free", status: "active", joined: "2023-06-01", mrr: 0 },
  { id: "u5", name: "Olivia Johnson", email: "olivia.j@nexusapp.com", plan: "Enterprise", status: "active", joined: "2023-02-14", mrr: 499 },
  { id: "u6", name: "James Lee", email: "james.lee@devhub.net", plan: "Pro", status: "inactive", joined: "2023-05-30", mrr: 79 },
  { id: "u7", name: "Ava Martinez", email: "ava.m@launchpad.co", plan: "Free", status: "churned", joined: "2023-07-11", mrr: 0 },
  { id: "u8", name: "William Brown", email: "will.brown@orbittech.io", plan: "Pro", status: "active", joined: "2023-08-03", mrr: 79 },
  { id: "u9", name: "Isabella Davis", email: "isabella.d@pixelcraft.com", plan: "Enterprise", status: "active", joined: "2023-09-19", mrr: 499 },
  { id: "u10", name: "Mason Wilson", email: "mason.w@synapse.ai", plan: "Pro", status: "churned", joined: "2023-10-05", mrr: 0 },
  { id: "u11", name: "Mia Anderson", email: "mia.a@loopback.dev", plan: "Free", status: "active", joined: "2023-11-22", mrr: 0 },
  { id: "u12", name: "Ethan Thomas", email: "ethan.t@gridline.io", plan: "Pro", status: "active", joined: "2023-12-01", mrr: 79 },
  { id: "u13", name: "Charlotte Jackson", email: "charlotte.j@vaultapp.com", plan: "Enterprise", status: "inactive", joined: "2024-01-08", mrr: 499 },
  { id: "u14", name: "Alexander White", email: "alex.w@codestream.dev", plan: "Free", status: "active", joined: "2024-02-14", mrr: 0 },
  { id: "u15", name: "Amelia Harris", email: "amelia.h@flowstate.io", plan: "Pro", status: "active", joined: "2024-03-20", mrr: 79 },
];

const monthlyChurnData = [
  { month: "Jan", newUsers: 42, churned: 8 },
  { month: "Feb", newUsers: 58, churned: 11 },
  { month: "Mar", newUsers: 73, churned: 9 },
  { month: "Apr", newUsers: 61, churned: 14 },
  { month: "May", newUsers: 89, churned: 12 },
  { month: "Jun", newUsers: 104, churned: 18 },
  { month: "Jul", newUsers: 97, churned: 15 },
  { month: "Aug", newUsers: 118, churned: 21 },
  { month: "Sep", newUsers: 132, churned: 17 },
  { month: "Oct", newUsers: 145, churned: 23 },
  { month: "Nov", newUsers: 161, churned: 19 },
  { month: "Dec", newUsers: 178, churned: 26 },
];

// ─── Types ────────────────────────────────────────────────────────────────────

type SortField = "name" | "plan" | "status" | "joined" | "mrr";
type SortDir = "asc" | "desc";

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getInitials(name: string): string {
  const parts = (name ?? "").split(" ");
  return ((parts[0]?.[0] ?? "") + (parts[1]?.[0] ?? "")).toUpperCase();
}

function avatarColor(id: string): string {
  const colors = [
    "from-indigo-400 to-violet-500",
    "from-sky-400 to-blue-500",
    "from-emerald-400 to-teal-500",
    "from-rose-400 to-pink-500",
    "from-amber-400 to-orange-500",
    "from-fuchsia-400 to-purple-500",
  ];
  const idx = parseInt(id.replace("u", ""), 10) % colors.length;
  return colors[idx] ?? "from-indigo-400 to-violet-500";
}

const planColors: Record<string, string> = {
  Free: "bg-slate-100 text-slate-600",
  Pro: "bg-indigo-100 text-indigo-700",
  Enterprise: "bg-violet-100 text-violet-700",
};

const statusColors: Record<string, string> = {
  active: "bg-emerald-100 text-emerald-700",
  inactive: "bg-amber-100 text-amber-700",
  churned: "bg-rose-100 text-rose-700",
};

const statusDot: Record<string, string> = {
  active: "bg-emerald-500",
  inactive: "bg-amber-500",
  churned: "bg-rose-500",
};

// ─── Stat Card ────────────────────────────────────────────────────────────────

interface StatCardProps {
  title: string;
  value: string;
  sub: string;
  icon: React.ReactNode;
  gradient: string;
}

function StatCard({ title, value, sub, icon, gradient }: StatCardProps) {
  return (
    <motion.div
      variants={scaleIn}
      whileHover={{ y: -4, boxShadow: "0 12px 32px rgba(99,102,241,0.12)" }}
      transition={{ duration: 0.2 }}
      className="bg-white rounded-2xl border border-slate-200 p-6 flex items-start gap-4 shadow-sm"
    >
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center shadow-md flex-shrink-0`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-slate-500 font-medium mb-0.5">{title}</p>
        <p className="text-2xl font-bold text-slate-900 tracking-tight">{value}</p>
        <p className="text-xs text-slate-400 mt-0.5">{sub}</p>
      </div>
    </motion.div>
  );
}

// ─── Sort Icon ────────────────────────────────────────────────────────────────

function SortIcon({ field, sortField, sortDir }: { field: SortField; sortField: SortField; sortDir: SortDir }) {
  if (sortField !== field) return <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />;
  return sortDir === "asc"
    ? <ChevronUp className="w-3.5 h-3.5 text-indigo-500" />
    : <ChevronDown className="w-3.5 h-3.5 text-indigo-500" />;
}

// ─── Custom Tooltip ───────────────────────────────────────────────────────────

function CustomTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="bg-white border border-slate-200 rounded-xl shadow-lg px-4 py-3 text-sm">
      <p className="font-semibold text-slate-700 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 mb-1">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-slate-500">{entry.name}:</span>
          <span className="font-semibold text-slate-800">{entry.value}</span>
        </div>
      ))}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function UsersPage() {
  const [search, setSearch] = useState<string>("");
  const [sortField, setSortField] = useState<SortField>("joined");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [planFilter, setPlanFilter] = useState<string>("All");
  const [statusFilter, setStatusFilter] = useState<string>("All");

  const totalUsers = mockUsers.length;
  const newThisMonth = mockUsers.filter((u) => (u.joined ?? "").startsWith("2024-03")).length;
  const churned = mockUsers.filter((u) => u.status === "churned").length;

  function handleSort(field: SortField) {
    if (sortField === field) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir("asc");
    }
  }

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return (mockUsers ?? [])
      .filter((u) => {
        const matchSearch =
          !q ||
          (u.name ?? "").toLowerCase().includes(q) ||
          (u.email ?? "").toLowerCase().includes(q);
        const matchPlan = planFilter === "All" || u.plan === planFilter;
        const matchStatus = statusFilter === "All" || u.status === statusFilter;
        return matchSearch && matchPlan && matchStatus;
      })
      .sort((a, b) => {
        let cmp = 0;
        if (sortField === "name") cmp = (a.name ?? "").localeCompare(b.name ?? "");
        else if (sortField === "plan") cmp = (a.plan ?? "").localeCompare(b.plan ?? "");
        else if (sortField === "status") cmp = (a.status ?? "").localeCompare(b.status ?? "");
        else if (sortField === "joined") cmp = (a.joined ?? "").localeCompare(b.joined ?? "");
        else if (sortField === "mrr") cmp = (a.mrr ?? 0) - (b.mrr ?? 0);
        return sortDir === "asc" ? cmp : -cmp;
      });
  }, [search, sortField, sortDir, planFilter, statusFilter]);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top bar */}
      <div className="bg-white border-b border-slate-200 px-6 py-5">
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Users</h1>
              <p className="text-sm text-slate-500 mt-0.5">Manage and monitor all registered users across plans.</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-indigo-200 transition-shadow"
            >
              <UserPlus className="w-4 h-4" />
              Invite User
            </motion.button>
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

        {/* Stat Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-3 gap-5"
        >
          <StatCard
            title="Total Users"
            value={totalUsers.toLocaleString()}
            sub="All registered accounts"
            icon={<Users className="w-6 h-6 text-white" />}
            gradient="from-indigo-500 to-violet-600"
          />
          <StatCard
            title="New This Month"
            value={newThisMonth.toLocaleString()}
            sub="Joined in March 2024"
            icon={<UserPlus className="w-6 h-6 text-white" />}
            gradient="from-emerald-400 to-teal-500"
          />
          <StatCard
            title="Churned"
            value={churned.toLocaleString()}
            sub="Cancelled or inactive"
            icon={<UserMinus className="w-6 h-6 text-white" />}
            gradient="from-rose-400 to-pink-500"
          />
        </motion.div>

        {/* Chart */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-6">
            <div>
              <h2 className="text-base font-semibold text-slate-900">New vs. Churned Users</h2>
              <p className="text-sm text-slate-500">Monthly breakdown for the past 12 months</p>
            </div>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-indigo-500 inline-block" />
                New Users
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-rose-400 inline-block" />
                Churned
              </span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={monthlyChurnData} barCategoryGap="30%" barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fontSize: 12, fill: "#94a3b8" }}
                axisLine={false}
                tickLine={false}
                width={32}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f8fafc" }} />
              <Bar dataKey="newUsers" name="New Users" fill="#6366f1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="churned" name="Churned" fill="#fb7185" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Table Section */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
        >
          {/* Filters */}
          <div className="px-6 py-4 border-b border-slate-100 flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search by name or email…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-300 focus:border-indigo-400 transition"
              />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={planFilter}
                onChange={(e) => setPlanFilter(e.target.value)}
                className="text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 text-slate-700"
              >
                <option value="All">All Plans</option>
                <option value="Free">Free</option>
                <option value="Pro">Pro</option>
                <option value="Enterprise">Enterprise</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 text-slate-700"
              >
                <option value="All">All Statuses</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="churned">Churned</option>
              </select>
              <span className="text-xs text-slate-400 ml-1">{filtered.length} result{filtered.length !== 1 ? "s" : ""}</span>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider w-10">#</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <button
                      onClick={() => handleSort("name")}
                      className="flex items-center gap-1 hover:text-slate-800 transition-colors"
                    >
                      User <SortIcon field="name" sortField={sortField} sortDir={sortDir} />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">
                    <span className="flex items-center gap-1">
                      <Mail className="w-3.5 h-3.5" /> Email
                    </span>
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <button
                      onClick={() => handleSort("plan")}
                      className="flex items-center gap-1 hover:text-slate-800 transition-colors"
                    >
                      <Star className="w-3.5 h-3.5" /> Plan <SortIcon field="plan" sortField={sortField} sortDir={sortDir} />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <button
                      onClick={() => handleSort("status")}
                      className="flex items-center gap-1 hover:text-slate-800 transition-colors"
                    >
                      Status <SortIcon field="status" sortField={sortField} sortDir={sortDir} />
                    </button>
                  </th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">
                    <button
                      onClick={() => handleSort("joined")}
                      className="flex items-center gap-1 hover:text-slate-800 transition-colors"
                    >
                      Joined <SortIcon field="joined" sortField={sortField} sortDir={sortDir} />
                    </button>
                  </th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <button
                      onClick={() => handleSort("mrr")}
                      className="flex items-center gap-1 ml-auto hover:text-slate-800 transition-colors"
                    >
                      MRR <SortIcon field="mrr" sortField={sortField} sortDir={sortDir} />
                    </button>
                  </th>
                </tr>
              </thead>
              <motion.tbody
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
              >
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="text-center py-16 text-slate-400">
                      <Activity className="w-8 h-8 mx-auto mb-3 opacity-30" />
                      <p className="text-sm">No users match your filters.</p>
                    </td>
                  </tr>
                ) : (
                  filtered.map((user, idx) => (
                    <motion.tr
                      key={user.id}
                      variants={fadeInUp}
                      whileHover={{ backgroundColor: "#f8fafc" }}
                      className="border-b border-slate-50 last:border-0 transition-colors cursor-pointer"
                    >
                      <td className="px-6 py-4 text-slate-400 text-xs">{idx + 1}</td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${avatarColor(user.id)} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 shadow-sm`}>
                            {getInitials(user.name)}
                          </div>
                          <span className="font-medium text-slate-800 whitespace-nowrap">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-slate-500 hidden md:table-cell whitespace-nowrap">{user.email}</td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-semibold ${planColors[user.plan] ?? "bg-slate-100 text-slate-600"}`}>
                          {user.plan}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold ${statusColors[user.status] ?? "bg-slate-100 text-slate-600"}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${statusDot[user.status] ?? "bg-slate-400"}`} />
                          {(user.status ?? "").charAt(0).toUpperCase() + (user.status ?? "").slice(1)}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-slate-500 text-xs hidden lg:table-cell whitespace-nowrap">
                        {user.joined ?? "—"}
                      </td>
                      <td className="px-6 py-4 text-right font-semibold text-slate-800 whitespace-nowrap">
                        {(user.mrr ?? 0) === 0 ? (
                          <span className="text-slate-400 font-normal">—</span>
                        ) : (
                          `$${(user.mrr ?? 0).toLocaleString()}`
                        )}
                      </td>
                    </motion.tr>
                  ))
                )}
              </motion.tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="px-6 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400 bg-slate-50/50">
            <span>Showing {filtered.length} of {mockUsers.length} users</span>
            <span className="flex items-center gap-1">
              <Activity className="w-3.5 h-3.5" />
              Last synced just now
            </span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}