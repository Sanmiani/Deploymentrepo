"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, ArrowRight, ArrowLeft } from "lucide-react";
import { StepIndicator } from "@/components/onboarding/StepIndicator";
import { AdinkraDecor } from "@/components/onboarding/AdinkraDecor";

export default function AccountStep() {
  const router = useRouter();
  const [showPwd, setShowPwd] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  function validate() {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!/\S+@\S+\.\S+/.test(form.email)) e.email = "Enter a valid email address";
    if (form.password.length < 8) e.password = "Password must be at least 8 characters";
    return e;
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    localStorage.setItem("onboarding_account", JSON.stringify(form));
    router.push("/onboarding/about");
  }

  function set(field: string, value: string) {
    setForm((p) => ({ ...p, [field]: value }));
    setErrors((p) => ({ ...p, [field]: "" }));
  }

  return (
    <div className="min-h-screen bg-forest-900 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <AdinkraDecor
        className="absolute top-8 right-6 text-gold-500 opacity-5"
        size={220}
      />
      <AdinkraDecor
        className="absolute bottom-8 left-6 text-forest-600 opacity-5"
        size={160}
      />

      <div className="w-full max-w-md relative z-10 animate-fade-up">
        <Link
          href="/onboarding"
          className="inline-flex items-center gap-2 text-muted-400 hover:text-cream-200 text-sm mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>

        <StepIndicator current={1} total={4} />

        <div className="bg-forest-800 border border-forest-700 rounded-2xl p-8 mt-5 shadow-2xl shadow-forest-950/60">
          <div className="h-1 w-10 bg-gold-500 rounded-full mb-6" />

          <h1 className="font-serif text-2xl font-bold text-cream-50">
            Create Your Account
          </h1>
          <p className="text-muted-400 text-sm mt-2 leading-relaxed">
            Join a growing community of African men building intentional lives.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            {/* Full Name */}
            <div>
              <label className="block text-sm font-medium text-cream-200 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={form.fullName}
                onChange={(e) => set("fullName", e.target.value)}
                placeholder="e.g. Kwame Mensah"
                className="w-full bg-forest-950 border border-forest-600 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 text-cream-100 placeholder:text-muted-600 rounded-xl px-4 py-3 transition-all duration-200"
              />
              {errors.fullName && (
                <p className="text-kente-400 text-xs mt-1.5">{errors.fullName}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-cream-200 mb-2">
                Email Address
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => set("email", e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-forest-950 border border-forest-600 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 text-cream-100 placeholder:text-muted-600 rounded-xl px-4 py-3 transition-all duration-200"
              />
              {errors.email && (
                <p className="text-kente-400 text-xs mt-1.5">{errors.email}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-cream-200 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPwd ? "text" : "password"}
                  value={form.password}
                  onChange={(e) => set("password", e.target.value)}
                  placeholder="Minimum 8 characters"
                  className="w-full bg-forest-950 border border-forest-600 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 text-cream-100 placeholder:text-muted-600 rounded-xl px-4 py-3 pr-12 transition-all duration-200"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd((p) => !p)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-500 hover:text-cream-200 transition-colors"
                >
                  {showPwd ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="text-kente-400 text-xs mt-1.5">{errors.password}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] mt-2 shadow-lg shadow-gold-500/20"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-muted-600 text-xs mt-6">
            By continuing you agree to our{" "}
            <span className="text-gold-500 underline cursor-pointer hover:text-gold-400">
              Terms
            </span>{" "}
            and{" "}
            <span className="text-gold-500 underline cursor-pointer hover:text-gold-400">
              Privacy Policy
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
