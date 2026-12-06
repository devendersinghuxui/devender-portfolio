# Devender Singh — Portfolio (Next.js)

Portfolio (homepage + 4 case studies) of devender-design-lab rebuilt in Next.js (App Router, TypeScript) with the same UI and animations:
line-by-line hero reveal, scroll reveals, word-by-word headings, page progress bar, header shrink on scroll,
scroll-story word highlight, hero tint on scroll, marquees, cursor follower ("VIEW" on project cards),
full-screen menu and the contact dialog. Respects `prefers-reduced-motion`.

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before you deploy

1. **Add the Foodieland image:** copy your original `food-salad.png` into `public/images/food-salad.png`.

## Structure

- `app/page.tsx` — homepage sections, project filters and grid/list toggle
- `app/work/[slug]/page.tsx` — case study pages (AllayPay, Foodieland, Golf VX), static at build time
- `app/work/opd-saathi/` — the full OPD Saathi case study: `OpdSaathiContent.tsx` (all text and markup), `opd-saathi.css` (styles, scoped to `.opd-cs` with `oc-` class names), `OpdSaathiInteractions.tsx` (screen walkthrough and storyboard dialogs). Storyboard images are in `public/work/opd-saathi/`.
- `lib/projects.ts` — all case study content in one place: edit text here
- `components/SiteChrome.tsx` — Header, menu, contact dialog, footer, MotionLayer (all scroll and cursor animations)
- `components/Interface.tsx` — product mockups; interactive in case studies (dark mode, recipe filters, golf modes, OPD walkthrough)
- `app/globals.css` — all styles (from the original site)
- Fonts: Geist (`geist` package) and DM Sans (`@fontsource-variable/dm-sans`), bundled locally

## Deploy

Push to GitHub, then import the repo on vercel.com (Framework: Next.js, no settings needed).
