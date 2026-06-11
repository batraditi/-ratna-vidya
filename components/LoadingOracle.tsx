"use client";

import { useEffect, useState } from "react";

const ORACLE_MESSAGES = [
  "Consulting the celestial records...",
  "Aligning planetary resonances...",
  "Scanning the mineral kingdom...",
  "Calculating your vibrational matches...",
  "Channeling ancient gemstone wisdom...",
];

export default function LoadingOracle() {
  const [msgIndex, setMsgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMsgIndex((i) => (i + 1) % ORACLE_MESSAGES.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-20 animate-fade-up">
      {/* Orbital animation */}
      <div className="relative w-32 h-32 mb-10">
        {/* Central orb */}
        <div
          className="absolute inset-0 m-auto w-12 h-12 rounded-full"
          style={{
            background: "radial-gradient(circle at 35% 35%, #E8C87A, #6B3FA0)",
            boxShadow: "0 0 20px rgba(201, 168, 76, 0.5), 0 0 40px rgba(107, 63, 160, 0.3)",
          }}
        />

        {/* Orbiting gems */}
        {["#9B59B6", "#C0392B", "#27AE60"].map((color, i) => (
          <div
            key={color}
            className="absolute inset-0 m-auto w-1 h-1"
            style={{
              animation: `orbit ${6 + i * 2}s linear infinite`,
              animationDelay: `${i * -2}s`,
            }}
          >
            <div
              className="w-3 h-3 rounded-full -translate-x-1/2 -translate-y-1/2"
              style={{
                background: color,
                boxShadow: `0 0 8px ${color}`,
              }}
            />
          </div>
        ))}

        {/* Rotating ring */}
        <svg
          className="absolute inset-0 animate-spin-slow opacity-30"
          viewBox="0 0 128 128"
          fill="none"
        >
          <circle
            cx="64"
            cy="64"
            r="56"
            stroke="url(#ringGrad)"
            strokeWidth="1"
            strokeDasharray="8 4"
          />
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#C9A84C" />
              <stop offset="50%" stopColor="#6B3FA0" />
              <stop offset="100%" stopColor="#C9A84C" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <h3 className="font-display text-2xl text-[var(--pearl)] mb-3">
        The Oracle Speaks
      </h3>

      <p
        key={msgIndex}
        className="text-[var(--lavender)] text-sm animate-fade-up"
        style={{ minHeight: "24px" }}
      >
        {ORACLE_MESSAGES[msgIndex]}
      </p>

      {/* Progress dots */}
      <div className="flex gap-1.5 mt-8">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-1.5 h-1.5 rounded-full bg-[var(--amethyst)]"
            style={{
              animation: `gemPulse 1.2s ease-in-out infinite`,
              animationDelay: `${i * 0.4}s`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
