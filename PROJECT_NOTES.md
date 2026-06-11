# Project Notes — Ratna Vidya

## Tech Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS + custom CSS variables |
| AI | Anthropic Claude API (claude-sonnet-4-20250514) |
| Data layer | JSON file — no database |
| Deployment | Vercel (zero config with Next.js) |

---

## Architecture

### Frontend
Single-page wizard with 4 states managed by React `useState`:
1. `astrology` — zodiac, planet, nakshatra selectors
2. `needs` — multi-select intention pills
3. `loading` — oracle animation while awaiting API
4. `results` — 3 expandable recommendation cards

### Backend (API Route)
`POST /api/recommend`
1. Receives `UserProfile` JSON
2. Scores all 12 gemstones using weighted rule-based matching
3. Sends top 3 to Claude API *in parallel* (`Promise.all`) for personalized explanations
4. Returns ranked `GemstoneRecommendation[]`

### Data
`/data/gemstones.json` — 12 gemstones, each with:
- Vedic metadata (planet, zodiac signs, nakshatras)
- Needs/intentions tags
- Benefits, wearing instructions, cautions
- Physical properties (hardness, origin, color)

---

## Key Engineering Decisions

**Why JSON over a database?**
The gemstone catalog is static reference data. A database would add deployment complexity with zero benefit for this scope. The JSON file is imported at build time and never written to.

**Why parallel AI calls?**
Each of the top 3 gemstones gets its own Claude API call for a personalized explanation. Running these in parallel with `Promise.all` keeps latency at ~1–2s instead of ~4–6s sequential.

**Why a scoring algorithm instead of pure AI?**
A rule-based scorer is deterministic, fast, and testable. AI is used only for the *explanation* layer — the human-readable narrative — where its language strength adds real value. This separation also means recommendations work even if the AI call fails.

**CSS approach**
Custom CSS variables for the design tokens rather than Tailwind config extensions — faster to iterate and easier to read for a design-heavy project.

---

## Assumptions

1. Users are familiar with their Vedic birth chart basics (zodiac, planet, nakshatra)
2. "Needs" are self-reported intentions, not diagnostics
3. The app is discovery-oriented — not a substitute for a qualified astrologer
4. 12 gemstones is sufficient for a meaningful demo covering the Navaratna + key supplements

---

## What I'd Do With More Time

1. **Birth date → nakshatra calculator** — use an ephemeris library to auto-compute nakshatra from DOB + location, removing the need for users to know it
2. **Saved readings** — localStorage persistence with a reading history page
3. **Share feature** — generate a PNG "gemstone triad card" users can post to Instagram
4. **Expanded catalog** — 27 nakshatras each with 2–3 dedicated stones = 54+ entries
5. **Streaming AI responses** — stream Claude's explanation text character by character for a more magical reveal
6. **E2E tests** — Playwright tests covering the full wizard flow
7. **Astrologer CRM integration** — bridge to the Astrologer CRM project idea, allowing users to book consultations from their results page
