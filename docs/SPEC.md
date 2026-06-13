# Energy for Refugees (EfR) Platform - Full Product & Development Specification

## Important Instructions for the AI

You are building this project incrementally.

### Development Rules

1. NEVER attempt to build everything at once.
2. Work in phases.
3. At the start of the project create:

    * `/docs/progress.md`
    * `/docs/architecture.md`
    * `/docs/todo.md`
4. After completing each phase:

    * update progress.md
    * mark completed tasks
    * list next tasks
5. Always check progress.md before implementing new features.
6. Prevent context-window overflow by summarizing completed work inside progress.md.
7. Every major feature must be implemented, tested, and documented before moving to the next feature.
8. Keep code modular and scalable.
9. Follow production-grade standards.
10. Use TypeScript everywhere.

---

# Project Vision

Energy for Refugees (EfR) is a Dutch student-driven NGO active in Delft, Leiden, Amsterdam, and Utrecht.

The platform aims to solve a visibility and discovery problem faced by smaller NGOs and refugee-led organizations.

Today many NGOs receive less attention because:

* they lack technical resources
* they have weak SEO
* they have weak AI discoverability
* they lack donor networks
* they depend on word-of-mouth relationships

The goal is NOT to rank organizations by performance.

The goal is NOT to create a competitive marketplace.

The goal is to create shared infrastructure where organizations can become more discoverable together.

Think:

* collective visibility
* shared digital infrastructure
* community
* collaboration
* trust
* partnership

rather than competition.

---

# Core Concept

Organizations join the EfR ecosystem.

After validation by EfR:

* they receive a profile
* they receive discoverability
* they can receive a generated website
* they can receive a subdomain

Examples:

* ngo1.energyforrefugees.com
* ngo2.energyforrefugees.com

Organizations with existing websites can connect them.

Organizations without websites can use EfR templates.

The platform acts as a shared digital ecosystem where all participants benefit from the collective visibility of the network.

---

# Tech Stack

## Frontend

* Next.js
* TypeScript
* App Router
* Tailwind CSS
* Shadcn UI
* Framer Motion

## Backend

* Next.js Server Actions
* Supabase

## Database

* Supabase PostgreSQL

## Authentication

Supabase Auth

Roles:

* Guest
* NGO
* Donor
* EfR Admin

## Storage

Supabase Storage

Store:

* logos
* profile photos
* documents
* website assets

## Maps

Use:

* Mapbox OR Leaflet

Must support:

* organization locations
* country filtering
* project visualization

---

# Design Requirements

The platform should NOT feel corporate.

The platform should feel:

* hopeful
* welcoming
* human
* colorful
* energetic
* community-driven

Visual inspiration:

* Airbnb
* Stripe
* Notion
* Patagonia
* Duolingo

Use:

* smooth gradients
* warm colors
* playful illustrations
* subtle animations
* rounded cards
* modern typography

Avoid:

* dark NGO-style dashboards
* government-style interfaces
* overly serious charity aesthetics

Users should feel:

"I want to explore and connect."

---

# Main Sections

## 1. Landing Page

Hero section.

Explain:

* who EfR is
* mission
* how the platform works

Include:

* animated globe
* organization map
* featured organizations
* partner statistics

CTA buttons:

* Join as NGO
* Become a Partner
* Explore Organizations

---

## 2. Interactive Global Map

One of the main features.

Display:

* organizations
* projects
* countries

Features:

* zoom
* clustering
* filtering
* search

Filters:

* country
* region
* issue area
* refugee-led
* energy
* healthcare
* education
* food security
* women empowerment
* climate

Clicking markers opens:

* organization card
* project details
* contact options

---

## 3. Organization Directory

Discover organizations.

Filters:

* country
* issue area
* needs
* refugee-led
* partnership interests

Do NOT sort by:

* popularity
* donations
* traffic

Default ordering:

* rotating
* semi-randomized
* fairness-based

Goal:

avoid reinforcing visibility inequalities.

---

## 4. Organization Profiles

