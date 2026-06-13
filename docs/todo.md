# GROOOT Platform - TODO

> Source of truth for what's next. Phases follow [SPEC.md](./SPEC.md) §Development Phases. Check [progress.md](./progress.md) before starting anything. One phase at a time — implement, test, document, then advance.

Legend: `[ ]` todo · `[~]` in progress · `[x]` done

## Phase 1 — Project setup
- [x] Scaffold Next.js 16 + TypeScript + Tailwind v4 + App Router + src dir
- [x] Create docs (progress / architecture / todo)
- [x] Install dependencies (framer-motion, supabase, leaflet, zod, radix-slot, etc.)
- [x] Design system: tokens (warm gradients, palette), fonts, base UI primitives
- [x] Ecosystem config for white-label branding (`lib/config/ecosystem.ts`)
- [x] Supabase client/server/proxy factories + env scaffolding
- [x] Auth (sign-in/up, session middleware, role on profile, route protection, role-gated dashboard)
- [x] Database migrations: full schema + RLS + seed data (`supabase/migrations/0001_init.sql`; profiles table live)
- [x] App shell: root layout, nav, footer

## Phase 2 — Landing page
- [x] Navigation + footer
- [x] Hero (animated, warm gradient, CTAs: Join as NGO / Become a Partner / Explore)
- [x] Animated globe / world visual
- [x] Organization map preview (live Leaflet)
- [x] Featured organizations showcase (fairness-ordered)
- [x] Partner statistics
- [x] "Donate as a guest" entry point

## Phase 3 — Organization directory
- [ ] Filters (country, issue area, needs, refugee-led, partnership interests)
- [ ] Search
- [x] Fairness-based rotating order (no popularity sort)
- [x] Organization cards
- [x] Full organization profile pages (info, categories, partnerships, projects, contact) — media gallery pending

## Phase 4 — Validation workflow
- [ ] Org application form + status lifecycle (draft→submitted→under_review→approved/rejected)
- [ ] Admin validation dashboard
- [ ] Approval grants listing/profile/website/partnership access

## Phase 5 — Website generation
- [ ] Templates + template selection
- [ ] Branding & color customization, image gallery, project/contact pages
- [ ] Subdomain routing (ngo.grooot.org)
- [ ] SEO-optimized generated pages

## Phase 6 — Donor portal
- [ ] Donor profiles (causes, regions, public/private)
- [ ] Guest donation flow

## Phase 7 — Messaging
- [ ] Inbox, conversation threads, notifications

## Phase 8 — Partnership hub
- [ ] Introductions, requests, opportunities

## Phase 9 — SEO optimization
- [x] Per-org metadata + JSON-LD schema.org + OpenGraph (initial)
- [x] Dynamic sitemap.xml + robots.txt — rss.xml pending
- [ ] AI-friendly summaries

## Phase 10 — Production hardening
- [ ] Accessibility (WCAG, keyboard nav, screen reader, high contrast)
- [ ] Multilingual architecture (NL/EN/AR/FR)
- [ ] Error handling, loading states, tests, performance
