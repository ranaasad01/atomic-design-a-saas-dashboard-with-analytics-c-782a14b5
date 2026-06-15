"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Activity, Mail, Lock, Eye, EyeOff, ArrowRight, Code2 as Github, Chrome, AlertCircle } from 'lucide-react';
import { APP_NAME, APP_TAGLINE } from "@/lib/data";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

const FEATURES = [
  { label: "Real-time analytics", desc: "Live KPIs updated every 30 seconds." },
  { label: "Revenue tracking", desc: "MRR, ARR, and churn at a glance." },
  { label: "User insights", desc: "Cohort analysis and retention curves." },
];

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }
    if (!password) {
      setError("Please enter your password.");
      return;
    }
    setLoading(true);
    // Simulate async sign-in
    setTimeout(() => {
      setLoading(false);
      if (email === "demo@pulseanalytics.io" && password === "password") {
        window.location.href = "/dashboard";
      } else {
        setError("Invalid email or password. Try demo@pulseanalytics.io / password");
      }
    }, 1200);
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/40 flex">
      {/* ── Left panel — branding ── */}
      <motion.aside
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="hidden lg:flex lg:w-[46%] xl:w-[42%] flex-col justify-between bg-gradient-to-br from-[#1e1b4b] via-indigo-900 to-violet-900 p-12 relative overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-violet-600/20 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-indigo-800/10 blur-2xl" />
        </div>

        {/* Logo */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="visible"
          className="relative z-10 flex items-center gap-3"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center shadow-lg">
            <Activity className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl text-white tracking-tight">{APP_NAME}</span>
        </motion.div>

        {/* Hero copy */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="relative z-10 space-y-8"
        >
          <motion.div variants={fadeInUp} className="space-y-4">
            <h2 className="text-4xl xl:text-5xl font-extrabold text-white leading-tight">
              {APP_TAGLINE}
            </h2>
            <p className="text-indigo-200 text-lg leading-relaxed max-w-sm">
              Join thousands of SaaS teams who trust Pulse Analytics to turn raw data into confident decisions.
            </p>
          </motion.div>

          <motion.ul variants={staggerContainer} className="space-y-4">
            {FEATURES.map((f) => (
              <motion.li
                key={f.label}
                variants={fadeInUp}
                className="flex items-start gap-3"
              >
                <span className="mt-0.5 w-5 h-5 rounded-full bg-indigo-500/30 border border-indigo-400/40 flex items-center justify-center flex-shrink-0">
                  <span className="w-2 h-2 rounded-full bg-indigo-300" />
                </span>
                <div>
                  <p className="text-white font-semibold text-sm">{f.label}</p>
                  <p className="text-indigo-300 text-sm">{f.desc}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>

          {/* Social proof */}
          <motion.div
            variants={fadeInUp}
            className="flex items-center gap-4 pt-2"
          >
            <div className="flex -space-x-2">
              {["A", "B", "C", "D"].map((letter, i) => (
                <div
                  key={letter}
                  className="w-8 h-8 rounded-full border-2 border-indigo-900 flex items-center justify-center text-xs font-bold text-white"
                  style={{
                    background: ["#6366f1", "#8b5cf6", "#a78bfa", "#7c3aed"][i],
                  }}
                >
                  {letter}
                </div>
              ))}
            </div>
            <p className="text-indigo-200 text-sm">
              <span className="text-white font-semibold">2,400+</span> teams already onboard
            </p>
          </motion.div>
        </motion.div>

        {/* Bottom tagline */}
        <motion.p
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="relative z-10 text-indigo-400 text-xs"
        >
          © {new Date().getFullYear()} {APP_NAME}. All rights reserved.
        </motion.p>
      </motion.aside>

      {/* ── Right panel — form ── */}
      <div className="flex-1 flex items-center justify-center px-6 py-16 sm:px-10">
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="flex lg:hidden items-center gap-2 mb-8">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-md">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-lg text-slate-900">{APP_NAME}</span>
          </div>

          {/* Heading */}
          <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="mb-8">
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Welcome back</h1>
            <p className="text-slate-500 text-sm">
              Sign in to your account to access your dashboard.
            </p>
          </motion.div>

          {/* Social sign-in */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 gap-3 mb-6"
          >
            {[
              { icon: Github, label: "GitHub" },
              { icon: Chrome, label: "Google" },
            ].map(({ icon: Icon, label }) => (
              <motion.button
                key={label}
                variants={fadeInUp}
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium shadow-sm transition-colors"
              >
                <Icon className="w-4 h-4" />
                {label}
              </motion.button>
            ))}
          </motion.div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-slate-200" />
            <span className="text-xs text-slate-400 font-medium">or continue with email</span>
            <div className="flex-1 h-px bg-slate-200" />
          </div>

          {/* Error banner */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-start gap-2.5 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-5 text-sm"
            >
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <span>{error}</span>
            </motion.div>
          )}

          {/* Form */}
          <motion.form
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5"
          >
            {/* Email */}
            <motion.div variants={fadeInUp} className="space-y-1.5">
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@company.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400 transition-all shadow-sm"
                />
              </div>
            </motion.div>

            {/* Password */}
            <motion.div variants={fadeInUp} className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                  Password
                </label>
                <Link
                  href="#"
                  className="text-xs text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-400 transition-all shadow-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </motion.div>

            {/* Remember me */}
            <motion.div variants={fadeInUp} className="flex items-center gap-2.5">
              <button
                type="button"
                role="checkbox"
                aria-checked={rememberMe}
                onClick={() => setRememberMe((v) => !v)}
                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0 ${
                  rememberMe
                    ? "bg-indigo-600 border-indigo-600"
                    : "bg-white border-slate-300 hover:border-indigo-400"
                }`}
              >
                {rememberMe && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 12 12">
                    <path
                      d="M2 6l3 3 5-5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </button>
              <span className="text-sm text-slate-600 select-none cursor-pointer" onClick={() => setRememberMe((v) => !v)}>
                Remember me for 30 days
              </span>
            </motion.div>

            {/* Submit */}
            <motion.div variants={fadeInUp}>
              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-semibold text-sm shadow-md shadow-indigo-500/25 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                    </svg>
                    Signing in…
                  </>
                ) : (
                  <>
                    Sign in
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </motion.div>
          </motion.form>

          {/* Sign up link */}
          <motion.p
            variants={fadeInUp}
            initial="hidden"
            animate="visible"
            className="mt-6 text-center text-sm text-slate-500"
          >
            Don&apos;t have an account?{" "}
            <Link
              href="/sign-up"
              className="text-indigo-600 hover:text-indigo-700 font-semibold transition-colors"
            >
              Create one free
            </Link>
          </motion.p>

          {/* Demo hint */}
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="mt-6 p-4 rounded-xl bg-indigo-50 border border-indigo-100"
          >
            <p className="text-xs text-indigo-700 font-semibold mb-1">Demo credentials</p>
            <p className="text-xs text-indigo-600">
              Email: <span className="font-mono font-medium">demo@pulseanalytics.io</span>
            </p>
            <p className="text-xs text-indigo-600">
              Password: <span className="font-mono font-medium">password</span>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </main>
  );
}