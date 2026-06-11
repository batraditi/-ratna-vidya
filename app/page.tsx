"use client";

import { useState } from "react";
import { UserProfile, GemstoneRecommendation } from "@/types";
import AstrologyStep from "@/components/AstrologyStep";
import NeedsStep from "@/components/NeedsStep";
import LoadingOracle from "@/components/LoadingOracle";
import ResultsView from "@/components/ResultsView";

type AppStep = "astrology" | "needs" | "loading" | "results";

const DEFAULT_PROFILE: UserProfile = {
  zodiac: "",
  planet: "",
  nakshatra: "",
  needs: [],
};

export default function Home() {
  const [step, setStep] = useState<AppStep>("astrology");
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [recommendations, setRecommendations] = useState<GemstoneRecommendation[]>([]);
  const [error, setError] = useState<string | null>(null);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  };

  const fetchRecommendations = async () => {
    setStep("loading");
    setError(null);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      });
      if (!res.ok) throw new Error("Failed to fetch recommendations");
      const data = await res.json();
      setRecommendations(data.recommendations);
      setStep("results");
    } catch {
      setError("The oracle encountered a disturbance. Please try again.");
      setStep("needs");
    }
  };

  const reset = () => {
    setProfile(DEFAULT_PROFILE);
    setRecommendations([]);
    setError(null);
    setStep("astrology");
  };

  const stepNumber = step === "astrology" ? 0 : step === "needs" ? 1 : 2;

  return (
    <main className="relative z-10 min-h-screen">
      <header className="text-center pt-12 pb-6 px-6">
        <div className="inline-flex items-center gap-2 text-[var(--lavender-dim)] text-xs tracking-[0.3em] uppercase mb-5">
          <span>✦</span>
          <span>Vedic Gemstone Oracle</span>
          <span>✦</span>
        </div>
        <h1 className="font-display text-5xl md:text-6xl font-light mb-2">
          <span className="text-shimmer">Ratna Vidya</span>
        </h1>
        <p className="font-display italic text-[var(--lavender)] text-lg font-light">
          The Science of Sacred Stones
        </p>
      </header>

      {step !== "loading" && step !== "results" && (
        <div className="flex justify-center items-center gap-2 mb-10">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`step-dot ${i === stepNumber ? "active" : i < stepNumber ? "done" : ""}`}
            />
          ))}
        </div>
      )}

      {error && (
        <div className="max-w-md mx-auto mb-6 px-4">
          <div className="rounded-xl p-4 border border-red-500/30 bg-red-500/10 text-center">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        </div>
      )}

      <div className="px-4 pb-16 max-w-3xl mx-auto">
        {step === "astrology" && (
          <AstrologyStep
            profile={profile}
            onChange={updateProfile}
            onNext={() => setStep("needs")}
          />
        )}
        {step === "needs" && (
          <NeedsStep
            profile={profile}
            onChange={updateProfile}
            onNext={fetchRecommendations}
            onBack={() => setStep("astrology")}
          />
        )}
        {step === "loading" && <LoadingOracle />}
        {step === "results" && (
          <ResultsView
            recommendations={recommendations}
            profile={profile}
            onReset={reset}
          />
        )}
      </div>

      <footer className="text-center pb-8 text-[var(--lavender-dim)] text-xs tracking-wider">
        <p>✦ &nbsp; Built with ancient wisdom &nbsp; ✦</p>
      </footer>
    </main>
  );
}
