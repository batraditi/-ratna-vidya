"use client";

import { UserProfile, ZODIAC_SIGNS, PLANETS, NAKSHATRAS } from "@/types";

interface AstrologyStepProps {
  profile: UserProfile;
  onChange: (updates: Partial<UserProfile>) => void;
  onNext: () => void;
}

const ZODIAC_GLYPHS: Record<string, string> = {
  Aries: "♈", Taurus: "♉", Gemini: "♊", Cancer: "♋",
  Leo: "♌", Virgo: "♍", Libra: "♎", Scorpio: "♏",
  Sagittarius: "♐", Capricorn: "♑", Aquarius: "♒", Pisces: "♓"
};

const PLANET_GLYPHS: Record<string, string> = {
  Sun: "☉", Moon: "☽", Mars: "♂", Mercury: "☿",
  Jupiter: "♃", Venus: "♀", Saturn: "♄", Rahu: "☊", Ketu: "☋"
};

export default function AstrologyStep({ profile, onChange, onNext }: AstrologyStepProps) {
  const canProceed = profile.zodiac && profile.planet && profile.nakshatra;

  return (
    <div className="animate-fade-up">
      <div className="text-center mb-10">
        <p className="text-xs tracking-[0.25em] uppercase text-[var(--lavender)] mb-3">Step One</p>
        <h2 className="font-display text-4xl font-light text-[var(--pearl)] mb-3">
          Your Celestial Blueprint
        </h2>
        <p className="text-[var(--pearl-dim)] text-sm max-w-sm mx-auto leading-relaxed">
          In Vedic astrology, your birth chart reveals which gemstones carry the most potent resonance for your energy field.
        </p>
      </div>

      <div className="space-y-5 max-w-md mx-auto">
        {/* Zodiac */}
        <div>
          <label className="block text-xs tracking-[0.15em] uppercase text-[var(--lavender)] mb-2">
            Sun Sign (Rashi)
          </label>
          <div className="relative">
            <select
              className="gem-input pr-10"
              value={profile.zodiac}
              onChange={(e) => onChange({ zodiac: e.target.value })}
            >
              <option value="">Select your zodiac sign</option>
              {ZODIAC_SIGNS.map((sign) => (
                <option key={sign} value={sign}>
                  {ZODIAC_GLYPHS[sign]} {sign}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--lavender-dim)]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          {profile.zodiac && (
            <p className="mt-1.5 text-xs text-[var(--lavender)] ml-1">
              {ZODIAC_GLYPHS[profile.zodiac]} {profile.zodiac} selected
            </p>
          )}
        </div>

        {/* Planet */}
        <div>
          <label className="block text-xs tracking-[0.15em] uppercase text-[var(--lavender)] mb-2">
            Ruling Planet (Graha)
          </label>
          <div className="relative">
            <select
              className="gem-input pr-10"
              value={profile.planet}
              onChange={(e) => onChange({ planet: e.target.value })}
            >
              <option value="">Select your ruling planet</option>
              {PLANETS.map((planet) => (
                <option key={planet} value={planet}>
                  {PLANET_GLYPHS[planet]} {planet}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--lavender-dim)]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Nakshatra */}
        <div>
          <label className="block text-xs tracking-[0.15em] uppercase text-[var(--lavender)] mb-2">
            Birth Nakshatra (Lunar Mansion)
          </label>
          <div className="relative">
            <select
              className="gem-input pr-10"
              value={profile.nakshatra}
              onChange={(e) => onChange({ nakshatra: e.target.value })}
            >
              <option value="">Select your nakshatra</option>
              {NAKSHATRAS.map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[var(--lavender-dim)]">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <p className="mt-1.5 text-xs text-[var(--lavender-dim)] ml-1">
            27 lunar mansions in Vedic astrology — find yours from your birth chart
          </p>
        </div>
      </div>

      <div className="mt-10 text-center">
        <button
          className="btn-primary"
          onClick={onNext}
          disabled={!canProceed}
        >
          Continue to Intentions →
        </button>
        {!canProceed && (
          <p className="mt-3 text-xs text-[var(--lavender-dim)]">
            Please fill in all three fields to continue
          </p>
        )}
      </div>
    </div>
  );
}
