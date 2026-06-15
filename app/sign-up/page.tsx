"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Activity, Eye, EyeOff, Check, ArrowRight, Sparkles, Star, Users, TrendingUp } from 'lucide-react';
import { APP_NAME, APP_TAGLINE } from "@/lib/data";
import { fadeInUp, fadeIn, staggerContainer, scaleIn } from "@/lib/motion";

const plans = [
  {
    id: "free",
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for individuals exploring analytics.",
    features: ["Up to 3 dashboards", "7-day data retention", "Basic charts", "Email support"],
    highlight: false,
    badge: null,
  },
  {
    id: "pro",
    name: "Pro",
    price: "$29",
    period: "per month",
    description: "For growing teams who need deeper insights.",
    features: ["Unlimited dashboards", "1-year data retention", "Advanced charts & exports", "Priority support", "Custom alerts"],
    highlight: true,
    badge: "Most Popular",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: "$99",
    period: "per month",
    description: "For large teams with advanced requirements.",
    features: ["Everything in Pro", "Unlimited data retention", "SSO & SAML", "Dedicated account manager", "SLA guarantee"],
    highlight: false,
    badge: null,
  },
];

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Head of Growth, Luma",
    avatar: "SC",
    text: "Pulse Analytics transformed how we track KPIs. Setup took minutes and the charts are stunning.",
    stars: 5,
  },
  {
    name: "Marcus Webb",
    role: "CTO, Stackflow",
    avatar: "MW",
    text: "Finally a dashboard that doesn't require a PhD to configure. Our whole team loves it.",
    stars: 5,
  },
  {
    name: "Priya Nair",
    role: "Product Manager, Orbit",
    avatar: "PN",
    text: "The real-time revenue tracking alone is worth every penny. Highly recommend.",
    stars: 5,
  },
];

const stats = [
  { icon: Users, label: "Active teams", value: "12,400+" },
  { icon: TrendingUp, label: "Dashboards created", value: "98,000+" },
  { icon: Star, label: "Average rating", value: "4.9 / 5" },
];

