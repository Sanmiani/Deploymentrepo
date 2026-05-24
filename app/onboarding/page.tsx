import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AdinkraDecor } from "@/components/onboarding/AdinkraDecor";

export default function OnboardingWelcome() {
  return (
    <div className="min-h-screen bg-forest-900 flex flex-col relative overflow-hidden">
      {/* Kente stripe — top */}
      <div className="h-3 w-full kente-stripe flex-shrink-0" />

      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <AdinkraDecor
          className="absolute top-10 right-6 text-gold-500 opacity-10"
          size={180}
        />
        <AdinkraDecor
          className="absolute bottom-10 left-6 text-forest-500 opacity-15"
          size={140}
        />
        {/* Radial glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-forest-700 opacity-20 rounded-full blur-3xl" />
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="text-center max-w-lg relative z-10 animate-fade-up">
          {/* Logo mark */}
          <div className="flex items-center justify-center mb-8">
            <div className="relative inline-flex">
              <AdinkraDecor className="text-gold-500 opacity-90" size={60} />
              <span className="absolute inset-0 flex items-center justify-center font-serif font-extrabold text-gold-400 text-[10px] leading-none">
                35+
              </span>
            </div>
          </div>

          {/* Brand */}
          <h1 className="font-serif text-5xl sm:text-6xl font-bold text-cream-50 leading-tight">
            35+{" "}
            <span className="text-gold-400">Afrimen</span>
          </h1>

          {/* Gold divider */}
          <div className="flex items-center justify-center gap-3 my-7">
            <div className="w-14 h-px bg-gold-500 opacity-50" />
            <div className="w-2 h-2 bg-gold-500 rounded-full" />
            <div className="w-14 h-px bg-gold-500 opacity-50" />
          </div>

          {/* Tagline */}
          <p className="text-cream-200 text-xl sm:text-2xl font-serif italic leading-relaxed">
            "Built for the African man who has arrived."
          </p>

          {/* Sub-tagline */}
          <p className="text-muted-400 mt-5 text-base leading-relaxed">
            Community · Culture · AI-powered insights for men 35 and above.
          </p>

          {/* CTA */}
          <div className="mt-10 flex flex-col items-center gap-4">
            <Link
              href="/onboarding/account"
              className="inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold px-9 py-4 rounded-xl text-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-xl shadow-gold-500/20"
            >
              Begin Your Journey
              <ArrowRight className="w-5 h-5" />
            </Link>

            <Link
              href="/login"
              className="text-muted-400 hover:text-cream-200 text-sm transition-colors duration-200"
            >
              Already a member?{" "}
              <span className="text-gold-400 underline underline-offset-4">
                Sign in
              </span>
            </Link>
          </div>

          {/* Three pillars */}
          <div className="grid grid-cols-3 gap-6 mt-14 border-t border-forest-700/60 pt-8">
            {[
              { icon: "🤝", label: "Community" },
              { icon: "🌍", label: "Culture" },
              { icon: "🤖", label: "AI Insights" },
            ].map(({ icon, label }) => (
              <div key={label} className="text-center">
                <div className="text-3xl mb-2">{icon}</div>
                <div className="text-muted-400 text-xs font-medium uppercase tracking-widest">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Kente stripe — bottom */}
      <div className="h-3 w-full kente-stripe flex-shrink-0" />
    </div>
  );
}
