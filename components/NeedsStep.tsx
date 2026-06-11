"use client";

import { UserProfile, NEEDS_OPTIONS } from "@/types";

interface NeedsStepProps {
  profile: UserProfile;
  onChange: (updates: Partial<UserProfile>) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function NeedsStep({ profile, onChange, onNext, onBack }: NeedsStepProps) {
  const toggleNeed = (needId: string) => {
    const current = profile.needs || [];
    const updated = current.includes(needId)
      ? current.filter((n) => n !== needId)
      : [...current, needId];
    onChange({ needs: updated });
  };

  const canProceed = profile.needs && profile.needs.length > 0;

  return (
    <div className="animate-fade-up">
      <div className="text-center mb-10">
        <p className="text-xs tracking-[0.25em] uppercase text-[var(--lavender)] mb-3">Step Two</p>
        <h2 className="font-display text-4xl font-light text-[var(--pearl)] mb-3">
          Your Current Intentions
        </h2>
        <p className="text-[var(--pearl-dim)] text-sm max-w-sm mx-auto leading-relaxed">
          Select what you seek to cultivate or heal. Your gemstones will be chosen to amplify these specific energies.
        </p>
      </div>

      <div className="flex flex-wrap gap-3 justify-center max-w-xl mx-auto mb-8">
        {NEEDS_OPTIONS.map((need) => (
          <button
            key={need.id}
            className={`need-pill ${profile.needs?.includes(need.id) ? "selected" : ""}`}
            onClick={() => toggleNeed(need.id)}
          >
            <span className="mr-1.5">{need.emoji}</span>
            {need.label}
          </button>
        ))}
      </div>

      {profile.needs && profile.needs.length > 0 && (
        <div className="glass-card rounded-xl p-4 max-w-md mx-auto mb-8 text-center animate-scale-in">
          <p className="text-xs tracking-[0.15em] uppercase text-[var(--lavender)] mb-2">
            {profile.needs.length} intention{profile.needs.length !== 1 ? "s" : ""} selected
          </p>
          <p className="text-[var(--pearl-dim)] text-sm">
            {profile.needs
              .map((id) => NEEDS_OPTIONS.find((n) => n.id === id)?.label)
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
      )}

      <div className="flex gap-3 justify-center">
        <button className="btn-ghost" onClick={onBack}>
          ← Back
        </button>
        <button
          className="btn-primary"
          onClick={onNext}
          disabled={!canProceed}
        >
          Reveal My Gemstones ✦
        </button>
      </div>

      {!canProceed && (
        <p className="mt-3 text-center text-xs text-[var(--lavender-dim)]">
          Select at least one intention
        </p>
      )}
    </div>
  );
}
