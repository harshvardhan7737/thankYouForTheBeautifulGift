# Personal 3D Thank-You Web Page

A sleek, private, static 3D animated thank-you web page starring real face photos, built with **Three.js**, **Motion** (Framer Motion spring physics), procedural **Web Audio** music box + SFX, and **AES-128-GCM** encrypted per-person links.

## Live Demo

- **Site:** https://thank-you-gift-two.vercel.app
- **Gaurav's link:** https://thank-you-gift-two.vercel.app/#yigCCmN4.6q4oYKmWqj7dGF2vDSs80g

## Highlights

- **Cozy 3D Bedroom Diorama:** Rounded beveled furniture (`RoundedBoxGeometry`), blue space-themed bedsheet (nebulas, constellations, crescent moon & Saturn planets), falling snow, moonbeam shaft, floating golden dust motes, glowing lamp & tree star halos, and a ginger cat loaf that wears your Santa night cap!
- **Real Photo Expressions:** Six aligned expressions (`main`, `asleep`, `shocked`, `crying`, `confused`, `sad`) with skin matching, eye blinking, anime nostril-anchored sleep bubble, and brass reading spectacles.
- **5-Chapter Interactive Story:** Task-driven taps, close-up gift name reveal before BONK, realistic eye-rubbing, luxury ivory stationery letter card with embossed wax seal & upward auto-scroll, relatable *"I'm not crying… it's just dusty in here."* moment with hands-on 3D pleated tissue wiping + 3 honks, arched chest door gifts (with steaming chai!), instant-escape spring-physics heart chase with hands up, kneeling-on-both-knees finale, and confetti reply card.
- **Cute Light-Blue Cotton Night Suit:** Soft Disney/Pixar-style rounded character wearing light-blue cotton pyjamas patterned with tiny gold stars, crescent moons, and warm dots.
- **Procedural Web Audio:** Music box + soft chords (*Silent Night*, *Jingle Bells*, *Auld Lang Syne*) with reverb and full synthesized SFX.
- **Privacy & Performance:** AES-128-GCM client-side encryption via `#id.key`, bundled local Latin WOFF2 fonts, automatic `?v=` cache-busting, `noindex` / `no-referrer` / `no-store` headers on `/data.json` via `vercel.json`, and ~2 MB total static bundle.

## Quick Commands

1. **Install dependencies:**
   ```bash
   npm install
   pip install --upgrade numpy pillow
   ```
2. **Prepare face cut-outs** (after adding/replacing photos in `inputs/` and `inputs/faces/`):
   ```bash
   npm run faces
   npm run check-faces
   ```
   Open `tools/check-faces.png` and `tools/check-aligned.png` to confirm every outline follows hair/ears/jaw cleanly and all eyes line up on the same horizontal line.
3. **Build the site** (encrypts messages, bundles JS with `esbuild`, copies fonts, builds 3D SDF models, stamps cache-busting query strings):
   ```bash
   npm run build
   ```
4. **Run locally** (private on your computer only, port 4173):
   ```bash
   npm start
   ```
   Open the link printed in `links.txt`.
5. **Deploy to Vercel:**
   ```bash
   SITE_URL=https://thank-you-gift-two.vercel.app npm run build
   npx vercel --prod --yes
   ```

## How to Manage Messages & Friends

Open `people.csv` in any editor or spreadsheet app. Each row has:
- `name` — Name printed on their gift tag and letter (required, unique — renaming creates a new link).
- `relation` — Stored metadata (e.g., `friend`, `family`).
- `message` — The message they sent you (shown on the 3D scroll and ivory letter card).
- `reply` — Your handwritten thank-you reply (shown on the heart reply card).
- `item` — Stored metadata (not shown in the story).
- `joke` — Optional private joke shown after `P.S.` on the reply card.
- `photo` — Optional filename of a photo of you together inside `inputs/photos/`.

Quotes, commas, line breaks, and emoji are all supported inside quoted CSV cells.
After editing `people.csv`, run `npm run build` — existing friends keep the exact same link as long as `keys.json` stays intact!

## How to Change a Photo

1. Replace the image in `inputs/me.jpg` (smiling front-facing) or `inputs/faces/<mood>.jpg` (`asleep`, `shocked`, `crying`, `confused`, `sad`).
2. Update the photo's marks and outline in `tools/faces.json`.
3. Run:
   ```bash
   npm run faces
   npm run check-faces
   npm run build
   ```

## Privacy Notes

- Each person's message/reply/photo is encrypted with AES-128-GCM using a key that lives only after the `#` in their link (never sent to the server).
- Keep `links.txt`, `keys.json`, `people.csv`, `inputs/`, and `Assets/` private (excluded via `.gitignore` and `.vercelignore`). If `keys.json` is lost, rebuilding generates new links for everyone.
- Note: Putting a friend's full `#id.key` link inside a public `README.md` makes that friend's message readable to anyone viewing the repository.
- Face cut-out images (`site/face*.webp`) are ordinary image files served by the static site.
