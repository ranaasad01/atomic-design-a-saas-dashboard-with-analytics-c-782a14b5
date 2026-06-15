// ─── Brand constants ──────────────────────────────────────────────────────────
export const APP_NAME = "Pulse Analytics";
export const APP_TAGLINE = "Clarity in every metric.";
export const APP_DESCRIPTION =
  "Monitor revenue, users, and growth — all in one beautifully designed dashboard.";

// ─── Color palette ────────────────────────────────────────────────────────────
export const BRAND_COLORS = {
  primary: "#6366f1",
  secondary: "#8b5cf6",
  dark: "#1e1b4b",
  light: "#f8fafc",
  border: "#e2e8f0",
} as const;

// ─── Navigation ───────────────────────────────────────────────────────────────
export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

/** Single source of truth for all navigation links */
export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/dashboard" },
  { label: "Analytics", href: "/analytics" },
  { label: "Users", href: "/users" },
  { label: "Revenue", href: "/revenue" },
  { label: "Settings", href: "/settings" },
];

/** Dashboard sidebar links (subset + extras) */
export const sidebarLinks = [
  { label: "Overview", href: "/dashboard", icon: "Layout" },
  { label: "Analytics", href: "/analytics", icon: "Activity" },
  { label: "Users", href: "/users", icon: "User" },
  { label: "Revenue", href: "/revenue", icon: "Star" },
  { label: "Settings", href: "/settings", icon: "Settings" },
] as const;

// ─── Shared TypeScript types ──────────────────────────────────────────────────
export interface KPICard {
  title: string;
  value: string;
  change: number; // percentage, positive = up
  changeLabel: string;
  icon: string;
  color: string;
}

export interface ChartDataPoint {
  label: string;
  value: number;
  secondary?: number;
}

export interface Transaction {
  id: string;
  customer: string;
  email: string;
  amount: number;
  status: "paid" | "pending" | "failed";
  date: string;
  plan: string;
}

export interface UserRow {
  id: string;
  name: string;
  email: string;
  plan: "Free" | "Pro" | "Enterprise";
  status: "active" | "inactive" | "churned";
  joined: string;
  mrr: number;
}