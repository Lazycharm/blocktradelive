# BlockTradeLive

Standalone React + Vite app for Vercel deployment with Supabase-backed auth and data.

## Stack

- React + Vite
- Tailwind CSS
- Supabase Auth
- Supabase Postgres
- Vercel hosting + Vercel Functions

## Local setup

1. Install dependencies
2. Copy `.env.example` to `.env`
3. Add your Supabase project values
4. Run the app

```bash
npm install
npm run dev
```

## Required environment variables

```env
VITE_APP_NAME=Blocktradelive
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
SMM_API_KEY=your-5smm-api-key
```

## Supabase schema

Use the SQL in `supabase-schema.sql` to create the core tables and RLS policies, then `supabase-migration-smm-fulfillment.sql` for real fulfillment tracking:

- profiles
- orders

## Vercel Functions

Real SMM order fulfillment lives in `api/` (Vercel auto-detects this directory, no config needed):

- `api/smm-add-order.js` — places a real order with the SMM provider (5SMM). Server-side only; `SMM_API_KEY` never reaches the browser.
- `api/smm-order-status.js` — checks real order status with the provider.

## Notes

- If Supabase keys are not set yet, the app falls back to a local demo mode for development.
- Demo admin credentials in local mode: `admin@growthlab.local` / `admin123`
- For production API secrets, use Vercel Functions or Supabase Edge Functions instead of exposing them in the browser.
