"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowLeft, ChevronDown } from "lucide-react";
import { StepIndicator } from "@/components/onboarding/StepIndicator";
import { AdinkraDecor } from "@/components/onboarding/AdinkraDecor";

const AFRICAN_COUNTRIES = [
  "Nigeria", "Ghana", "Kenya", "South Africa", "Ethiopia", "Tanzania",
  "Uganda", "Rwanda", "Senegal", "Cameroon", "Côte d'Ivoire", "Zimbabwe",
  "Zambia", "Mozambique", "Angola", "DR Congo", "Sudan", "Egypt", "Morocco",
  "Tunisia", "Algeria", "Mali", "Burkina Faso", "Benin", "Togo",
  "Sierra Leone", "Liberia", "Guinea", "Gambia", "Mauritius",
  "Madagascar", "Botswana", "Namibia", "Malawi", "Somalia",
];

const DIASPORA_COUNTRIES = [
  "United States", "United Kingdom", "Canada", "France", "Germany",
  "Netherlands", "Italy", "Portugal", "Spain", "Australia", "Brazil",
  "Jamaica", "Trinidad & Tobago", "Other",
];

export default function AboutStep() {
  const router = useRouter();
  const [form, setForm] = useState({ age: "", country: "", city: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const saved = localStorage.getItem("onboarding_about");
    if (saved) setForm(JSON.parse(saved));
  }, []);

  function validate() {
    const e: Record<string, string> = {};
    const age = parseInt(form.age);
    if (!form.age || isNaN(age) || age < 35 || age > 100)
      e.age = "Please enter a valid age (must be 35 or above)";
    if (!form.country) e.country = "Please select your country";
    if (!form.city.trim()) e.city = "City is required";
    return e;
  }

  function handleSubmit(ev: React.FormEvent) {
    ev.preventDefault();
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    localStorage.setItem("onboarding_about", JSON.stringify(form));
    router.push("/onboarding/photo");
  }

  function set(field: string, value: string) {
    setForm((p) => ({ ...p, [field]: value }));
    setErrors((p) => ({ ...p, [field]: "" }));
  }

  const inputCls =
    "w-full bg-forest-950 border border-forest-600 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-500/20 text-cream-100 placeholder:text-muted-600 rounded-xl px-4 py-3 transition-all duration-200";

  return (
    <div className="min-h-screen bg-forest-900 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <AdinkraDecor className="absolute top-8 right-6 text-gold-500 opacity-5" size={220} />
      <AdinkraDecor className="absolute bottom-8 left-6 text-forest-600 opacity-5" size={160} />

      <div className="w-full max-w-md relative z-10 animate-fade-up">
        <Link
          href="/onboarding/account"
          className="inline-flex items-center gap-2 text-muted-400 hover:text-cream-200 text-sm mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>

        <StepIndicator current={2} total={4} />

        <div className="bg-forest-800 border border-forest-700 rounded-2xl p-8 mt-5 shadow-2xl shadow-forest-950/60">
          <div className="h-1 w-10 bg-gold-500 rounded-full mb-6" />

          <h1 className="font-serif text-2xl font-bold text-cream-50">About You</h1>
          <p className="text-muted-400 text-sm mt-2 leading-relaxed">
            Help us personalise your experience on the platform.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5" noValidate>
            {/* Age */}
            <div>
              <label className="block text-sm font-medium text-cream-200 mb-2">
                Your Age
              </label>
              <input
                type="number"
                min="35"
                max="100"
                value={form.age}
                onChange={(e) => set("age", e.target.value)}
                placeholder="e.g. 42"
                className={inputCls}
              />
              {errors.age && (
                <p className="text-kente-400 text-xs mt-1.5">{errors.age}</p>
              )}
            </div>

            {/* Country */}
            <div>
              <label className="block text-sm font-medium text-cream-200 mb-2">
                Country
              </label>
              <div className="relative">
                <select
                  value={form.country}
                  onChange={(e) => set("country", e.target.value)}
                  className={`${inputCls} appearance-none pr-10`}
                >
                  <option value="" disabled className="text-muted-600 bg-forest-950">
                    Select your country…
                  </option>
                  <optgroup label="Africa" className="bg-forest-950 text-muted-300">
                    {AFRICAN_COUNTRIES.map((c) => (
                      <option key={c} value={c} className="bg-forest-950 text-cream-100">
                        {c}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Diaspora" className="bg-forest-950 text-muted-300">
                    {DIASPORA_COUNTRIES.map((c) => (
                      <option key={c} value={c} className="bg-forest-950 text-cream-100">
                        {c}
                      </option>
                    ))}
                  </optgroup>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-500 pointer-events-none" />
              </div>
              {errors.country && (
                <p className="text-kente-400 text-xs mt-1.5">{errors.country}</p>
              )}
            </div>

            {/* City */}
            <div>
              <label className="block text-sm font-medium text-cream-200 mb-2">
                City
              </label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => set("city", e.target.value)}
                placeholder="e.g. Lagos, London, Atlanta"
                className={inputCls}
              />
              {errors.city && (
                <p className="text-kente-400 text-xs mt-1.5">{errors.city}</p>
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
        </div>
      </div>
    </div>
  );
}
