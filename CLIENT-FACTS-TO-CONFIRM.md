# Hair Palace LDN — facts to confirm with Pat

Everything on the site is real and sourced (see the header of `src/lib/salon.ts`).
Every **price** is Pat's own published Fresha figure — there is not a single
invented or benchmark number on this site. These are the only open questions:

1. **Opening hours conflict.** Her Fresha booking diary says **Tue–Sat 9am–7pm
   (Thu from 9:30), closed Sun & Mon**. Google lists different hours (roughly
   10am–8pm, Thu 10–6, and an 11am Sunday in one place). The site shows the
   Fresha hours (that's what her online booking actually runs on). → Confirm the
   correct opening hours; update `HOURS` in `src/lib/salon.ts`.

2. **The second stylist.** Two reviews mention "both hairstylists", but only
   **Pat** is named anywhere. → Get the second stylist's name and add her to
   `STYLISTS` in `src/lib/salon.ts`.

3. **The live AI layer.** The site ships with **Blossom** running on a local
   grounded brain — no server, no key, no monthly cost. The "One question for
   Pat" card asks whether she wants the full version (real language model,
   WhatsApp auto-answering, review requests, reminders). That's one env var
   (`VITE_N8N_AI_WEBHOOK`) away and only gets built if she says yes.

4. **Boho "up to £200".** Her Fresha note says boho braids "can be up to £200"
   for very long/full sets. The site shows the published from-£90/£120/£150
   steps and says extra-full sets can go higher — matches her note, no invented
   ceiling. Confirm if she wants a firm top price shown.

## Confirmed
- **TikTok**: `@hairpalaceldn` — confirmed by the client (linked in the footer,
  gallery and Find-us).
- **Instagram**: `@hairpalaceldn` — from her own Fresha service notes.
- **WhatsApp / phone**: `07529 935172` — from Google + her WhatsApp business
  profile. The green button and all booking requests deep-link to it.

## Deliberately NOT invented
- No email (she publishes none) — the field is `null` and the UI hides it.
- No fake availability. Booking is a real **on-site request**: the customer
  picks a style + preferred day/time (from her real opening hours) and it's
  delivered to Pat's WhatsApp, pre-filled, for her to confirm. Nothing pretends
  to be a live diary.
