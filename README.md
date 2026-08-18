# Rudra Globe — Export & Import Services

Cinematic, production-ready marketing website for Rudra Globe ("Universal Trade Partner"). Freight forwarding, customs clearance and export-import consultancy. Pune & Latur, Maharashtra, India.

## Stack (as built)
- Frontend: React (CRA + CRACO), Tailwind CSS, shadcn/ui, Framer Motion, Lenis, Lucide.
- Backend: FastAPI, MongoDB (Motor).
- Email: Emergent-managed Resend (notification + customer confirmation).

## Development
```
sudo supervisorctl restart backend frontend
```
Frontend calls the backend via `REACT_APP_BACKEND_URL` (all API routes prefixed `/api`).

## Environment variables
See `.env.example`. Backend (`backend/.env`): `MONGO_URL`, `DB_NAME`, `CORS_ORIGINS`, `EMERGENT_EMAIL_KEY`, `EMAIL_FROM_NAME`, `EMAIL_OWNER`, `EMAIL_REPLY_TO`. Frontend (`frontend/.env`): `REACT_APP_BACKEND_URL`.

## Brand assets
- Logo: `frontend/public/assets/rudra-logo.jpeg`
- Intro/hero video: `frontend/public/assets/rudra-intro.mp4`

## Content
Business content is centralized in `frontend/src/lib/content.js` for easy client edits.

## Forms & email
- `POST /api/contact` and `POST /api/quote` validate input, persist to Mongo (`enquiries`), and send an owner notification + customer confirmation email.

## SEO
`public/robots.txt`, `public/sitemap.xml`, JSON-LD LocalBusiness in `public/index.html`.

## Notes
- Cinematic intro plays on first visit only (localStorage `rg_intro_seen`), respects `prefers-reduced-motion`, has a Skip Intro control.
- No fake tracking, testimonials, customers, stats, or awards are used.
