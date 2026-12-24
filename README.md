# Nexus Shop — Frontend

Storefront and admin dashboard for **Nexus Shop**, a full-stack e-commerce app with inventory management. The API lives in [nexus-shop-backend](https://github.com/Adimchin/nexus-shop-backend).

**Live storefront:** https://nexus-shop-frontend.vercel.app/
**Live API:** https://nexus-shop-backend-production.up.railway.app

## Features

- Storefront homepage with live categories, featured products and new arrivals
- Sign up, email verification, login/logout
- Protected admin dashboard: product inventory with filtering and pagination, add/edit/delete products, category management, dashboard stats
- Product images in Supabase Storage; forms with React Hook Form + Zod

## How auth works

The backend issues a JWT on login. A Next.js server action stores it in an httpOnly cookie, and server components/actions send it to the backend as a `Bearer` token. Logout clears the cookie here — the backend has no logout endpoint by design.

## Tech stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, React Hook Form, Zod, Supabase Storage.

## Run locally

Start the [backend](https://github.com/Adimchin/nexus-shop-backend) first (default http://localhost:5001), then:

```bash
git clone https://github.com/Adimchin/nexus-shop-frontend.git
cd nexus-shop-frontend
npm install
cp .env.example .env.local
npm run dev
```

Environment variables (`.env.local`):

- `NEXT_PUBLIC_API_URL` — backend base URL, defaults to `http://localhost:5001`
- `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase project for product images

Production build: `npm run build`.

## Deployment

Frontend on Vercel, API on Railway, Postgres on Neon. `NEXT_PUBLIC_` variables are baked in at build time, so set them before deploying; set the backend's `CLIENT_URL` to the deployed frontend origin for CORS.

## Author

Built by [Adimchin](https://github.com/Adimchin).
