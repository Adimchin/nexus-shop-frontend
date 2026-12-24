# Nexus Shop — Frontend

Storefront and admin dashboard for **Nexus Shop**, a full-stack e-commerce app with inventory management. This repo is the Next.js frontend; the API lives in [nexus-shop-backend](https://github.com/Adimchin/nexus-shop-backend).

**Live storefront:** https://nexus-shop-frontend.vercel.app/  
**Live API:** https://nexus-shop-backend-production.up.railway.app

## Features

- Storefront homepage with live categories, featured products and new arrivals from the API
- Auth flow: sign up, email verification, login/logout
- Admin dashboard (protected): product inventory with filtering, pagination, add/edit/delete, category management, and dashboard stats
- Product images stored in Supabase Storage
- Forms with React Hook Form + Zod validation

## How auth works

The backend issues a JWT on login. A Next.js server action stores it in an **httpOnly cookie** (secure in production), and server components/actions read that cookie and send the token to the backend as a `Bearer` header. Logout is handled here by clearing the cookie — the backend has no logout endpoint by design.

## Tech stack

- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS 4
- React Hook Form + Zod
- Supabase (image storage)

## Getting started

You need the [backend](https://github.com/Adimchin/nexus-shop-backend) running first (default http://localhost:5001).

```bash
git clone https://github.com/Adimchin/nexus-shop-frontend.git
cd nexus-shop-frontend
npm install
cp .env.example .env.local   # fill in the values below
npm run dev
```

Open http://localhost:3000.

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | In production | Backend base URL, no trailing slash. Defaults to `http://localhost:5001` |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Supabase project URL (product images) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Supabase publishable/anon key |

`NODE_ENV` is set automatically by Next.js — do not add it to `.env.local`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```
app/          Routes: (main) storefront, admin/ dashboard, auth/ login-signup-verify
api/          Backend base URL config
services/     API calls to the Nexus Shop backend
lib/          Server actions (auth, products, categories), Supabase client, Zod schemas
components/   Shared UI components
```

## Deployment

Live deployment: frontend on **Vercel** (https://nexus-shop-frontend.vercel.app/), API on **Railway**, Postgres on **Neon**.

To deploy your own copy, deploy the backend first and note its public URL, then:

1. Import this repo into Vercel (or any Next.js host)
2. Set `NEXT_PUBLIC_API_URL` to the deployed backend URL, plus the two Supabase variables — before the first deploy, since `NEXT_PUBLIC_` variables are baked in at build time
3. On the backend, set `CLIENT_URL` to this frontend's deployed URL so CORS allows it
4. Deploy — the login cookie automatically becomes `secure` in production

