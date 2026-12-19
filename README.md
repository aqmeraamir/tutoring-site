# Aqmer – Maths & Physics Tutor (website)

A one-page site whose only job is to get parents to message on WhatsApp. Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com). The design rules are in [`CLAUDE.md`](CLAUDE.md) and the research behind them is in [`docs/research.md`](docs/research.md).

## Run it on your laptop

You need [Node.js](https://nodejs.org) 22.23.4 or newer (the current LTS installer is fine). On Vercel, set Node 22 or 24 under Project → Settings → General if the build complains.

```bash
git clone https://github.com/aqmeraamir/tutoring-site.git
cd tutoring-site
npm install
npm run dev
```

Open http://localhost:4321. The page reloads as you save files.

To check the real production build: `npm run build`, then `npm run preview`.

## What to edit

Almost everything is in **`src/data/site.ts`**: WhatsApp number, prices, results, subjects, photo, testimonials, permit number and legal details. Each field has a comment.

## Before going live

1. **German permission first.** Don't advertise or take paid lessons until the Ausländerbehörde has approved self-employment on your permit.
2. **WhatsApp number:** set `whatsappNumber` in `src/data/site.ts` (digits only, e.g. `971501234567`). Use a WhatsApp Business account so you can set a greeting and away message.
3. **Photo:** add a real, recent head-and-shoulders photo as `public/aqmer.jpg` (square, about 600×600, under 150 KB) and set `photo: '/aqmer.jpg'`. Plain background, friendly, no sunglasses. This is the single biggest trust improvement left.
4. **Email:** set `email` (both in `site` and `legal`).
5. **Impressum:** fill in `legal` (full name, address, phone). German law (§ 5 DDG) requires a real address where you can be reached; a PO box isn't allowed. If you don't want your home address public, look into a business address service that meets the rules before going live.
6. **Privacy notice:** `src/pages/privacy.astro` is a plain-English starting point, not legal advice. Check it with a generator such as [e-recht24](https://www.e-recht24.de) or [datenschutz-generator.de](https://datenschutz-generator.de).
7. **"Certificates available to see on request":** keep it only if you can show them. Otherwise set `resultsNote: ''`.
8. **Domain:** set `site` in `astro.config.mjs` and the sitemap line in `public/robots.txt` to your real domain, so the WhatsApp preview image works.
9. **Test the preview:** after deploying, send the link to yourself on WhatsApp and check the card shows the title, description and image.

## Deploy to Vercel (free)

1. Push this repo to GitHub (already done if you're reading this there).
2. Go to [vercel.com/new](https://vercel.com/new), sign in with GitHub and import `tutoring-site`.
3. Vercel detects Astro automatically. Keep the defaults (build `npm run build`, output `dist`) and click **Deploy**.
4. To add your domain: Project → Settings → Domains → add it, then follow the DNS instructions from your domain registrar.

Every push to `main` redeploys the site. Pull requests get their own preview link.

## Tracking where enquiries come from

There are no cookies or analytics. Instead, share links with a `src` tag, one per channel:

| Channel | Link to share |
|---|---|
| DAMAC Lagoons group | `https://yourdomain.com/?src=lagoons` |
| Dad's contacts | `https://yourdomain.com/?src=dad` |
| Facebook parent groups | `https://yourdomain.com/?src=facebook` |
| Superprof profile | `https://yourdomain.com/?src=superprof` |

Every WhatsApp message sent from that visit ends with `(ref: lagoons)` and so on. Log it in your leads sheet, and drop channels that send nothing after six weeks.

## Adding testimonials

Add real quotes to `testimonials` in `src/data/site.ts`, with the family's written permission, first name and role only (e.g. "Sara, parent of a Year 11 student"). The section appears automatically once there's at least one. Ask after lesson 4 and after mocks or results.

## Fonts

`public/fonts/` holds Latin-only subsets of Source Serif 4 (600) and Caveat (600), both under the SIL Open Font License. They were made with:

```bash
pip install fonttools brotli
pyftsubset source-serif-4-latin-600-normal.woff2 --unicodes="U+0020-007E,U+00A0,U+00A3,U+00B7,U+00D7,U+00E9,U+00FC,U+2013,U+2014,U+2018,U+2019,U+201C,U+201D,U+2026,U+2122" --flavor=woff2 --layout-features='kern,liga' --output-file=public/fonts/source-serif-600.woff2
pyftsubset caveat-latin-600-normal.woff2 --unicodes="U+0020-007E,U+2013,U+2019,U+00D7" --flavor=woff2 --layout-features='kern' --output-file=public/fonts/caveat-600.woff2
```

(Source files come from the `@fontsource/source-serif-4` and `@fontsource/caveat` npm packages.) If you add text with characters outside these ranges in a heading, re-run the subset with them included.
