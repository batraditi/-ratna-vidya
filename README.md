# Ratna Vidya — Vedic Gemstone Oracle 💎

> *"Ratna Vidya" (रत्न विद्या) — the ancient science of sacred stones*

An AI-powered Gemstone Recommendation App that combines **Vedic astrology** with **personal intentions** to surface the most resonant gemstones for each individual. Built as a Next.js fullstack application.

---

## ✨ Features

- **Two-step wizard UI** — astrology profile (zodiac, planet, nakshatra) + intention selector
- **12 curated gemstones** — comprehensive data including Vedic planetary associations, nakshatras, benefits, wearing instructions, and cautions
- **Scoring engine** — rule-based algorithm weights zodiac (30%), planet (25%), nakshatra (20%), and needs (25%)
- **AI-powered explanations** — Claude API generates personalized 2–3 sentence readings for each recommended stone
- **Animated crystal SVGs** — custom gem visuals with glow pulse effect unique to each stone's color
- **Loading oracle animation** — orbital gem animation with rotating messages during AI fetch
- **Responsive design** — works on mobile and desktop
- **No database needed** — all gemstone data served from a local JSON file

---

## 🛠 Tech Stack

| Layer | Choice | Reason |
|---|---|---|
| Framework | Next.js 15 (App Router) | Fullstack in one repo, API routes + React |
| Styling | Tailwind CSS + custom CSS | Utility classes + design tokens for the mystical aesthetic |
| AI | Anthropic Claude API (claude-sonnet-4) | Personalized gemstone explanations |
| Data | JSON file (`/data/gemstones.json`) | Zero setup, sufficient for this scope |
| Language | TypeScript | Type safety across client + server |
| Icons | Lucide React | Consistent, lightweight |

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- An Anthropic API key ([get one here](https://console.anthropic.com))

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/ratna-vidya.git
cd ratna-vidya

# Install dependencies
npm install

# Create your environment file
cp .env.example .env.local
# Add your ANTHROPIC_API_KEY to .env.local

# Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Environment Variables

```env
ANTHROPIC_API_KEY=your_api_key_here
```

---

## 📁 Project Structure

```
ratna-vidya/
├── app/
│   ├── api/
│   │   └── recommend/
│   │       └── route.ts        # POST /api/recommend — scoring + AI explanations
│   ├── globals.css              # Design tokens, animations, component styles
│   ├── layout.tsx
│   └── page.tsx                 # Wizard shell and step orchestration
├── components/
│   ├── AstrologyStep.tsx        # Step 1: zodiac, planet, nakshatra selectors
│   ├── NeedsStep.tsx            # Step 2: intention pill selector
│   ├── LoadingOracle.tsx        # Orbital animation during API call
│   ├── GemCrystal.tsx           # SVG gem with dynamic color + glow
│   ├── ResultCard.tsx           # Expandable recommendation card
│   └── ResultsView.tsx          # Results page layout
├── data/
│   └── gemstones.json           # 12 gemstones with full Vedic metadata
├── types/
│   └── index.ts                 # Shared TypeScript interfaces + constants
├── AI_USAGE.md
└── PROJECT_NOTES.md
```

---

## 🔮 How Recommendations Work

1. User submits their **zodiac sign**, **ruling planet**, **nakshatra**, and **intentions**
2. The API scores all 12 gemstones using a weighted rule-based system:
   - Zodiac match: **30 points**
   - Planet match: **25 points**
   - Nakshatra match: **20 points**
   - Needs overlap: **up to 25 points**
3. Top 3 gems are selected and sent to **Claude API** in parallel for personalized explanations
4. Results are returned with scores, match reasons, AI narrative, and wearing guidance

---

## 🔮 Assumptions

- Users know their Vedic zodiac sign, ruling planet, and nakshatra (common knowledge in Indian households or easily looked up)
- The app is for discovery and spiritual exploration — not a substitute for a qualified Vedic astrologer
- 12 gemstones covers the primary Navaratna + key supplementary stones for a meaningful demo

---

## 🚧 Future Improvements

- [ ] **Birth date → auto nakshatra** calculation using an ephemeris library
- [ ] **Save readings** to localStorage or a user account
- [ ] **Share card** — generate a shareable image of your gemstone triad
- [ ] **Marketplace links** — connect to verified gemstone vendors
- [ ] **Expanded stone library** — 27 nakshatras × multiple gemstones
- [ ] **Consultation booking** — integrate a calendar for follow-up with astrologers
- [ ] **Multi-language support** — Hindi, Tamil, Telugu for broader Indian market
