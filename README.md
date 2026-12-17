# Sathi — Route-Based Carpooling & Fuel Cost-Sharing Website

Public mobility-tech platform website built with Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, Three.js / React Three Fiber, Framer Motion, GSAP, Lenis, React Hook Form, and Zod.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

- `npm run dev` — Run development server
- `npm run build` — Build optimized static production bundle
- `npm run start` — Start production server
- `npm run lint` — Run ESLint
- `npm test` — Run automated domain & edge-case tests (`tests/domain.test.ts`)

## Environment Configuration

Copy `.env.example` to `.env.local` to configure:

- Global brand name & site URL (`NEXT_PUBLIC_BRAND_NAME`, `NEXT_PUBLIC_SITE_URL`)
- Contact & partnership emails (`NEXT_PUBLIC_CONTACT_EMAIL`, etc.)
- Optional Supabase persistence (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`) — SQL tables & RLS policies are provided in `supabase/schema.sql`
- App store release URLs & social channels
