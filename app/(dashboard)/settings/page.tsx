"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { User, Bell, Star, Lock, Camera, Mail, Phone, AlertCircle, Check, Eye, EyeOff, Shield, CreditCard, ChevronRight, Sparkles, Save, X } from 'lucide-react';
import { APP_NAME } from "@/lib/data";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Mock data ────────────────────────────────────────────────────────────────
const MOCK_USER = {
  name: "Alexandra Chen",
  email: "alex.chen@company.io",
  bio: "Product-led growth enthusiast. Building the future of SaaS analytics at Pulse.",
  role: "Admin",
  avatarInitials: "AC",
  phone: "+1 (415) 555-0192",
  timezone: "America/Los_Angeles",
  language: "English (US)",
};

const PLANS = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "/mo",
    features: ["Up to 3 seats", "10k events/mo", "7-day data retention"],
    current: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$49",
    period: "/mo",
    features: ["Up to 15 seats", "500k events/mo", "90-day retention", "Priority support"],
    current: true,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: ["Unlimited seats", "Unlimited events", "1-year retention", "Dedicated CSM", "SSO & SAML"],
    current: false,
  },
];

const PAYMENT_METHOD = {
  brand: "Visa",
  last4: "4242",
  expiry: "09/27",
  name: "Alexandra Chen",
};

// ─── Tab definitions ──────────────────────────────────────────────────────────
const TABS = [
  { id: "profile", label: "Profile", icon: User },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "billing", label: "Billing", icon: Star },
  { id: "security", label: "Security", icon: Lock },
] as const;

type TabId = (typeof TABS)[number]["id"];

// ─── Toggle Switch ────────────────────────────────────────────────────────────
function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-4">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800">{label}</p>
        {description && (
          <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{description}</p>
        )}
      </div>
      <motion.button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        whileTap={{ scale: 0.93 }}
        className={`relative flex-shrink-0 w-11 h-6 rounded-full transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
          checked ? "bg-indigo-500" : "bg-slate-200"
        }`}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 35 }}
          className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm ${
            checked ? "left-[22px]" : "left-0.5"
          }`}
        />
      </motion.button>
    </div>
  );
}

// ─── Section wrapper ──────────────────────────────────────────────────────────
function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      variants={fadeInUp}
      className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden"
    >
      <div className="px-6 py-5 border-b border-slate-100">
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        {description && (
          <p className="text-sm text-slate-500 mt-0.5">{description}</p>
        )}
      </div>
      <div className="px-6 py-5">{children}</div>
    </motion.div>
  );
}

// ─── Input field ──────────────────────────────────────────────────────────────
function Field({
  label,
  id,
  type = "text",
  value,
  onChange,
  placeholder,
  hint,
  rows,
}: {
  label: string;
  id: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  hint?: string;
  rows?: number;
}) {
  const baseClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition";

  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      {rows ? (
        <textarea
          id={id}
          rows={rows}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ?? ""}
          className={`${baseClass} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ?? ""}
          className={baseClass}
        />
      )}
      {hint && <p className="text-xs text-slate-400">{hint}</p>}
    </div>
  );
}

