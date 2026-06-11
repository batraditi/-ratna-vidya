export interface Gemstone {
  id: string;
  name: string;
  color: string;
  colorName: string;
  planet: string;
  zodiac: string[];
  nakshatras: string[];
  needs: string[];
  chakra: string;
  element: string;
  hardness: number;
  origin: string;
  description: string;
  benefits: string[];
  wearing: string;
  caution: string;
}

export interface UserProfile {
  zodiac: string;
  planet: string;
  nakshatra: string;
  needs: string[];
  birthDate?: string;
}

export interface GemstoneRecommendation {
  gemstone: Gemstone;
  score: number;
  matchReasons: string[];
  aiExplanation: string;
}

export const ZODIAC_SIGNS = [
  "Aries", "Taurus", "Gemini", "Cancer",
  "Leo", "Virgo", "Libra", "Scorpio",
  "Sagittarius", "Capricorn", "Aquarius", "Pisces"
];

export const PLANETS = [
  "Sun", "Moon", "Mars", "Mercury",
  "Jupiter", "Venus", "Saturn", "Rahu", "Ketu"
];

export const NAKSHATRAS = [
  "Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira",
  "Ardra", "Punarvasu", "Pushya", "Ashlesha", "Magha",
  "Purva Phalguni", "Uttara Phalguni", "Hasta", "Chitra", "Swati",
  "Vishakha", "Anuradha", "Jyeshtha", "Mula", "Purva Ashadha",
  "Uttara Ashadha", "Shravana", "Dhanishtha", "Shatabhisha",
  "Purva Bhadrapada", "Uttara Bhadrapada", "Revati"
];

export const NEEDS_OPTIONS = [
  { id: "anxiety", label: "Anxiety Relief", emoji: "🌊" },
  { id: "energy", label: "Energy & Vitality", emoji: "⚡" },
  { id: "love", label: "Love & Relationships", emoji: "💕" },
  { id: "focus", label: "Focus & Clarity", emoji: "🎯" },
  { id: "confidence", label: "Confidence", emoji: "🦁" },
  { id: "sleep", label: "Better Sleep", emoji: "🌙" },
  { id: "career", label: "Career Growth", emoji: "🚀" },
  { id: "spiritual growth", label: "Spiritual Growth", emoji: "✨" },
  { id: "creativity", label: "Creativity", emoji: "🎨" },
  { id: "protection", label: "Protection", emoji: "🛡️" },
  { id: "prosperity", label: "Prosperity", emoji: "💫" },
  { id: "emotional balance", label: "Emotional Balance", emoji: "⚖️" },
  { id: "intuition", label: "Intuition", emoji: "🔮" },
  { id: "healing", label: "Healing", emoji: "🌿" },
  { id: "communication", label: "Communication", emoji: "💬" },
  { id: "courage", label: "Courage", emoji: "🔥" }
];
