# Wedding website (Next.js)

A one-page wedding site: a sealed-envelope opening, a photo hero, a scratch-to-reveal date with a countdown, the story, the day's schedule, travel, menu, things to do, registry, an RSVP form and a live guest dashboard. It includes scroll animations and works on phones and desktops.

Built with Next.js 16 (App Router), React 19 and TypeScript. It uses plain CSS and has no other dependencies.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

The build downloads three Google Fonts through `next/font`, so the build machine needs internet access. Vercel and other hosts do.

## Make it yours

Nearly everything lives in **`lib/content.ts`**:

| What | Where in `lib/content.ts` |
| --- | --- |
| Names, monogram, contact | `couple` |
| Wedding date (drives the countdown) | `weddingDate`. The month is 0-based, so 5 = June |
| Date wording, reply-by line, place | `dateText` |
| Venue address and map link | `venue` |
| Ceremony / reception cards | `ceremony`, `reception` |
| Welcome drinks, brunch | `extraEvents` |
| Order of the day | `schedule` |
| Dress code and colour swatches | `dressCode` |
| Getting there, hotels | `travel` |
| Menu, and the mains guests choose | `menu`, `mains` |
| Things to do | `activities` |
| Registry. Add `url` to turn a card into a link | `registry` |
| Story photos and captions | `story` |
| Hero photos | `heroImages` |
| Sample guests for the dashboard | `sampleGuests` |

**Photos** are in `public/images/`. Replace `hero.jpg` (landscape, about 2200px wide) and `hero-m.jpg` (portrait crop for phones) with your own, then add story photos and point `story` at them. Next.js resizes them automatically.

**Colours and fonts.** The colours are CSS variables at the top of `app/globals.css`. The fonts are in `app/fonts.ts`: Pinyon Script, Cormorant Garamond and Archivo.

**Link previews.** Set `NEXT_PUBLIC_SITE_URL` (for example `https://clara-and-sam.com`) so the photo shows when the link is shared.

## Project layout

```
app/
  layout.tsx        fonts, metadata
  page.tsx          the page, section by section
  globals.css       all styles
  fonts.ts          next/font setup
  icon.svg          favicon
components/
  Intro.tsx         wax-seal envelope opening
  TopBar.tsx        monogram bar and section menu
  Hero.tsx          photo hero
  DateReveal.tsx    scratch-off date and countdown
  StoryGallery.tsx  staggered story photos and guest uploads
  Bands.tsx         full-width title bands, embossed frame
  GuestBook.tsx     RSVP form and guest dashboard
  ScrollEffects.tsx scroll reveal, hero parallax, progress line
  CopyAddress.tsx, QrCode.tsx
lib/content.ts      all wedding details
```

## Before you go live: collect replies for real

At the moment, RSVPs and guest photo uploads are kept **only in each visitor's own browser** (`localStorage`), so the couple can't see what guests send from their own phones. To collect replies:

1. Add a database. Vercel Postgres, Supabase or Neon all work, or use a Google Sheet through its API.
2. Add a route handler, `app/api/rsvp/route.ts`, that saves a reply (`POST`) and lists replies (`GET`).
3. In `components/GuestBook.tsx`, replace the `localStorage` load and save with `fetch('/api/rsvp')` calls.
4. Put the guest dashboard behind a password or move it to its own page (for example `app/dashboard/page.tsx`), because guests shouldn't see each other's replies.

Also replace the illustrative QR code (`components/QrCode.tsx`) with a real code that points to your photo-upload link.

## Accessibility

- Every animation is skipped when the visitor has asked their device for reduced motion.
- All content is in the page without JavaScript. The animations only add to it.
- The date can be revealed with a button instead of scratching.
