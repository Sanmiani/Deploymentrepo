"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle, ArrowRight, Loader2, AlertCircle, RefreshCw } from "lucide-react";
import { AdinkraDecor } from "@/components/onboarding/AdinkraDecor";
import { supabase } from "@/lib/supabase";

type Status = "loading" | "success" | "error";

function dataUrlToBlob(dataUrl: string): Blob {
  const [header, base64] = dataUrl.split(",");
  const mime = header.match(/:(.*?);/)?.[1] ?? "image/jpeg";
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}

export default function CompletePage() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("loading");
  const [firstName, setFirstName] = useState("");
  const [interestCount, setInterestCount] = useState(0);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    submitOnboarding();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function submitOnboarding() {
    setStatus("loading");
    setErrorMsg("");

    try {
      // ── Gather localStorage data ──────────────────────────────
      const accountRaw   = localStorage.getItem("onboarding_account");
      const aboutRaw     = localStorage.getItem("onboarding_about");
      const photoRaw     = localStorage.getItem("onboarding_photo");
      const interestsRaw = localStorage.getItem("onboarding_interests");

      if (!accountRaw || !aboutRaw || !interestsRaw) {
        router.push("/onboarding");
        return;
      }

      const account   = JSON.parse(accountRaw)   as { fullName: string; email: string; password: string };
      const about     = JSON.parse(aboutRaw)     as { age: string; country: string; city: string };
      const interests = JSON.parse(interestsRaw) as string[];

      setFirstName(account.fullName?.split(" ")[0] ?? "");
      setInterestCount(interests.length);

      // ── 1. Sign up via Supabase Auth ──────────────────────────
      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: account.email,
        password: account.password,
        options: {
          data: { full_name: account.fullName },
        },
      });

      if (authError) throw new Error(authError.message);

      const userId = authData.user?.id;
      if (!userId) throw new Error("Sign-up did not return a user. Please try again.");

      // ── 2. Upload avatar (non-critical — skipped if it fails) ─
      let avatarUrl: string | null = null;
      if (photoRaw) {
        const blob = dataUrlToBlob(photoRaw);
        const ext  = blob.type.split("/")[1] || "jpg";
        const path = `${userId}/avatar.${ext}`;

        const { error: uploadError } = await supabase.storage
          .from("avatars")
          .upload(path, blob, { upsert: true, contentType: blob.type });

        if (!uploadError) {
          const { data: urlData } = supabase.storage
            .from("avatars")
            .getPublicUrl(path);
          avatarUrl = urlData.publicUrl;
        }
      }

      // ── 3. Insert profile row ─────────────────────────────────
      const { error: profileError } = await supabase.from("profiles").insert({
        id:         userId,
        full_name:  account.fullName,
        age:        parseInt(about.age),
        country:    about.country,
        city:       about.city,
        avatar_url: avatarUrl,
        interests,
      });

      if (profileError) throw new Error(profileError.message);

      // ── 4. Clear localStorage ─────────────────────────────────
      ["onboarding_account", "onboarding_about", "onboarding_photo", "onboarding_interests"]
        .forEach((k) => localStorage.removeItem(k));

      setStatus("success");

    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("error");
    }
  }

  // ── Loading screen ────────────────────────────────────────────
  if (status === "loading") {
    return (
      <div className="min-h-screen bg-forest-900 flex items-center justify-center px-6">
        <div className="text-center space-y-5 animate-fade-up">
          <Loader2 className="w-12 h-12 text-gold-500 animate-spin mx-auto" />
          <p className="font-serif text-xl text-cream-200">Setting up your profile…</p>
          <p className="text-muted-500 text-sm">This will only take a moment.</p>
        </div>
      </div>
    );
  }

  // ── Error screen ──────────────────────────────────────────────
  if (status === "error") {
    return (
      <div className="min-h-screen bg-forest-900 flex items-center justify-center px-6">
        <div className="text-center max-w-md space-y-5 animate-fade-up">
          <div className="w-20 h-20 bg-kente-900 border-2 border-kente-700/50 rounded-full flex items-center justify-center mx-auto">
            <AlertCircle className="w-10 h-10 text-kente-400" />
          </div>
          <h2 className="font-serif text-2xl font-bold text-cream-50">Something went wrong</h2>
          <p className="text-muted-400 text-sm leading-relaxed bg-forest-800 border border-forest-700 rounded-xl px-4 py-3">
            {errorMsg}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              onClick={submitOnboarding}
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold px-6 py-3 rounded-xl transition-all duration-200 hover:scale-[1.02]"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
            <Link
              href="/onboarding/interests"
              className="text-muted-400 hover:text-cream-200 text-sm transition-colors"
            >
              ← Go back
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // ── Success screen ────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-forest-900 flex flex-col relative overflow-hidden">
      <div className="h-3 w-full kente-stripe flex-shrink-0" />

      <div className="absolute inset-0 pointer-events-none select-none">
        <AdinkraDecor className="absolute top-10 right-6 text-gold-500 opacity-10" size={180} />
        <AdinkraDecor className="absolute bottom-10 left-6 text-forest-500 opacity-15" size={140} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold-500 opacity-5 rounded-full blur-3xl" />
      </div>

      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="text-center max-w-lg relative z-10 animate-fade-up">
          <div className="flex items-center justify-center mb-8">
            <div className="w-24 h-24 bg-forest-800 border-2 border-gold-500/50 rounded-full flex items-center justify-center shadow-2xl shadow-forest-950/60">
              <CheckCircle className="w-12 h-12 text-gold-500" />
            </div>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-cream-50 leading-tight">
            {firstName ? `Welcome, ${firstName}!` : "Welcome!"}
          </h1>

          <div className="flex items-center justify-center gap-3 my-7">
            <div className="w-14 h-px bg-gold-500 opacity-50" />
            <div className="w-2 h-2 bg-gold-500 rounded-full" />
            <div className="w-14 h-px bg-gold-500 opacity-50" />
          </div>

          <p className="text-cream-200 text-xl sm:text-2xl font-serif italic leading-relaxed">
            "You're now part of the brotherhood."
          </p>

          <p className="text-muted-400 mt-5 text-base leading-relaxed">
            Your profile is live. Explore your community, access AI-powered lifestyle insights,
            and connect with men building intentional lives.
          </p>

          {interestCount > 0 && (
            <div className="mt-6 inline-flex items-center gap-2 bg-forest-800 border border-forest-700 rounded-full px-4 py-2">
              <span className="text-gold-400 text-sm font-medium">
                {interestCount} interest{interestCount !== 1 ? "s" : ""}
              </span>
              <span className="text-muted-500 text-sm">added to your profile</span>
            </div>
          )}

          <div className="mt-10">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-3 bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold px-9 py-4 rounded-xl text-lg transition-all duration-200 hover:scale-105 active:scale-95 shadow-xl shadow-gold-500/20"
            >
              Enter the Community
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-6 mt-14 border-t border-forest-700/60 pt-8">
            {[
              { number: "2,400+", label: "Members" },
              { number: "35+",    label: "Countries" },
              { number: "100+",   label: "AI Topics" },
            ].map(({ number, label }) => (
              <div key={label} className="text-center">
                <div className="font-serif text-gold-400 font-bold text-2xl">{number}</div>
                <div className="text-muted-400 text-xs mt-1 uppercase tracking-wider">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="h-3 w-full kente-stripe flex-shrink-0" />
    </div>
  );
}