// ─── Profile Tab ──────────────────────────────────────────────────────────────
function ProfileTab() {
  const [name, setName] = useState(MOCK_USER.name);
  const [email, setEmail] = useState(MOCK_USER.email);
  const [bio, setBio] = useState(MOCK_USER.bio);
  const [phone, setPhone] = useState(MOCK_USER.phone);
  const [timezone, setTimezone] = useState(MOCK_USER.timezone);
  const [language, setLanguage] = useState(MOCK_USER.language);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Avatar */}
      <Section title="Profile Photo" description="Your public avatar shown across the dashboard.">
        <div className="flex items-center gap-5">
          <div className="relative group">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg select-none">
              {(name ?? "").charAt(0) || "U"}
            </div>
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-white border-2 border-slate-200 shadow flex items-center justify-center text-slate-500 hover:text-indigo-600 hover:border-indigo-300 transition-colors"
              aria-label="Upload avatar"
            >
              <Camera className="w-3.5 h-3.5" />
            </motion.button>
          </div>
          <div>
            <p className="text-sm font-medium text-slate-800">{name || "Your Name"}</p>
            <p className="text-xs text-slate-500 mt-0.5">{MOCK_USER.role} · {APP_NAME}</p>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-2.5 text-xs font-medium text-indigo-600 hover:text-indigo-700 underline underline-offset-2"
            >
              Upload new photo
            </motion.button>
          </div>
        </div>
      </Section>

      {/* Personal info */}
      <Section title="Personal Information" description="Update your name, email, and bio.">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label="Full Name" id="name" value={name} onChange={setName} placeholder="Your full name" />
          <Field label="Email Address" id="email" type="email" value={email} onChange={setEmail} placeholder="you@company.com" />
          <Field label="Phone Number" id="phone" type="tel" value={phone} onChange={setPhone} placeholder="+1 (555) 000-0000" />
          <div className="space-y-1.5">
            <label htmlFor="timezone" className="block text-sm font-medium text-slate-700">
              Timezone
            </label>
            <select
              id="timezone"
              value={timezone}
              onChange={(e) => setTimezone(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
            >
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="Europe/London">London (GMT)</option>
              <option value="Europe/Paris">Paris (CET)</option>
              <option value="Asia/Tokyo">Tokyo (JST)</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="language" className="block text-sm font-medium text-slate-700">
              Language
            </label>
            <select
              id="language"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
            >
              <option value="English (US)">English (US)</option>
              <option value="English (UK)">English (UK)</option>
              <option value="French">Français</option>
              <option value="German">Deutsch</option>
              <option value="Spanish">Español</option>
              <option value="Japanese">日本語</option>
            </select>
          </div>
        </div>
        <div className="mt-4">
          <Field
            label="Bio"
            id="bio"
            value={bio}
            onChange={setBio}
            placeholder="Tell your team a little about yourself…"
            rows={3}
            hint="Max 200 characters. Shown on your public profile."
          />
        </div>
        <div className="mt-5 flex items-center justify-end gap-3">
          <AnimatePresence>
            {saved && (
              <motion.span
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5 text-sm text-emerald-600 font-medium"
              >
                <Check className="w-4 h-4" /> Saved!
              </motion.span>
            )}
          </AnimatePresence>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            <Save className="w-4 h-4" />
            Save Changes
          </motion.button>
        </div>
      </Section>
    </motion.div>
  );
}

