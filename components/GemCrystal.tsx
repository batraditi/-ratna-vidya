"use client";

interface GemCrystalProps {
  color: string;
  size?: number;
  animate?: boolean;
}

export default function GemCrystal({ color, size = 120, animate = true }: GemCrystalProps) {
  const id = `gem-${color.replace('#', '')}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={animate ? "animate-gem-pulse" : ""}
      style={{ color }}
    >
      <defs>
        <radialGradient id={`${id}-glow`} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="white" stopOpacity="0.6" />
          <stop offset="40%" stopColor={color} stopOpacity="0.9" />
          <stop offset="100%" stopColor={color} stopOpacity="0.3" />
        </radialGradient>
        <radialGradient id={`${id}-inner`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="white" stopOpacity="0.8" />
          <stop offset="50%" stopColor={color} stopOpacity="0.6" />
          <stop offset="100%" stopColor={color} stopOpacity="1" />
        </radialGradient>
        <filter id={`${id}-blur`}>
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Outer glow halo */}
      <ellipse cx="60" cy="62" rx="44" ry="40" fill={color} opacity="0.12" />
      <ellipse cx="60" cy="62" rx="36" ry="33" fill={color} opacity="0.1" />

      {/* Main gem body — octagonal diamond cut */}
      {/* Crown: top facets */}
      <polygon
        points="60,12 82,34 72,52 48,52 38,34"
        fill={`url(#${id}-inner)`}
        stroke={color}
        strokeWidth="0.5"
        strokeOpacity="0.5"
      />
      {/* Pavilion: lower facets */}
      <polygon
        points="48,52 72,52 82,34 90,58 60,102 30,58 38,34"
        fill={`url(#${id}-glow)`}
        stroke={color}
        strokeWidth="0.5"
        strokeOpacity="0.4"
      />

      {/* Internal cut lines for realism */}
      <line x1="60" y1="12" x2="60" y2="102" stroke="white" strokeWidth="0.4" strokeOpacity="0.15" />
      <line x1="48" y1="52" x2="60" y2="12" stroke="white" strokeWidth="0.4" strokeOpacity="0.2" />
      <line x1="72" y1="52" x2="60" y2="12" stroke="white" strokeWidth="0.4" strokeOpacity="0.2" />
      <line x1="48" y1="52" x2="30" y2="58" stroke="white" strokeWidth="0.4" strokeOpacity="0.1" />
      <line x1="72" y1="52" x2="90" y2="58" stroke="white" strokeWidth="0.4" strokeOpacity="0.1" />

      {/* Girdle highlight */}
      <polygon
        points="48,52 72,52 82,34 38,34"
        fill="white"
        opacity="0.06"
      />

      {/* Specular highlight — top left face */}
      <polygon
        points="60,16 70,32 60,40 52,30"
        fill="white"
        opacity="0.35"
      />

      {/* Small inner sparkle */}
      <circle cx="56" cy="26" r="2.5" fill="white" opacity="0.7" />
      <circle cx="64" cy="36" r="1.5" fill="white" opacity="0.5" />

      {/* Bottom apex glint */}
      <circle cx="60" cy="98" r="1.5" fill="white" opacity="0.4" />
    </svg>
  );
}
