# GROOOT Platform - Progress Log

> Running summary of completed work, so context stays small. Always read this before implementing. Newest phase at the bottom. See [todo.md](./todo.md) for what's next and [architecture.md](./architecture.md) for design.

## Status: Phase 1 ✅ complete · Phase 2 ✅ foundation built · DB/Auth pending

---

## Phase 1 — Project Setup ✅

### Done
- Scaffolded **Next.js 16** (Turbopack) + TypeScript (strict) + Tailwind v4 + App Router + `src/` + `@/*` alias + ESLint.
- **Design system** in [globals.css](../src/app/globals.css): warm, hopeful palette (sunrise coral / solar amber / hope teal), shadcn-compatible HSL tokens, dark mode, brand gradient utilities (`bg-sunrise`, `bg-aurora`, `text-gradient`), reduced-motion + focus-visible accessibility.
- Fonts: Plus Jakarta Sans (display) + Inter (body) via `next/font`.
- **UI primitives** (shadcn-style, hand-authored): Button, Card, Badge, Input.
- **White-label config** [lib/config/ecosystem.ts](../src/lib/config/ecosystem.ts) — all branding/issue areas/needs/partnership interests live here.
- **Fairness engine** [lib/fairness.ts](../src/lib/fairness.ts) — seeded, daily-rotating, metric-free ordering.
- **Supabase factories**: browser/server/proxy(middleware) clients + graceful "not configured" path ([lib/supabase](../src/lib/supabase)). Session refresh via Next 16 `proxy.ts` convention.
- `.env.example`, domain types ([types/index.ts](../src/types/index.ts)), seed orgs ([lib/data/organizations.ts](../src/lib/data/organizations.ts)).
- App shell: root layout with skip-link, sticky header (responsive mobile menu), footer.

### Decisions
- **Maps: Leaflet** (no API key). **PM: npm.** **Auth: Supabase Auth** (cookie SSR), RLS as authz source of truth. See [architecture.md](./architecture.md).

---

## Phase 2 — Landing Page ✅ (foundation)

### Done
- Landing page ([app/page.tsx](../src/app/page.tsx)) composed of: animated **Hero** (Framer Motion + SVG `AnimatedGlobe`, three CTAs + guest-donate link), **Stats** band (counts only, never rankings), **HowItWorks**, **MapPreview** (live Leaflet map), fairness-ordered **FeaturedOrgs**, **CtaBand**.
- **Interactive map**: client-only Leaflet via `dynamic(ssr:false)` loader, CartoDB light tiles, colored div-icon pins by issue area, popups linking to profiles. Full `/map` page too.
- **Organization directory** `/organizations` (fair-ordered grid) + **profile pages** `/organizations/[slug]` with story/projects/partnership/needs, `generateMetadata`, and **schema.org `NGO` JSON-LD**.
- Placeholder pages for /about (real copy), /join, /donors, /donate, /partnerships, /login.
- **SEO infra**: dynamic `sitemap.xml` (incl. org routes) + `robots.txt`.

### Verified
- `npx tsc --noEmit` ✅ · `npm run lint` ✅ · `npm run build` ✅ (20 routes, 6 org pages SSG) · runtime smoke test of `/`, profile JSON-LD, and sitemap ✅.

---

## Phases 3–10 ✅ (functional, seed-data backed)

- **P3 Directory**: client filters (country/issue/needs/partnership) + search + fairness order ([directory-explorer.tsx](../src/components/organizations/directory-explorer.tsx)).
- **P4 Validation**: NGO application form (zod) at `/join`; admin queue with approve/reject/reopen at `/dashboard/admin` (admin-only).
- **P5 Website generation**: template + accent builder at `/dashboard/sites`; live microsite at `/sites/[slug]` (standalone, outside chrome); subdomain rewrite in `proxy.ts`.
- **P6 Donor portal**: donor signup (`/donors`), guest donate flow (`/donate`), donor profile (`/dashboard/donor`).
- **P7 Messaging**: inbox + threads + composer (`/dashboard/messages`).
- **P8 Partnership hub**: filterable open requests (`/partnerships`) + post-a-request form.
- **P9 SEO**: per-org JSON-LD, `sitemap.xml`, `robots.txt`, `rss.xml`, AI-summary block.
- **P10 Hardening**: i18n scaffold (EN/NL/AR/FR + RTL), `not-found`/`loading`/`error`, a11y (skip link, focus, reduced motion).

## Authentication & access ✅ (live against Supabase)

- **Real Supabase Auth** wired to the project. Env in `.env.local` (gitignored); `.env.example` sanitized; `!.env.example` exception added to `.gitignore`.
- Project requires email confirmation (`mailer_autoconfirm: false`), so **sign-up uses the service-role admin client to create auto-confirmed users**, then signs them in → instant login. ([app/auth/actions.ts](../src/app/auth/actions.ts))
- **Roles**: `guest | ngo | donor | admin`. Role stored on `profiles` (source of truth) with user-metadata fallback. `ADMIN_EMAILS` env auto-grants admin on signup (set to the owner's email).
- `/login` + `/signup` pages ([auth-form.tsx](../src/components/auth/auth-form.tsx)); header reflects session (Dashboard + Sign out).
- **Protection**: `proxy.ts` redirects unauthenticated `/dashboard/*` → `/login?next=…`; `requireRole(["admin"])` gates the validation queue; dashboard nav is role-filtered.
- **Verified**: end-to-end pipeline test (admin create → profile upsert → signInWithPassword → role read-back) passed against the live project; runtime route-protection returns 307 redirects as expected.

## Design refresh ✅
- New palette: **orange + green with subtle blue** (replaces coral/teal/violet).
- Org **cards now use image backgrounds** (Unsplash covers + gradient scrim); profiles have image heros.
- Map swapped from Leaflet → **react-simple-maps** (local `public/world-110m.json`, zoom/pan, animated markers, hover tooltip, click-through). *Visual browser check still pending — compiles & serves; run `npm run dev` to view.*
- Landing **donor/partner logo wall** added.

## Next

1. **DB migrations**: full schema + RLS + seed (`supabase/migrations/`). Swap data accessors from seed array to Supabase queries.
2. **Auth**: real sign-in/up flows, role on `profiles`, route protection in `proxy.ts`, dashboard shells per role.
3. **Phase 3**: directory filters (country/issue/needs/refugee-led/partnership) + search + media on profiles.

See [todo.md](./todo.md).