Each organization has:

### Basic Info

* name
* logo
* mission
* story
* country
* location

### Categories

* issue areas
* focus areas
* needs

### Partnerships

* looking for funding
* looking for volunteers
* looking for technical support
* looking for collaboration

### Media

* photos
* videos

### Projects

list active projects

### Contact

contact form

---

## 5. NGO Website Builder

Organizations may create websites.

Generated automatically from profile data.

Example:

ngo1.energyforrefugees.com

Features:

* template selection
* branding
* color customization
* image gallery
* project pages
* contact page

Generated pages should be SEO optimized.

Organizations can later connect custom domains.

---

## 6. Donor Portal

Donors can create profiles.

Fields:

* name
* organization
* story
* causes of interest
* regions of interest

Examples:

Interested in:

* refugee support
* education
* energy
* healthcare

Donors can choose:

* public profile
* private profile

NGOs may contact donors through platform messaging.

---

## 7. Partnership Hub

Facilitate introductions.

Features:

* introductions
* requests
* partnership opportunities

Examples:

"We need solar engineering expertise."

"We are seeking funding partners."

"We are seeking local implementation partners."

---

## 8. Messaging System

Internal communication.

Users:

* NGOs
* donors
* EfR admins

Features:

* inbox
* notifications
* conversation threads

---

## 9. EfR Validation Workflow

Organizations apply.

Application status:

* Draft
* Submitted
* Under Review
* Approved
* Rejected

Admin dashboard for validation.

Approved organizations gain:

* directory listing
* profile page
* website generation
* partnership access

---

# Admin Dashboard

EfR administrators manage:

* NGO applications
* donors
* partnerships
* website generation
* moderation

Metrics:

* organizations onboarded
* active partnerships
* countries represented

Do NOT create NGO rankings.

---

# Database Schema

## users

* id
* email
* role
* created_at

## organizations

* id
* name
* slug
* mission
* story
* country
* city
* latitude
* longitude
* refugee_led
* validation_status

## organization_categories

## organization_needs

## projects

## donors

## donor_interests

## partnerships

## conversations

## messages

## website_templates

## generated_sites

---

# SEO & AI Discoverability

Extremely important.

Every organization page should generate:

* metadata
* structured data
* schema.org markup
* OpenGraph
* AI-friendly summaries

Each NGO should benefit from the collective authority of the EfR ecosystem.

Implement:

* dynamic sitemaps
* RSS feeds
* metadata generation

---

# Accessibility

Required:

* WCAG compliance
* keyboard navigation
* screen reader support
* high contrast support

---

# Future Features

Design architecture for:

* multilingual support
* Dutch
* English
* Arabic
* French

Future:

* AI-assisted profile generation
* grant matching
* volunteer matching
* chapter-based replication

---

# Replication Model

Architecture should support future deployments by other NGOs.

The platform should eventually be reusable by any NGO ecosystem worldwide.

Examples:

* Health for Refugees
* Education for Refugees
* Climate for Communities

The system should be configurable through settings rather than hardcoded branding.

---

# Development Phases

## Phase 1

Project setup

* Next.js
* Supabase
* Authentication
* Design system

## Phase 2

Landing page

* navigation
* hero
* map
* organization showcase

## Phase 3

Organization directory

* filters
* search
* profiles

## Phase 4

Validation workflow

* applications
* approvals
* dashboard

## Phase 5

Website generation system

* templates
* subdomains

## Phase 6

Donor portal

## Phase 7

Messaging

## Phase 8

Partnership hub

## Phase 9

SEO optimization

## Phase 10

Production hardening

---

# Success Criteria

The platform succeeds if:

* small NGOs become easier to discover
* NGOs can gain an online presence without technical expertise
* donors can discover causes more easily
* organizations can connect with one another
* EfR becomes shared infrastructure rather than a ranking platform
* visibility is distributed more fairly across participating organizations
* the system can eventually be replicated globally
* you can donate as a guest without signing up
* encourage people to become donors
