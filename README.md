# REACHLY — Hair Palace LDN

A real-time website + AI front desk for **Hair Palace LDN**, an Afro-Caribbean
hair salon on Choumert Road, Peckham (braids, twists, cornrows, wigs & weaves,
lead stylist **Pat**).

Vite + React + TS + Tailwind + Framer Motion + react-router. Port 5180.

## What's real
Every price, review, photo, rating and opening hour is Pat's own, pulled from
her live **Fresha** booking page and her Google listing (2026-07-31). Sources
are documented in the header of `src/lib/salon.ts` — the single source of truth
for all business facts. There is **no invented or benchmark price** anywhere.

- **16 styles** with her exact "from" prices and Short/Medium/Long steps.
- **11 real review quotes** (5.0★ from 62 on Fresha, 5.0 on Google).
- **9 real photographs** of her work in `public/photos/` (self-hosted).
- **Blossom**, the AI concierge, answers only from `salon.ts` and uses a
  three-bucket model: quote what's published, route what isn't (silk press,
  colour, locs, cuts, buying hair) to Pat, and cleanly decline what she doesn't
  do (nails, lashes, waxing…). Hostile-tested: `npm run test:hostile` (31 cases).

## Booking
Stays entirely on-site. A visitor picks a style and a preferred day/time (from
her real opening hours — no faked availability), and the request is saved for
the owner view and delivered to Pat's **WhatsApp** pre-filled, for her to
confirm. No external booking site.

## Scripts
```bash
npm install
npm run dev            # http://localhost:5180
npm run build          # tsc -b && vite build
npm run test:hostile   # concierge safety suite
```

## Deploy
Static SPA (`vercel.json` rewrites all routes to index.html). `vercel --prod`.
The live AI layer is one env var away (`VITE_N8N_AI_WEBHOOK`) — off by default,
so it deploys with no server and no running cost. See
`CLIENT-FACTS-TO-CONFIRM.md` for the three things to confirm with Pat.
