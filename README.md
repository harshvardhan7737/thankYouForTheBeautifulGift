# Personal 3D Thank-You Web Page

A sleek, private, static 3D animated thank-you web page starring your real face photos, built with Three.js, procedural Web Audio music box + SFX, and AES-128-GCM encrypted per-person links.

## Quick Commands

1. **Install dependencies** (already done):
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
3. **Build the site** (encrypts messages, bundles JS, copies fonts, builds 3D models):
   ```bash
   npm run build
   ```
4. **Run locally** (private on your computer only, port 4173):
   ```bash
   npm start
   ```
   Open the link printed in `links.txt`.
5. **Publish** (only when you're ready):
   ```bash
   npx vercel site --prod
   ```
   Only the `site/` folder is published. Keep `inputs/`, `Assets/`, `people.csv`, `keys.json`, and `links.txt` private and out of `site/`.

## How to Manage Messages & Friends

Open `people.csv` in any editor or spreadsheet app. Each row has:
- `name` — Name printed on their gift tag and letter (required, unique — renaming creates a new link).
- `relation` — Stored metadata (e.g., `friend`, `family`).
- `message` — The message they sent you (shown on the unrolling parchment scroll).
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

- **Keep `links.txt` and `keys.json` private.** If `keys.json` is lost, rebuilding generates new links for everyone.
- Each person's message/reply/photo is encrypted with AES-128-GCM using a key that lives only after the `#` in their link (never sent to the server).
- **Known limit:** While messages are encrypted, your face cut-out images (`site/face*.webp`) are ordinary image files, so anyone with the site URL may be able to open them directly.
- Encryption requires a secure address (`https://`) or `localhost` / `127.0.0.1`.
