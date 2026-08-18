# Rudra Globe — PRD

## Original problem statement
Build the official cinematic, production-ready digital experience for RUDRA GLOBE — Export & Import Services ("Universal Trade Partner"). Premium, editorial, Apple-level typography, cinematic video intro, real functional contact + quote forms with email, no fabricated business credibility. Founder: Sanket Randad. Pune & Latur, Maharashtra, India.

## Architecture (as built)
- Frontend: React (CRA/CRACO), Tailwind, shadcn/ui, Framer Motion, Lenis smooth scroll, Lucide.
- Backend: FastAPI + MongoDB (Motor). Collection: `enquiries` (kind: quote|contact, status NEW..COMPLETED, data{}).
- Email: Emergent-managed Resend — owner notification (rudraglobeltr@gmail.com) + customer confirmation, with the security gate from the playbook.
- Brand assets used as-is: logo (`/assets/rudra-logo.jpeg`), intro video (`/assets/rudra-intro.mp4`).

## User personas
- Prospective B2B trade client seeking freight/customs/consultancy.
- Business owner (Rudra Globe) receiving enquiries by email.

## Core requirements (static)
- Cinematic intro (first visit only, localStorage, reduced-motion aware, skippable).
- Hero, company intro, 3 services + detail pages, global trade visual, about/founder/mission/vision, 4 industries + detail pages, why-us, interactive values, sustainability, big CTA, contact + quote forms.
- Every button functional; real content only (no fake customers/stats/testimonials/tracking).
- Floating WhatsApp, premium footer, privacy/terms, branded 404, SEO (robots, sitemap, JSON-LD).

## Implemented (2026-06)
- Full homepage journey + all detail pages, both forms sending real emails, WhatsApp, footer, legal pages, 404, SEO. Fixed duplicate Tailwind `colors` key (root cause of styling). E2E tested: 100% pass, zero issues.

## Backlog (P1/P2, not built)
- P1: Non-blocking email via BackgroundTasks; basic rate limiting / captcha on public forms.
- P2: Secure admin panel for enquiries (client deferred); timeline/case-study CMS when client provides data; founder portrait when supplied; WebM/compressed video + generated poster frame.

## Next tasks
- Await client's exact brochure mission/vision wording, Instagram URL confirmation, and any milestones for The Journey timeline.
