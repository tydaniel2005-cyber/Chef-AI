# AI Cooking Assistant (MVP)

A Next.js + TypeScript MVP that guides users through cooking like GPS navigation with step-by-step prompts, timers, accessibility-first visuals, preferences, social sharing, and history.

## Tech stack
- Next.js (App Router) + TypeScript
- Prisma + SQLite
- Tailwind CSS
- Simple email/password auth APIs (JWT token response)

## Features included
- Guided cooking sessions (one step at a time, timers, cues like "until brown", checklist completion)
- Recipe discovery + detail pages with ingredients, steps, tools, categories (food type + culture)
- Onboarding/preferences profile UX (experience, dislikes/allergies, dietary tags)
- Guidance verbosity modes: Full / Minimal / Critical
- Save/rate-ready schema and recommendation utility based on ratings + preferences
- Cooking history page with streak and food-type rankings
- Basic social page (friend discovery UI, dish sharing UI)
- Phone camera upload UI + placeholder image analysis API
- Subscription tier stubs and feature-flag gating for advanced features
- Future-ready hardware integration interfaces (Bluetooth/sensors placeholders only)
- Safety disclaimer in the app

## Project structure

```
app/
  api/
  cook/[id]/
  history/
  onboarding/
  recipes/[id]/
  settings/
  social/
components/
lib/
prisma/
  schema.prisma
  seed.ts
```

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Create env file:
   ```bash
   cp .env.example .env
   ```
3. Create DB + Prisma client:
   ```bash
   npm run db:push
   ```
4. Seed sample data (~10 recipes):
   ```bash
   npm run db:seed
   ```
5. Start app:
   ```bash
   npm run dev
   ```
6. Open [http://localhost:3000](http://localhost:3000)

## Demo account after seeding
- Email: `demo@chefai.dev`
- Password: `password123`

## Notes
- AR overlays, Bluetooth/hardware integrations, and live sensors are scaffolded as placeholders for future phases.
- No real payment processing is implemented; tier gating is handled by feature flags only.
