# AI Usage Declaration

## Project: Ratna Vidya — Vedic Gemstone Oracle

---

## AI Tools Used

### 1. Claude (Anthropic) — Development Assistant
**Used for:** Generating the initial project scaffold, component architecture, and code implementation.

**Specific contributions:**
- Suggested the two-step wizard UX pattern (astrology → needs → results)
- Helped design the weighted scoring algorithm for gemstone matching
- Generated the `gemstones.json` data file with Vedic astrology metadata
- Wrote component code for `GemCrystal.tsx`, `ResultCard.tsx`, `LoadingOracle.tsx`
- Created the CSS design system (color tokens, animations, glass card styles)
- Drafted this README and project notes

**Developer review and modifications:**
- All AI-generated code was reviewed and understood before inclusion
- The scoring weights (30/25/20/25) were manually decided based on Vedic astrology priority
- Design aesthetic direction (midnight navy + amethyst + gold palette) was a human design decision
- Gemstone accuracy was cross-referenced with Vedic astrology sources

---

### 2. Claude API (claude-sonnet-4) — Runtime AI Feature
**Used for:** Generating personalized gemstone explanations at runtime when a user submits their profile.

**How it's used:**
- The `/api/recommend` route calls the Anthropic API with a structured prompt
- The prompt includes the user's astrological profile and the matched gemstone's data
- Claude generates a 2–3 sentence personalized reading in the voice of a Vedic astrologer
- This is the **core AI feature** of the application, not just a development aid

**Prompt design:**
```
You are a knowledgeable Vedic astrologer and gemstone therapist.
A user has the following profile: [zodiac, planet, nakshatra, needs]
We are recommending: [gemstone name, color, planet]
Write a personal, insightful 2–3 sentence explanation...
```

**Fallback behavior:**
- If the API call fails, the app falls back to the gemstone's static description from `gemstones.json`
- No user-facing errors related to AI availability

---

## What Was NOT AI-Generated

- The overall project concept and theme ("Vedic Gemstone Oracle")
- The decision to combine astrology + personal needs as dual recommendation drivers
- The product name "Ratna Vidya" (Sanskrit: science of gems)
- The choice of Next.js fullstack with JSON data layer
- The color palette and visual identity direction
- Vedic astrology domain knowledge validation

---

## Transparency Note

This declaration is provided in the spirit of honest engineering practice. AI tools accelerated development significantly — particularly for boilerplate, styling, and component scaffolding. The candidate's contribution was in **directing, reviewing, connecting, and validating** the generated work, and in making the key product and architectural decisions.
