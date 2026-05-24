"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import { StepIndicator } from "@/components/onboarding/StepIndicator";
import { AdinkraDecor } from "@/components/onboarding/AdinkraDecor";

const INTERESTS = [
  { id: "health",        label: "Health & Wellness",          emoji: "💪" },
  { id: "business",      label: "Business & Entrepreneurship", emoji: "💼" },
  { id: "finance",       label: "Finance & Investing",         emoji: "📈" },
  { id: "family",        label: "Family & Fatherhood",         emoji: "👨‍👧‍👦" },
  { id: "culture",       label: "Culture & Heritage",          emoji: "🌍" },
  { id: "history",       label: "African History",             emoji: "📜" },
  { id: "tech",          label: "Technology & AI",             emoji: "🤖" },
  { id: "fitness",       label: "Fitness & Sports",            emoji: "⚽" },
  { id: "spirituality",  label: "Spirituality & Faith",        emoji: "🙏" },
  { id: "career",        label: "Career & Leadership",         emoji: "🎯" },
  { id: "travel",        label: "Travel & Diaspora",           emoji: "✈️" },
  { id: "music",         label: "Music & Arts",                emoji: "🎵" },
  { id: "politics",      label: "Politics & Society",          emoji: "🗳️" },
  { id: "food",          label: "Food & Nutrition",            emoji: "🍽️" },
  { id: "education",     label: "Education & Mentorship",      emoji: "📚" },
  { id: "relationships", label: "Relationships",               emoji: "❤️" },
  { id: "community",     label: "Community Building",          emoji: "🤝" },
  { id: "mental",        label: "Mental Health",               emoji: "🧠" },
];

const MIN_SELECTED = 3;

export default function InterestsStep() {
  const router = useRouter();
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [error, setError] = useState("");

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
    setError("");
  }

  function handleSubmit() {
    if (selected.size < MIN_SELECTED) {
      setError(`Please select at least ${MIN_SELECTED} interests to continue.`);
      return;
    }
    localStorage.setItem("onboarding_interests", JSON.stringify(Array.from(selected)));
    router.push("/onboarding/complete");
  }

  const remaining = Math.max(0, MIN_SELECTED - selected.size);

  return (
    <div className="min-h-screen bg-forest-900 px-4 py-12 relative overflow-hidden">
      <AdinkraDecor className="absolute top-8 right-6 text-gold-500 opacity-5" size={220} />
      <AdinkraDecor className="absolute bottom-8 left-6 text-forest-600 opacity-5" size={160} />

      <div className="w-full max-w-md mx-auto relative z-10 animate-fade-up">
        <Link
          href="/onboarding/photo"
          className="inline-flex items-center gap-2 text-muted-400 hover:text-cream-200 text-sm mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>

        <StepIndicator current={4} total={4} />

        <div className="bg-forest-800 border border-forest-700 rounded-2xl p-8 mt-5 shadow-2xl shadow-forest-950/60">
          <div className="h-1 w-10 bg-gold-500 rounded-full mb-6" />

          <h1 className="font-serif text-2xl font-bold text-cream-50">Your Interests</h1>
          <p className="text-muted-400 text-sm mt-2 leading-relaxed">
            Pick at least {MIN_SELECTED} topics to personalise your community feed.
          </p>

          <div className="mt-6 flex flex-wrap gap-2.5">
            {INTERESTS.map(({ id, label, emoji }) => {
              const on = selected.has(id);
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => toggle(id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                    on
                      ? "bg-gold-500 border-gold-500 text-forest-950 shadow-md shadow-gold-500/20 scale-[1.03]"
                      : "bg-forest-900 border-forest-600 text-cream-200 hover:border-forest-500 hover:bg-forest-750"
                  }`}
                >
                  <span>{emoji}</span>
                  <span>{label}</span>
                  {on && <Check className="w-3.5 h-3.5 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Counter */}
          <div className="mt-4 flex items-center justify-between text-xs">
            <span className="text-muted-500">
              {selected.size} selected
              {selected.size >= MIN_SELECTED && (
                <span className="text-gold-500 ml-1.5">· minimum reached ✓</span>
              )}
            </span>
            {remaining > 0 && (
              <span className="text-muted-600">
                {remaining} more to go
              </span>
            )}
          </div>

          {error && (
            <p className="text-kente-400 text-xs mt-3">{error}</p>
          )}

          <button
            onClick={handleSubmit}
            className="w-full mt-6 bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-gold-500/20"
          >
            Complete Profile
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
