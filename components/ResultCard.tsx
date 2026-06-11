"use client";

import { useState } from "react";
import { GemstoneRecommendation } from "@/types";
import GemCrystal from "./GemCrystal";

interface ResultCardProps {
  recommendation: GemstoneRecommendation;
  rank: number;
  delay?: number;
}

const RANK_LABELS: Record<number, { label: string; color: string }> = {
  1: { label: "Primary Stone", color: "var(--gold)" },
  2: { label: "Secondary Stone", color: "var(--lavender)" },
  3: { label: "Complementary Stone", color: "var(--pearl-dim)" },
};

export default function ResultCard({ recommendation, rank, delay = 0 }: ResultCardProps) {
  const [expanded, setExpanded] = useState(rank === 1);
  const { gemstone, score, matchReasons, aiExplanation } = recommendation;
  const rankInfo = RANK_LABELS[rank];

  // Score percentage (max possible ~100)
  const scorePercent = Math.min(100, Math.round(score));

  return (
    <div
      className="glass-card rounded-2xl overflow-hidden animate-fade-up"
      style={{
        animationDelay: `${delay}ms`,
        opacity: 0,
        borderColor: rank === 1 ? "rgba(201, 168, 76, 0.3)" : undefined,
        boxShadow: rank === 1 ? `0 4px 32px rgba(${gemstone.color}, 0.15)` : undefined,
      }}
    >
      {/* Header */}
      <div
        className="p-6 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-start gap-5">
          {/* Gem visual */}
          <div className="flex-shrink-0">
            <GemCrystal color={gemstone.color} size={rank === 1 ? 80 : 64} animate={rank === 1} />
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span
                className="text-xs tracking-[0.15em] uppercase font-medium"
                style={{ color: rankInfo.color }}
              >
                {rankInfo.label}
              </span>
              {rank === 1 && (
                <span className="text-xs text-[var(--gold)] opacity-70">✦</span>
              )}
            </div>

            <h3 className="font-display text-2xl font-light text-[var(--pearl)] mb-1">
              {gemstone.name}
            </h3>

            <div className="flex items-center gap-3 text-xs text-[var(--lavender-dim)] mb-3">
              <span>{gemstone.planet}</span>
              <span>·</span>
              <span>{gemstone.chakra} Chakra</span>
              <span>·</span>
              <span>{gemstone.element}</span>
            </div>

            {/* Score bar */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1 rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{
                    width: `${scorePercent}%`,
                    background: `linear-gradient(90deg, ${gemstone.color}, ${rankInfo.color})`,
                  }}
                />
              </div>
              <span className="font-mono-custom text-xs" style={{ color: rankInfo.color }}>
                {scorePercent}%
              </span>
            </div>
          </div>

          {/* Expand chevron */}
          <div
            className="flex-shrink-0 text-[var(--lavender-dim)] transition-transform duration-300"
            style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)" }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <div className="animate-fade-up px-6 pb-6 space-y-5">
          <hr className="gem-divider" />

          {/* Color badge */}
          <div className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full"
              style={{ background: gemstone.color, boxShadow: `0 0 6px ${gemstone.color}` }}
            />
            <span className="text-xs text-[var(--lavender-dim)]">{gemstone.colorName}</span>
            <span className="text-[var(--lavender-dim)] mx-1">·</span>
            <span className="text-xs text-[var(--lavender-dim)]">Hardness {gemstone.hardness}/10</span>
            <span className="text-[var(--lavender-dim)] mx-1">·</span>
            <span className="text-xs text-[var(--lavender-dim)]">{gemstone.origin}</span>
          </div>

          {/* AI explanation */}
          <div
            className="rounded-xl p-4"
            style={{ background: `${gemstone.color}10`, borderLeft: `2px solid ${gemstone.color}60` }}
          >
            <p className="text-xs tracking-[0.12em] uppercase mb-2" style={{ color: gemstone.color }}>
              ✦ Personalized Reading
            </p>
            <p className="text-[var(--pearl)] text-sm leading-relaxed font-display text-lg font-light">
              {aiExplanation}
            </p>
          </div>

          {/* Match reasons */}
          <div>
            <p className="text-xs tracking-[0.15em] uppercase text-[var(--lavender)] mb-3">
              Why This Stone
            </p>
            <div className="space-y-2">
              {matchReasons.map((reason, i) => (
                <div key={i} className="flex items-start gap-2 text-sm text-[var(--pearl-dim)]">
                  <span style={{ color: gemstone.color }} className="mt-0.5 flex-shrink-0">◆</span>
                  {reason}
                </div>
              ))}
            </div>
          </div>

          {/* Benefits */}
          <div>
            <p className="text-xs tracking-[0.15em] uppercase text-[var(--lavender)] mb-3">
              Core Benefits
            </p>
            <div className="grid grid-cols-2 gap-2">
              {gemstone.benefits.map((benefit, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-[var(--pearl-dim)]">
                  <span className="text-[var(--gold)] mt-0.5 flex-shrink-0">✓</span>
                  {benefit}
                </div>
              ))}
            </div>
          </div>

          {/* Wearing guidance */}
          <div className="glass-card rounded-lg p-4">
            <p className="text-xs tracking-[0.15em] uppercase text-[var(--lavender)] mb-2">
              How to Wear
            </p>
            <p className="text-sm text-[var(--pearl-dim)] leading-relaxed">{gemstone.wearing}</p>
          </div>

          {/* Caution */}
          <div className="rounded-lg p-3 border border-amber-500/20 bg-amber-500/5">
            <p className="text-xs text-amber-400/70 leading-relaxed">
              ⚠ {gemstone.caution}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
