"use client";

import { GemstoneRecommendation, UserProfile } from "@/types";
import ResultCard from "./ResultCard";
import GemCrystal from "./GemCrystal";

interface ResultsViewProps {
  recommendations: GemstoneRecommendation[];
  profile: UserProfile;
  onReset: () => void;
}

export default function ResultsView({ recommendations, profile, onReset }: ResultsViewProps) {
  return (
    <div className="animate-fade-up">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="flex justify-center gap-4 mb-6">
          {recommendations.map((rec) => (
            <GemCrystal
              key={rec.gemstone.id}
              color={rec.gemstone.color}
              size={50}
              animate={false}
            />
          ))}
        </div>

        <p className="text-xs tracking-[0.25em] uppercase text-[var(--lavender)] mb-3">
          Your Sacred Triad
        </p>
        <h2 className="font-display text-4xl font-light text-[var(--pearl)] mb-3">
          The Stones Chosen for You
        </h2>
        <p className="text-[var(--pearl-dim)] text-sm max-w-md mx-auto leading-relaxed">
          Based on your {profile.zodiac} birth sign, {profile.planet} ruling planet, and {profile.nakshatra} nakshatra — three gemstones have emerged from the cosmic record.
        </p>
      </div>

      {/* Profile summary */}
      <div className="glass-card rounded-xl p-4 max-w-2xl mx-auto mb-8 flex flex-wrap gap-4 justify-center">
        {[
          { label: "Zodiac", value: profile.zodiac },
          { label: "Planet", value: profile.planet },
          { label: "Nakshatra", value: profile.nakshatra },
          { label: "Intentions", value: `${profile.needs?.length} selected` },
        ].map(({ label, value }) => (
          <div key={label} className="text-center px-4">
            <p className="text-xs tracking-[0.15em] uppercase text-[var(--lavender-dim)] mb-1">{label}</p>
            <p className="text-sm text-[var(--pearl)] font-medium">{value}</p>
          </div>
        ))}
      </div>

      {/* Recommendation cards */}
      <div className="max-w-2xl mx-auto space-y-4 mb-10">
        {recommendations.map((rec, i) => (
          <ResultCard
            key={rec.gemstone.id}
            recommendation={rec}
            rank={i + 1}
            delay={i * 150}
          />
        ))}
      </div>

      {/* Disclaimer */}
      <div className="text-center max-w-lg mx-auto mb-8">
        <p className="text-xs text-[var(--lavender-dim)] leading-relaxed">
          These recommendations are for educational and spiritual exploration purposes.
          Always consult a qualified Vedic astrologer before purchasing or wearing gemstones,
          especially for therapeutic or remedial purposes.
        </p>
      </div>

      {/* Reset */}
      <div className="text-center">
        <button className="btn-ghost" onClick={onReset}>
          ← Begin a New Reading
        </button>
      </div>
    </div>
  );
}
