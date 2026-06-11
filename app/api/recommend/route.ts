import { NextRequest, NextResponse } from "next/server";
import gemstonesData from "@/data/gemstones.json";
import { Gemstone, UserProfile, GemstoneRecommendation } from "@/types";

const gemstones = gemstonesData as Gemstone[];

function scoreGemstone(gemstone: Gemstone, profile: UserProfile): { score: number; matchReasons: string[] } {
  let score = 0;
  const matchReasons: string[] = [];

  // Zodiac match (weight: 30)
  if (profile.zodiac && gemstone.zodiac.includes(profile.zodiac)) {
    score += 30;
    matchReasons.push(`Naturally aligned with ${profile.zodiac}`);
  }

  // Planet match (weight: 25)
  if (profile.planet && gemstone.planet === profile.planet) {
    score += 25;
    matchReasons.push(`Resonates with your ruling planet ${profile.planet}`);
  }

  // Nakshatra match (weight: 20)
  if (profile.nakshatra && gemstone.nakshatras.includes(profile.nakshatra)) {
    score += 20;
    matchReasons.push(`Harmonizes with ${profile.nakshatra} nakshatra`);
  }

  // Needs match (weight: up to 25 based on overlap)
  if (profile.needs && profile.needs.length > 0) {
    const needMatches = profile.needs.filter(need =>
      gemstone.needs.some(gNeed => gNeed.toLowerCase().includes(need.toLowerCase()) || need.toLowerCase().includes(gNeed.toLowerCase()))
    );
    if (needMatches.length > 0) {
      const needScore = Math.min(25, needMatches.length * 10);
      score += needScore;
      matchReasons.push(`Addresses ${needMatches.length} of your stated needs`);
    }
  }

  return { score, matchReasons };
}

async function getAIExplanation(
  gemstone: Gemstone,
  profile: UserProfile,
  matchReasons: string[]
): Promise<string> {
  const prompt = `You are a knowledgeable Vedic astrologer and gemstone therapist. 
  
A user has the following profile:
- Zodiac Sign: ${profile.zodiac || "Not specified"}
- Ruling Planet: ${profile.planet || "Not specified"}  
- Nakshatra: ${profile.nakshatra || "Not specified"}
- Current needs/intentions: ${profile.needs?.join(", ") || "Not specified"}

We are recommending them: ${gemstone.name} (${gemstone.colorName}, associated with ${gemstone.planet})

Match reasons: ${matchReasons.join(", ")}

Write a personal, insightful 2–3 sentence explanation of why this gemstone is well-suited for this person. 
Be warm, specific, and reference their astrological profile. 
Do NOT use generic descriptions — make it feel like personalized guidance from an experienced astrologer.
Keep it under 80 words.`;

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 200,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }

    const data = await response.json();
    return data.content?.[0]?.text || gemstone.description;
  } catch {
    return gemstone.description;
  }
}

export async function POST(req: NextRequest) {
  try {
    const profile: UserProfile = await req.json();

    // Score all gemstones
    const scored = gemstones
      .map((gemstone) => {
        const { score, matchReasons } = scoreGemstone(gemstone, profile);
        return { gemstone, score, matchReasons, aiExplanation: "" };
      })
      .sort((a, b) => b.score - a.score);

    // Take top 3
    const top3 = scored.slice(0, 3);

    // Get AI explanations for top 3 in parallel
    const withExplanations: GemstoneRecommendation[] = await Promise.all(
      top3.map(async (item) => ({
        ...item,
        aiExplanation: await getAIExplanation(item.gemstone, profile, item.matchReasons),
      }))
    );

    return NextResponse.json({ recommendations: withExplanations });
  } catch (error) {
    console.error("Recommendation error:", error);
    return NextResponse.json(
      { error: "Failed to generate recommendations" },
      { status: 500 }
    );
  }
}
