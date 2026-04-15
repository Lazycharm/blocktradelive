# GrowthLab Standalone Frontend

This project has been prepared as a standalone React and Vite app for Netlify deployment with Supabase-backed auth and data.

## Stack

- React + Vite
- Tailwind CSS
- Supabase Auth
- Supabase Postgres
- Netlify hosting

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
VITE_APP_NAME=GrowthLab
VITE_SUPABASE_URL=https://your-project-id.supabase.co
VITE_SUPABASE_ANON_KEY=your-public-anon-key
```

## Supabase schema

Use the SQL in `supabase-schema.sql` to create the core tables and RLS policies:

- profiles
- orders

## Netlify

This repo includes:

- `public/_redirects` for SPA routing
- `netlify.toml` with the build command and publish directory

## Notes

- If Supabase keys are not set yet, the app falls back to a local demo mode for development.
- Demo admin credentials in local mode: `admin@growthlab.local` / `admin123`
- For production API secrets, use Netlify Functions or Supabase Edge Functions instead of exposing them in the browser.

