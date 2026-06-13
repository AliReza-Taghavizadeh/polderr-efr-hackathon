# GROOOT Platform

Shared digital infrastructure that helps refugee-led and small NGOs become
discoverable **together** — collective visibility, generated websites, and
partnerships, rather than a competitive ranking marketplace.

> The full product specification lives in [`docs/SPEC.md`](docs/SPEC.md).
> Architecture is in [`docs/architecture.md`](docs/architecture.md), and the
> build is tracked phase-by-phase in [`docs/progress.md`](docs/progress.md) and
> [`docs/todo.md`](docs/todo.md).

## Tech stack

- **Next.js 16** (App Router, React Server Components, Server Actions) · TypeScript
- **Tailwind CSS v4** + shadcn/ui-style primitives · Framer Motion
- **Supabase** — Postgres, Auth, Storage
- **Leaflet** + react-leaflet for the interactive global map (no API key needed)

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — see below
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Supabase is optional for the demo

The public marketing surface (landing page, map, organization showcase) renders
from seed data in `src/lib/data/organizations.ts`, so the app runs without any
credentials. To enable auth and the database, fill in `.env.local` from
[`.env.example`](.env.example) with your Supabase project's URL and anon key.

## Project structure

```
src/
  app/            App Router routes
  components/      ui/ (primitives) · layout/ · sections/ · map/ · organizations/
  lib/
    config/        ecosystem.ts — white-label branding (the only place it lives)
    supabase/      browser / server / middleware client factories
    data/          seed organizations + fair-order accessors
    fairness.ts    rotating, metric-free ordering (no popularity/traffic sort)
    utils.ts
  types/           shared domain types
docs/              SPEC.md · architecture.md · progress.md · todo.md
```

## Principles baked into the code

- **No rankings.** Directory/map ordering is fairness-based and rotating
  (`src/lib/fairness.ts`). No popularity, donation, or traffic sort exists.
- **Replication-ready.** Re-skin the whole platform for another ecosystem by
  editing `src/lib/config/ecosystem.ts`.
- **Accessibility first.** Skip links, focus-visible rings, reduced-motion
  support, semantic landmarks.

## Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the dev server         |
| `npm run build` | Production build             |
| `npm run start` | Serve the production build   |
| `npm run lint`  | Lint with ESLint             |
