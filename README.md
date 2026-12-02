# KHEDMA — AI-Powered Service Marketplace & Community Platform

**Tagline:** *Every Skill Deserves to Be Discovered.*  
**Languages:** English (LTR) & Arabic (RTL)  
**Stack:** React 18, TypeScript, Vite, Tailwind CSS, React Router, i18next, Leaflet + OpenStreetMap, Express API, Node `node:sqlite` (local persistent demo DB), Supabase (PostgreSQL + Auth + Storage + RLS + Edge Functions), and Google Gemini AI (with transparent local fallback matcher).

---

## 1. Quick Start (Local Full-Stack Demo Mode)

```bash
npm install
npm run dev
```

This launches:
- **Frontend (Vite):** `http://localhost:5173`
- **Backend API (Express + SQLite):** `http://localhost:3001` (automatically proxied via `/api` and `/uploads`)

On first start, `server/seed.ts` automatically initializes `server/data/khedma.sqlite` with **22 service providers across Alexandria, Egypt**, **18 top-level categories + subcategories**, services, visual portfolios, sample bookings across all statuses, clearly labeled demo reviews, community discussions, messages, notifications, and pending admin verifications.

### Resetting Demo Data
- Click **"Reset Demo Data"** in the top Demo Mode banner in the UI, **or**
- Run via CLI: `npm run seed:reset`

### Demo Login Credentials
Quick sign-in buttons are also provided on `/login`:
- **Customer:** `customer@khedma.demo` / `KhedmaDemo123!`
- **Provider (Mechanic):** `provider@khedma.demo` / `KhedmaDemo123!`
- **Provider (Tailor):** `tailor@khedma.demo` / `KhedmaDemo123!`
- **Administrator:** `admin@khedma.demo` / `KhedmaAdmin123!`

---

## 2. Environment Variables (`.env`)

Copy `.env.example` to `.env`:

| Variable | Purpose | Required? |
|---|---|---|
| `PORT` | Express API server port (default `3001`) | Optional |
| `AUTH_SECRET` | HMAC-SHA256 JWT signing secret | Recommended in production |
| `DEMO_MODE` | Set `true` for seeded demo banner & reset endpoint | Default `true` |
| `GEMINI_API_KEY` | Server-side Google Gemini API key (never exposed to browser) | Optional — falls back transparently if unset |
| `GEMINI_MODEL` | Gemini model ID (default `gemini-2.5-flash`) | Optional |
| `VITE_SUPABASE_URL` | Supabase project URL | Optional (for Supabase mode) |
| `VITE_SUPABASE_ANON_KEY` | Supabase public anon key | Optional (for Supabase mode) |

> **Security Note:** `GEMINI_API_KEY` and `SUPABASE_SERVICE_ROLE_KEY` are read **only** on the server (`server/ai.ts` and `supabase/functions/khedma-ai/index.ts`). They are never prefixed with `VITE_` or exposed in frontend bundles.

---

## 3. Supabase Setup Instructions

To run KHEDMA backed by a live Supabase project:

1. Create a new Supabase project at [supabase.com](https://supabase.com).
2. Run the SQL migrations in order via the **Supabase SQL Editor**:
   - `supabase/migrations/001_initial_schema.sql`
   - `supabase/migrations/002_rls_policies.sql`
   - `supabase/migrations/003_storage.sql`
3. Seed categories with `supabase/seed.sql`.
4. Deploy the AI Edge Function:
   ```bash
   supabase functions deploy khedma-ai
   supabase secrets set GEMINI_API_KEY=your_google_gemini_key
   ```
5. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env`.

---

## 4. Implemented Features & Routes

- **Public Pages:** `/`, `/explore`, `/categories/:id`, `/nearby` (Leaflet + OpenStreetMap + Browser Geolocation + Smart Match), `/providers/:id` (Overview, Services, Portfolio w/ Before-After & Lightbox, Verified Reviews w/ 5-criteria breakdown, About), `/community` (Posts, image uploads, likes, nested replies, save, report), `/how-it-works`, `/about`, `/ai-assistant`, `/compare` (up to 3 providers side-by-side), `/login`, `/register`.
- **Customer Workspace:** `/customer/dashboard`, `/customer/requests`, `/customer/favorites`, `/customer/messages`, `/customer/notifications`, `/customer/settings`.
- **Provider Business Studio:** `/provider/dashboard`, `/provider/profile`, `/provider/services`, `/provider/portfolio`, `/provider/requests`, `/provider/messages`, `/provider/reviews`, `/provider/analytics`, `/provider/settings`.
- **Admin Console (Role-Protected):** `/admin`, `/admin/users`, `/admin/providers`, `/admin/categories`, `/admin/requests`, `/admin/reviews`, `/admin/community`, `/admin/reports`, `/admin/analytics`.

---

## 5. Production Build & Deployment

```bash
npm run build
npm start
```

`npm start` serves both the API and the compiled `dist/` React application from Express on `PORT`.