export default function SignUpPage() {
  const [selectedPlan, setSelectedPlan] = useState<string>("pro");
  const [step, setStep] = useState<1 | 2>(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    company: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function validateStep1() {
    const newErrors: Record<string, string> = {};
    if (!form.firstName.trim()) newErrors.firstName = "First name is required.";
    if (!form.lastName.trim()) newErrors.lastName = "Last name is required.";
    if (!form.email.trim()) newErrors.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = "Enter a valid email.";
    if (!form.company.trim()) newErrors.company = "Company name is required.";
    return newErrors;
  }

  function validateStep2() {
    const newErrors: Record<string, string> = {};
    if (!form.password) newErrors.password = "Password is required.";
    else if (form.password.length < 8) newErrors.password = "Password must be at least 8 characters.";
    if (!form.confirmPassword) newErrors.confirmPassword = "Please confirm your password.";
    else if (form.password !== form.confirmPassword) newErrors.confirmPassword = "Passwords do not match.";
    if (!agreed) newErrors.agreed = "You must agree to the terms.";
    return newErrors;
  }

  function handleNext(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateStep1();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setStep(2);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validateStep2();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  }

  const selectedPlanData = plans.find((p) => p.id === selectedPlan) ?? plans[1];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-violet-50/20">
      {/* Hero / Header */}
      <section className="pt-24 pb-12 px-4">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-2xl mx-auto text-center"
        >
          <motion.div variants={fadeInUp} className="flex items-center justify-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-slate-900">{APP_NAME}</span>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Start your free account
          </motion.h1>
          <motion.p variants={fadeInUp} className="text-lg text-slate-500 mb-2">
            {APP_TAGLINE} Join over 12,000 teams already using {APP_NAME}.
          </motion.p>
          <motion.p variants={fadeInUp} className="text-sm text-slate-400">
            Already have an account?{" "}
            <Link href="/sign-in" className="text-indigo-600 font-medium hover:underline">
              Sign in
            </Link>
          </motion.p>
        </motion.div>
      </section>

      {/* Stats bar */}
      <motion.section
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="max-w-3xl mx-auto px-4 mb-14"
      >
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={scaleIn}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4 text-center"
            >
              <div className="flex items-center justify-center mb-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center">
                  <stat.icon className="w-4 h-4 text-indigo-600" />
                </div>
              </div>
              <p className="text-lg font-bold text-slate-900">{stat.value}</p>
              <p className="text-xs text-slate-500">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Plan selector */}
      <motion.section
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="max-w-4xl mx-auto px-4 mb-12"
      >
        <motion.h2 variants={fadeInUp} className="text-xl font-bold text-slate-800 text-center mb-6">
          Choose your plan
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {plans.map((plan) => (
            <motion.button
              key={plan.id}
              variants={fadeInUp}
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setSelectedPlan(plan.id)}
              className={`relative text-left rounded-2xl border-2 p-5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-400 ${
                selectedPlan === plan.id
                  ? "border-indigo-500 bg-indigo-50 shadow-md"
                  : "border-slate-200 bg-white hover:border-indigo-300 hover:shadow-sm"
              }`}
            >
              {plan.badge && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                  {plan.badge}
                </span>
              )}
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-slate-900 text-base">{plan.name}</span>
                {selectedPlan === plan.id && (
                  <span className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </span>
                )}
              </div>
              <p className="text-2xl font-extrabold text-slate-900 mb-0.5">
                {plan.price}
                <span className="text-sm font-normal text-slate-400 ml-1">{plan.period}</span>
              </p>
              <p className="text-xs text-slate-500 mb-3">{plan.description}</p>
              <ul className="space-y-1.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-1.5 text-xs text-slate-600">
                    <Check className="w-3.5 h-3.5 text-indigo-500 mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.button>
          ))}
        </div>
      </motion.section>

      {/* Sign-up form */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="max-w-lg mx-auto px-4 mb-16"
      >
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl p-8">
          {/* Step indicator */}
          <div className="flex items-center gap-3 mb-8">
            {[1, 2].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    step >= s
                      ? "bg-gradient-to-br from-indigo-500 to-violet-600 text-white shadow-md"
                      : "bg-slate-100 text-slate-400"
                  }`}
                >
                  {step > s ? <Check className="w-4 h-4" /> : s}
                </div>
                <span className={`text-sm font-medium ${step >= s ? "text-slate-800" : "text-slate-400"}`}>
                  {s === 1 ? "Your details" : "Set password"}
                </span>
                {s < 2 && <div className={`flex-1 h-px w-8 ${step > s ? "bg-indigo-400" : "bg-slate-200"}`} />}
              </div>
            ))}
          </div>

          {submitted ? (
            <motion.div
              variants={scaleIn}
              initial="hidden"
              animate="visible"
              className="text-center py-8"
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center mx-auto mb-5 shadow-lg">
                <Check className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-2">You're all set!</h2>
              <p className="text-slate-500 mb-2">
                Welcome to {APP_NAME}. Your{" "}
                <span className="font-semibold text-indigo-600 capitalize">{selectedPlanData.name}</span> account is ready.
              </p>
              <p className="text-sm text-slate-400 mb-6">
                We've sent a confirmation email to{" "}
                <span className="font-medium text-slate-700">{form.email || "your inbox"}</span>.
              </p>
              <Link href="/dashboard">
                <motion.span
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-shadow cursor-pointer"
                >
                  Go to Dashboard <ArrowRight className="w-4 h-4" />
                </motion.span>
              </Link>
            </motion.div>
          ) : step === 1 ? (
            <form onSubmit={handleNext} noValidate>
              <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <motion.div variants={fadeInUp}>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="firstName">
                      First name
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      autoComplete="given-name"
                      value={form.firstName}
                      onChange={handleChange}
                      placeholder="Jane"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                        errors.firstName ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50 focus:bg-white"
                      }`}
                    />
                    {errors.firstName && <p className="text-xs text-red-500 mt-1">{errors.firstName}</p>}
                  </motion.div>
                  <motion.div variants={fadeInUp}>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="lastName">
                      Last name
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      autoComplete="family-name"
                      value={form.lastName}
                      onChange={handleChange}
                      placeholder="Doe"
                      className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                        errors.lastName ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50 focus:bg-white"
                      }`}
                    />
                    {errors.lastName && <p className="text-xs text-red-500 mt-1">{errors.lastName}</p>}
                  </motion.div>
                </div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="email">
                    Work email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jane@company.com"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                      errors.email ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50 focus:bg-white"
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="company">
                    Company name
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Acme Inc."
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                      errors.company ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50 focus:bg-white"
                    }`}
                  />
                  {errors.company && <p className="text-xs text-red-500 mt-1">{errors.company}</p>}
                </motion.div>

                <motion.div variants={fadeInUp} className="pt-1">
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg transition-shadow text-sm"
                  >
                    Continue <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              </motion.div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="space-y-5">
                <motion.div variants={fadeInUp}>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="block text-sm font-medium text-slate-700" htmlFor="password">
                      Password
                    </label>
                    <span className="text-xs text-slate-400">Min. 8 characters</span>
                  </div>
                  <div className="relative">
                    <input
                      id="password"
                      name="password"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Create a strong password"
                      className={`w-full px-4 py-2.5 pr-11 rounded-xl border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                        errors.password ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50 focus:bg-white"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
                  {form.password && !errors.password && (
                    <div className="mt-2 flex gap-1">
                      {[1, 2, 3, 4].map((i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                            form.password.length >= i * 3
                              ? i <= 1
                                ? "bg-red-400"
                                : i <= 2
                                ? "bg-yellow-400"
                                : i <= 3
                                ? "bg-blue-400"
                                : "bg-green-500"
                              : "bg-slate-200"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5" htmlFor="confirmPassword">
                    Confirm password
                  </label>
                  <div className="relative">
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type={showConfirm ? "text" : "password"}
                      autoComplete="new-password"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      placeholder="Repeat your password"
                      className={`w-full px-4 py-2.5 pr-11 rounded-xl border text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition ${
                        errors.confirmPassword ? "border-red-400 bg-red-50" : "border-slate-200 bg-slate-50 focus:bg-white"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                      aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                    >
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>}
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
                    <div className="flex items-center gap-3 mb-1">
                      <Sparkles className="w-4 h-4 text-indigo-500 shrink-0" />
                      <span className="text-sm font-semibold text-indigo-800">
                        Selected: {selectedPlanData.name} — {selectedPlanData.price}{" "}
                        <span className="font-normal text-indigo-500">{selectedPlanData.period}</span>
                      </span>
                    </div>
                    <p className="text-xs text-indigo-600 ml-7">{selectedPlanData.description}</p>
                  </div>
                </motion.div>

                <motion.div variants={fadeInUp}>
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <div
                      onClick={() => setAgreed((v) => !v)}
                      className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all duration-200 ${
                        agreed
                          ? "bg-indigo-500 border-indigo-500"
                          : "border-slate-300 bg-white group-hover:border-indigo-400"
                      }`}
                    >
                      {agreed && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className="text-sm text-slate-600 leading-relaxed">
                      I agree to the{" "}
                      <Link href="#" className="text-indigo-600 hover:underline font-medium">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="#" className="text-indigo-600 hover:underline font-medium">
                        Privacy Policy
                      </Link>
                      . I understand my data will be processed as described.
                    </span>
                  </label>
                  {errors.agreed && <p className="text-xs text-red-500 mt-1 ml-8">{errors.agreed}</p>}
                </motion.div>

                <motion.div variants={fadeInUp} className="flex gap-3 pt-1">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setStep(1)}
                    className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-semibold text-sm hover:bg-slate-50 transition-colors"
                  >
                    Back
                  </motion.button>
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex-[2] flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold py-3 rounded-xl shadow-md hover:shadow-lg transition-shadow text-sm"
                  >
                    Create account <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </motion.div>
              </motion.div>
            </form>
          )}
        </div>
      </motion.section>

      {/* Testimonials */}
      <motion.section
        variants={staggerContainer}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="max-w-4xl mx-auto px-4 pb-20"
      >
        <motion.h2 variants={fadeInUp} className="text-xl font-bold text-slate-800 text-center mb-8">
          Loved by teams worldwide
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={scaleIn}
              whileHover={{ y: -4, scale: 1.02 }}
              className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 flex flex-col gap-3"
            >
              <div className="flex gap-0.5">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed flex-1">"{t.text}"</p>
              <div className="flex items-center gap-3 pt-1 border-t border-slate-100">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{t.name}</p>
                  <p className="text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}