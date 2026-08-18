# RUDRA GLOBE — Product Requirements & Build Log

## Original Problem Statement
Build the official cinematic digital experience for **RUDRA GLOBE — Export & Import Services** (tagline "Universal Trade Partner"), a real production website for a business client. Premium, editorial, Apple-level typography, cinematic video intro, real functional contact/quote forms with email. Strict content rule: only real brochure facts, no fabricated credibility.

## Architecture
- **Frontend**: React (CRA) + Tailwind + shadcn/ui + framer-motion + Lenis smooth scroll. Fonts: Cabinet Grotesk (display) + General Sans (body) via Fontshare.
- **Backend**: FastAPI + MongoDB (Motor). Endpoints `/api/quote`, `/api/contact` store enquiries and send emails via **Emergent-managed Resend** using FastAPI BackgroundTasks.
- **Design system**: Premium DARK navy art direction (ink1 #0A1526, ink2 #0F1D33, surface #17284A, navy #0B1B3D) with light text (mist/fog/haze) and sky-blue (#8DB5E5) accent. Section color rhythm across ink1/ink2/navy.

## User Personas
- International buyers/importers evaluating a logistics partner.
- Indian exporters seeking freight/customs/consultancy support.
- Business owners submitting quote/contact enquiries.

## Core Requirements (static)
- Cinematic intro (preloader -> uploaded video -> brand reveal), localStorage-gated, skippable, reduced-motion aware, `?nointro=1` QA bypass.
- Homepage journey: Hero -> Company -> Core Services -> Global Trade map -> About/Founder/Mission/Vision -> Industries -> Why Rudra Globe -> Values (interactive) -> Sustainability -> Big CTA -> Contact -> Footer.
- Service & Industry detail pages, Request-a-Quote page, Privacy, Terms, branded 404.
- Functional contact + quote forms (validate -> store -> email owner + customer confirmation).
- Floating WhatsApp, real tel/mailto/social links (LinkedIn https://www.linkedin.com/company/rudraglobe/, Instagram RUDRAGLOBE).
- SEO: meta/OG/Twitter, JSON-LD LocalBusiness, robots.txt, sitemap.xml.
- No fabricated customers/testimonials/stats; no fake tracking.

## Implemented (2026-06)
- Full cinematic dark website with all sections, animations (masked line reveals, staggered reveals, parallax hero, animated India-centric trade map), premium motion.
- Backend quote/contact endpoints + Emergent Resend emails (background dispatch), MongoDB storage, email safety validation.
- Two feedback rounds applied: (1) readability/contrast fixes; (2) full conversion to premium dark navy design system.
- Testing (iteration_2): backend 100% (5/5), frontend 100%; readability audit = 0 low-contrast nodes across all pages at 1440px + 390px; all links/forms verified.

## Backlog / Remaining (P1/P2)
- P1: Client brochure exact mission/vision/founder wording + founder portrait (currently polished placeholder wording).
- P2: Secure admin panel for enquiries (deferred by user).
- P2: Rate-limiting / captcha on public forms; Mongo indexes for enquiries.
- P2: Real shipment tracking integration (architecture-ready, intentionally not faked).

## Next Tasks
- Drop in final brochure copy + founder image when supplied.
- Add data-testids to footer contact anchors (optional).