// ─── Notifications Tab ────────────────────────────────────────────────────────
function NotificationsTab() {
  const [emailDigest, setEmailDigest] = useState(true);
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [emailMarketing, setEmailMarketing] = useState(false);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [smsReports, setSmsReports] = useState(false);
  const [inAppAll, setInAppAll] = useState(true);
  const [inAppMentions, setInAppMentions] = useState(true);
  const [inAppRevenue, setInAppRevenue] = useState(true);
  const [inAppSystem, setInAppSystem] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      <Section title="Email Notifications" description="Control which emails Pulse Analytics sends you.">
        <div className="divide-y divide-slate-100">
          <Toggle
            checked={emailDigest}
            onChange={setEmailDigest}
            label="Weekly digest"
            description="A summary of your key metrics every Monday morning."
          />
          <Toggle
            checked={emailAlerts}
            onChange={setEmailAlerts}
            label="Anomaly alerts"
            description="Get notified when a metric deviates significantly from its baseline."
          />
          <Toggle
            checked={emailMarketing}
            onChange={setEmailMarketing}
            label="Product updates & tips"
            description="Occasional emails about new features, best practices, and case studies."
          />
        </div>
      </Section>

      <Section title="SMS Notifications" description="Text message alerts for critical events.">
        <div className="divide-y divide-slate-100">
          <Toggle
            checked={smsAlerts}
            onChange={setSmsAlerts}
            label="Critical revenue alerts"
            description="SMS when MRR drops more than 10% in a 24-hour window."
          />
          <Toggle
            checked={smsReports}
            onChange={setSmsReports}
            label="Monthly report ready"
            description="A text when your monthly analytics report is generated."
          />
        </div>
        <div className="mt-4 flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-200">
          <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700">
            SMS notifications require a verified phone number. Add one in your Profile settings.
          </p>
        </div>
      </Section>

      <Section title="In-App Notifications" description="Alerts shown inside the Pulse Analytics dashboard.">
        <div className="divide-y divide-slate-100">
          <Toggle
            checked={inAppAll}
            onChange={setInAppAll}
            label="All notifications"
            description="Master toggle — disabling this silences all in-app alerts."
          />
          <Toggle
            checked={inAppMentions}
            onChange={setInAppMentions}
            label="@Mentions & comments"
            description="When a teammate mentions you in a note or annotation."
          />
          <Toggle
            checked={inAppRevenue}
            onChange={setInAppRevenue}
            label="Revenue milestones"
            description="Celebrate when you hit MRR, ARR, or user-count milestones."
          />
          <Toggle
            checked={inAppSystem}
            onChange={setInAppSystem}
            label="System & maintenance"
            description="Scheduled downtime, data sync delays, and platform updates."
          />
        </div>
      </Section>

      <div className="flex justify-end">
        <div className="flex items-center gap-3">
          <AnimatePresence>
            {saved && (
              <motion.span
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5 text-sm text-emerald-600 font-medium"
              >
                <Check className="w-4 h-4" /> Preferences saved!
              </motion.span>
            )}
          </AnimatePresence>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSave}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors"
          >
            <Save className="w-4 h-4" />
            Save Preferences
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Billing Tab ──────────────────────────────────────────────────────────────
function BillingTab() {
  const [showUpgrade, setShowUpgrade] = useState(false);

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Current plan */}
      <Section title="Current Plan" description="Manage your subscription and usage.">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {PLANS.map((plan) => (
            <motion.div
              key={plan.id}
              variants={scaleIn}
              whileHover={{ y: -3, boxShadow: "0 8px 30px rgba(99,102,241,0.12)" }}
              className={`relative rounded-2xl border-2 p-5 transition-all cursor-default ${
                plan.current
                  ? "border-indigo-500 bg-indigo-50/60"
                  : "border-slate-200 bg-white hover:border-indigo-200"
              }`}
            >
              {plan.current && (
                <span className="absolute -top-3 left-4 px-2.5 py-0.5 rounded-full bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider">
                  Current
                </span>
              )}
              <div className="flex items-end gap-1 mb-1">
                <span className="text-2xl font-bold text-slate-900">{plan.price}</span>
                {plan.period && (
                  <span className="text-sm text-slate-500 mb-0.5">{plan.period}</span>
                )}
              </div>
              <p className="font-semibold text-slate-800 mb-3">{plan.name}</p>
              <ul className="space-y-1.5 mb-4">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-xs text-slate-600">
                    <Check className="w-3.5 h-3.5 text-indigo-500 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              {!plan.current && (
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowUpgrade(true)}
                  className={`w-full py-2 rounded-xl text-xs font-semibold transition-colors ${
                    plan.id === "enterprise"
                      ? "bg-slate-900 hover:bg-slate-800 text-white"
                      : "bg-indigo-600 hover:bg-indigo-700 text-white"
                  }`}
                >
                  {plan.id === "enterprise" ? "Contact Sales" : "Upgrade"}
                </motion.button>
              )}
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {showUpgrade && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              className="mt-4 flex items-start gap-3 p-4 rounded-xl bg-indigo-50 border border-indigo-200"
            >
              <Sparkles className="w-5 h-5 text-indigo-500 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-indigo-800">Ready to upgrade?</p>
                <p className="text-xs text-indigo-600 mt-0.5">
                  Your upgrade will be prorated and billed at the end of the current cycle.
                </p>
              </div>
              <button
                onClick={() => setShowUpgrade(false)}
                className="text-indigo-400 hover:text-indigo-600 transition-colors"
                aria-label="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </Section>

      {/* Payment method */}
      <Section title="Payment Method" description="Your saved card for subscription billing.">
        <div className="flex items-center justify-between p-4 rounded-xl border border-slate-200 bg-slate-50">
          <div className="flex items-center gap-4">
            <div className="w-12 h-8 rounded-lg bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center shadow-sm">
              <CreditCard className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">
                {PAYMENT_METHOD.brand} ending in {PAYMENT_METHOD.last4}
              </p>
              <p className="text-xs text-slate-500">
                Expires {PAYMENT_METHOD.expiry} · {PAYMENT_METHOD.name}
              </p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="text-xs font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
          >
            Update <ChevronRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="p-4 rounded-xl border border-slate-200 bg-white">
            <p className="text-xs text-slate-500 mb-1">Next billing date</p>
            <p className="text-sm font-semibold text-slate-800">February 1, 2025</p>
          </div>
          <div className="p-4 rounded-xl border border-slate-200 bg-white">
            <p className="text-xs text-slate-500 mb-1">Amount due</p>
            <p className="text-sm font-semibold text-slate-800">$49.00 USD</p>
          </div>
        </div>
      </Section>

      {/* Billing history */}
      <Section title="Billing History" description="Your last 4 invoices.">
        <div className="divide-y divide-slate-100">
          {[
            { date: "Jan 1, 2025", amount: "$49.00", status: "Paid", invoice: "INV-2025-001" },
            { date: "Dec 1, 2024", amount: "$49.00", status: "Paid", invoice: "INV-2024-012" },
            { date: "Nov 1, 2024", amount: "$49.00", status: "Paid", invoice: "INV-2024-011" },
            { date: "Oct 1, 2024", amount: "$49.00", status: "Paid", invoice: "INV-2024-010" },
          ].map((inv) => (
            <div key={inv.invoice} className="flex items-center justify-between py-3">
              <div>
                <p className="text-sm font-medium text-slate-800">{inv.invoice}</p>
                <p className="text-xs text-slate-500">{inv.date}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-slate-800">{inv.amount}</span>
                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-xs font-medium">
                  {inv.status}
                </span>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  className="text-xs text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  Download
                </motion.button>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </motion.div>
  );
}

// ─── Security Tab ─────────────────────────────────────────────────────────────
function SecurityTab() {
  const [currentPw, setCurrentPw] = useState("");
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [twoFA, setTwoFA] = useState(false);
  const [sessionAlerts, setSessionAlerts] = useState(true);
  const [pwSaved, setPwSaved] = useState(false);
  const [pwError, setPwError] = useState("");

  const handlePasswordSave = () => {
    if (!currentPw || !newPw || !confirmPw) {
      setPwError("Please fill in all password fields.");
      return;
    }
    if (newPw !== confirmPw) {
      setPwError("New passwords do not match.");
      return;
    }
    if (newPw.length < 8) {
      setPwError("Password must be at least 8 characters.");
      return;
    }
    setPwError("");
    setPwSaved(true);
    setCurrentPw("");
    setNewPw("");
    setConfirmPw("");
    setTimeout(() => setPwSaved(false), 2500);
  };

  const strength = newPw.length === 0 ? 0 : newPw.length < 8 ? 1 : newPw.length < 12 ? 2 : 3;
  const strengthLabel = ["", "Weak", "Good", "Strong"][strength];
  const strengthColor = ["", "bg-red-400", "bg-amber-400", "bg-emerald-500"][strength];

  const PasswordInput = ({
    id,
    label,
    value,
    onChange,
    show,
    onToggle,
    placeholder,
  }: {
    id: string;
    label: string;
    value: string;
    onChange: (v: string) => void;
    show: boolean;
    onToggle: () => void;
    placeholder?: string;
  }) => (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-medium text-slate-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder ?? "••••••••"}
          className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 pr-11 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition"
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );

  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Change password */}
      <Section title="Change Password" description="Use a strong, unique password for your account.">
        <div className="space-y-4">
          <PasswordInput
            id="current-pw"
            label="Current Password"
            value={currentPw}
            onChange={setCurrentPw}
            show={showCurrent}
            onToggle={() => setShowCurrent((v) => !v)}
          />
          <PasswordInput
            id="new-pw"
            label="New Password"
            value={newPw}
            onChange={setNewPw}
            show={showNew}
            onToggle={() => setShowNew((v) => !v)}
            placeholder="Min. 8 characters"
          />

          {/* Strength meter */}
          {newPw.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-1.5"
            >
              <div className="flex gap-1.5">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                      i <= strength ? strengthColor : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>
              <p className={`text-xs font-medium ${
                strength === 1 ? "text-red-500" : strength === 2 ? "text-amber-500" : "text-emerald-600"
              }`}>
                {strengthLabel} password
              </p>
            </motion.div>
          )}

          <PasswordInput
            id="confirm-pw"
            label="Confirm New Password"
            value={confirmPw}
            onChange={setConfirmPw}
            show={showConfirm}
            onToggle={() => setShowConfirm((v) => !v)}
          />

          <AnimatePresence>
            {pwError && (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-200"
              >
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                <p className="text-xs text-red-600">{pwError}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center justify-end gap-3 pt-1">
            <AnimatePresence>
              {pwSaved && (
                <motion.span
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1.5 text-sm text-emerald-600 font-medium"
                >
                  <Check className="w-4 h-4" /> Password updated!
                </motion.span>
              )}
            </AnimatePresence>
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={handlePasswordSave}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold shadow-sm transition-colors"
            >
              <Lock className="w-4 h-4" />
              Update Password
            </motion.button>
          </div>
        </div>
      </Section>

      {/* 2FA */}
      <Section title="Two-Factor Authentication" description="Add an extra layer of security to your account.">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-indigo-600" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-800">Authenticator App (TOTP)</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  Use Google Authenticator, Authy, or 1Password to generate time-based codes.
                </p>
              </div>
              <Toggle
                checked={twoFA}
                onChange={setTwoFA}
                label=""
              />
            </div>
            <AnimatePresence>
              {twoFA && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 p-4 rounded-xl bg-indigo-50 border border-indigo-200">
                    <p className="text-xs font-semibold text-indigo-800 mb-2">Setup Instructions</p>
                    <ol className="text-xs text-indigo-700 space-y-1 list-decimal list-inside">
                      <li>Download an authenticator app on your phone.</li>
                      <li>Scan the QR code that will appear after confirming.</li>
                      <li>Enter the 6-digit code to verify setup.</li>
                    </ol>
                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      className="mt-3 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors"
                    >
                      Continue Setup
                    </motion.button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-4 border-t border-slate-100 pt-4">
          <Toggle
            checked={sessionAlerts}
            onChange={setSessionAlerts}
            label="New sign-in alerts"
            description="Receive an email whenever a new device signs into your account."
          />
        </div>
      </Section>

      {/* Active sessions */}
      <Section title="Active Sessions" description="Devices currently signed in to your account.">
        <div className="space-y-3">
          {[
            { device: "MacBook Pro 16″", location: "San Francisco, CA", time: "Now", current: true },
            { device: "iPhone 15 Pro", location: "San Francisco, CA", time: "2 hours ago", current: false },
            { device: "Chrome on Windows", location: "New York, NY", time: "3 days ago", current: false },
          ].map((session) => (
            <div
              key={session.device}
              className="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50"
            >
              <div className="flex items-center gap-3">
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${session.current ? "bg-emerald-500" : "bg-slate-300"}`} />
                <div>
                  <p className="text-sm font-medium text-slate-800">{session.device}</p>
                  <p className="text-xs text-slate-500">
                    {session.location} · {session.time}
                  </p>
                </div>
              </div>
              {session.current ? (
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full">
                  This device
                </span>
              ) : (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="text-xs font-medium text-red-500 hover:text-red-600 transition-colors"
                >
                  Revoke
                </motion.button>
              )}
            </div>
          ))}
        </div>
      </Section>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<TabId>("profile");

  const tabContent: Record<TabId, React.ReactNode> = {
    profile: <ProfileTab />,
    notifications: <NotificationsTab />,
    billing: <BillingTab />,
    security: <SecurityTab />,
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Settings</h1>
          <p className="text-slate-500 mt-1.5 text-sm">
            Manage your account, notifications, billing, and security preferences.
          </p>
        </motion.div>

        {/* Tab bar */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-1 p-1 bg-white rounded-2xl border border-slate-200 shadow-sm mb-8 overflow-x-auto"
        >
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors flex-shrink-0 ${
                  isActive
                    ? "text-indigo-700 bg-indigo-50"
                    : "text-slate-500 hover:text-slate-700 hover:bg-slate-50"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {isActive && (
                  <motion.span
                    layoutId="tab-indicator"
                    className="absolute inset-0 rounded-xl bg-indigo-50 -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
          >
            {tabContent[activeTab]}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}