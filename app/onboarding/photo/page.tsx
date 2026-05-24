"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, ArrowLeft, Camera, X, Upload } from "lucide-react";
import { StepIndicator } from "@/components/onboarding/StepIndicator";
import { AdinkraDecor } from "@/components/onboarding/AdinkraDecor";

export default function PhotoStep() {
  const router = useRouter();
  const [preview, setPreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    if (!file.type.startsWith("image/")) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("Please choose an image under 5 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setPreview(result);
      localStorage.setItem("onboarding_photo", result);
    };
    reader.readAsDataURL(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  function clearPhoto() {
    setPreview(null);
    localStorage.removeItem("onboarding_photo");
    if (inputRef.current) inputRef.current.value = "";
  }

  function goNext() {
    router.push("/onboarding/interests");
  }

  return (
    <div className="min-h-screen bg-forest-900 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <AdinkraDecor className="absolute top-8 right-6 text-gold-500 opacity-5" size={220} />
      <AdinkraDecor className="absolute bottom-8 left-6 text-forest-600 opacity-5" size={160} />

      <div className="w-full max-w-md relative z-10 animate-fade-up">
        <Link
          href="/onboarding/about"
          className="inline-flex items-center gap-2 text-muted-400 hover:text-cream-200 text-sm mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>

        <StepIndicator current={3} total={4} />

        <div className="bg-forest-800 border border-forest-700 rounded-2xl p-8 mt-5 shadow-2xl shadow-forest-950/60">
          <div className="h-1 w-10 bg-gold-500 rounded-full mb-6" />

          <h1 className="font-serif text-2xl font-bold text-cream-50">Your Profile Photo</h1>
          <p className="text-muted-400 text-sm mt-2 leading-relaxed">
            Add a photo so the community can recognise you.
          </p>

          <div className="mt-8 space-y-5">
            {preview ? (
              /* Preview state */
              <div className="flex flex-col items-center gap-5">
                <div className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={preview}
                    alt="Profile preview"
                    className="w-36 h-36 rounded-full object-cover border-4 border-gold-500/40 shadow-xl shadow-forest-950/60"
                  />
                  <button
                    onClick={clearPhoto}
                    className="absolute -top-2 -right-2 bg-kente-700 hover:bg-kente-600 text-white rounded-full p-1.5 transition-colors shadow-md"
                    aria-label="Remove photo"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
                <p className="text-muted-400 text-sm">Looking great! You can change it any time.</p>
                <button
                  onClick={() => inputRef.current?.click()}
                  className="inline-flex items-center gap-2 text-gold-400 hover:text-gold-300 text-sm underline underline-offset-4 transition-colors"
                >
                  <Upload className="w-4 h-4" />
                  Choose a different photo
                </button>
              </div>
            ) : (
              /* Upload dropzone */
              <div
                role="button"
                tabIndex={0}
                onClick={() => inputRef.current?.click()}
                onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center gap-4 cursor-pointer select-none transition-all duration-200 ${
                  isDragging
                    ? "border-gold-500 bg-gold-500/5 scale-[1.01]"
                    : "border-forest-600 hover:border-forest-500 hover:bg-forest-750"
                }`}
              >
                <div className="w-16 h-16 bg-forest-700 rounded-full flex items-center justify-center">
                  <Camera className="w-7 h-7 text-muted-400" />
                </div>
                <div className="text-center">
                  <p className="text-cream-200 font-medium">Upload a photo</p>
                  <p className="text-muted-500 text-sm mt-1">Drag & drop, or click to browse</p>
                </div>
                <p className="text-muted-600 text-xs">PNG, JPG or WEBP · Max 5 MB</p>
              </div>
            )}

            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
            />

            <button
              onClick={goNext}
              className="w-full bg-gold-500 hover:bg-gold-400 text-forest-950 font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-gold-500/20"
            >
              Continue
              <ArrowRight className="w-4 h-4" />
            </button>

            {!preview && (
              <button
                onClick={goNext}
                className="w-full text-muted-500 hover:text-cream-200 text-sm py-2 transition-colors"
              >
                Skip for now
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
