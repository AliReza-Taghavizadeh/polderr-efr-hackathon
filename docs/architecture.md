# GROOOT Platform - Architecture

> Living document. Update when structural decisions change. See [SPEC.md](./SPEC.md) for the full product spec and [progress.md](./progress.md) for build status.

## 1. Overview

GROOOT is a shared digital infrastructure platform that helps small and refugee-led NGOs become discoverable **together** while connecting them with academia and donors. The system is built as a single Next.js application (App Router) backed by Supabase (Postgres + Auth + Storage).

Guiding principles from the spec:

- **Fairness over ranking** — no popularity/donation/traffic sorting anywhere. Directory ordering is rotating / semi-randomized.
- **Collective SEO authority** — every org page emits rich metadata, schema.org, OpenGraph, AI-friendly summaries.
- **Replication-ready** — branding and ecosystem config live in settings, not hardcoded, so the platform can be re-skinned for other NGO ecosystems.
- **Production-grade, modular, TypeScript everywhere.**

## 2. Tech Stack

| Layer            | Choice                                              |
| ---------------- | --------------------------------------------------- |
| Framework        | Next.js 16 (App Router, RSC, Server Actions)        |
| Language         | TypeScript (strict)                                 |
| Styling          | Tailwind CSS v4                                      |
| UI components    | shadcn/ui (Radix primitives)                        |
| Animation        | Framer Motion                                       |
| Database         | Supabase Postgres                                   |
| Auth             | Supabase Auth (cookie-based SSR sessions)           |
| Storage          | Supabase Storage (logos, photos, docs, site assets) |
| Maps             | **Leaflet** + react-leaflet (no API key required)   |
| Deployment       | Vercel (app) + Supabase (data)                      |

### Why Leaflet over Mapbox

The spec allows either. Leaflet with OpenStreetMap tiles needs no API key or billing account, which keeps the hackathon build frictionless and the project free to fork/replicate. Marker clustering via `leaflet.markercluster`.

## 3. Directory Layout

```
src/
  app/                      # App Router routes
    (marketing)/            # public landing, about
    (platform)/             # directory, map, org profiles
    dashboard/              # role-gated: NGO / donor / admin
    api/                    # route handlers (sitemaps, rss, webhooks)
  components/
    ui/                     # shadcn primitives
    layout/                 # nav, footer, shells
    map/                    # Leaflet wrappers (client-only)
    sections/               # landing page sections
  lib/
    supabase/               # client/server/middleware factories
    config/                 # ecosystem branding config (replication)
    seo/                    # metadata + structured data helpers
    utils.ts
  types/                    # shared TS types, generated DB types
supabase/
  migrations/               # SQL migrations (schema, RLS, seed)
docs/                       # progress.md, architecture.md, todo.md, SPEC.md
```

## 4. Authentication & Roles

Supabase Auth with cookie-based sessions (`@supabase/ssr`). Four roles, stored on a `profiles` row linked to `auth.users`:

- **Guest** — browse, donate without an account.
- **NGO** — manage org profile, projects, website, partnerships, messaging.
- **Donor** — donor profile, interests, messaging.
- **GROOOT Admin** - validation workflow, moderation, full dashboard.

Authorization is enforced in two layers:
1. **Row Level Security (RLS)** policies in Postgres (source of truth).
2. Middleware + server-component role checks for routing/UX.

## 5. Data Model

See `supabase/migrations/` for canonical SQL. Core tables (from spec §Database Schema):

`profiles` · `organizations` · `organization_categories` · `organization_needs` · `projects` · `donors` · `donor_interests` · `partnerships` · `conversations` · `messages` · `website_templates` · `generated_sites`.

Geospatial: organizations carry `latitude`/`longitude` for map rendering. Validation lifecycle on `organizations.validation_status`: `draft → submitted → under_review → approved | rejected`.

## 6. Fairness Engine

The directory and map must not reinforce visibility inequality. Ordering uses a deterministic-per-session seed combined with a daily rotation salt so every org gets comparable exposure over time. Implemented in `lib/fairness.ts`. No metric is ever used as a sort key.

## 7. SEO & AI Discoverability

- Per-org `generateMetadata` (title, description, OG, Twitter).
- JSON-LD `Organization` / `NonProfit` schema.org markup injected per profile.
- Dynamic `sitemap.xml` and `rss.xml` route handlers enumerate approved orgs.
- AI-friendly plain-language summary block on each profile.

## 8. Replication / White-label

`lib/config/ecosystem.ts` holds the active ecosystem's name, palette, domain, issue areas, and copy. Swapping this object re-skins the whole platform (e.g. "Health for Refugees"). No branding strings are hardcoded in components.

## 9. Build Phases

Tracked in [todo.md](./todo.md) and [progress.md](./progress.md). We build strictly one phase at a time, testing and documenting before advancing.
