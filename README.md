# Ahmad Raza — Bureau Chief Portfolio

A premium, editorial-styled personal portfolio for a Bureau Chief / senior
journalist, built with Next.js 15 (App Router), React, TypeScript, Tailwind
CSS, Framer Motion, and Lucide icons.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000. This project needs internet access on first
build/dev run to fetch the Google Fonts (Fraunces, Inter, JetBrains Mono)
used in `app/layout.tsx`.

```bash
npm run build
npm run start
```

## Before you publish — replace placeholder content

Every piece of biographical, contact, and testimonial content in this
project is a **placeholder** and must be reviewed and replaced with real,
verified information before the site goes live:

- **`lib/data.ts`** — single source of truth for the whole site: name, bio,
  contact details, career history, achievements, coverage areas, skills,
  and testimonials. Update every field here.
- **Testimonials** — currently attributed to generic roles ("Editorial
  Colleague", etc.). Replace with real, named, permissioned quotes only.
- **Contact form** (`components/Contact.tsx`) — the form currently only
  shows a local "sent" confirmation. Wire `handleSubmit` up to a real
  endpoint (a Next.js Route Handler under `app/api/contact`, or a service
  like Formspree/Resend).
- **Google Maps embed** — `components/Contact.tsx` has a placeholder map
  panel. Swap it for a real `<iframe>` embed of the office location.
- **Gallery** — `components/Gallery.tsx` shows one real photo (the uploaded
  portrait) plus five dashed "Add photo" placeholder tiles. Replace the
  `galleryPlaceholders` entries in `lib/data.ts` with real image paths once
  you have more field/press photos to use.
- **Social links** — update `profile.social` in `lib/data.ts` with real
  profile URLs.

## Photo usage

The uploaded photo was cropped and optimized into three variants under
`public/images/`:

- `hero-portrait.jpg` — 4:5 crop used in the hero section
- `about-square.jpg` — 1:1 crop used in the About section and Gallery
- `avatar.jpg` — tight face crop, reserved for future use (e.g. author byline)
- `og-image.jpg` — 1200×630 Open Graph/social share image

## Project structure

```
app/
  layout.tsx        Root layout, fonts, SEO metadata
  page.tsx           Composes all sections
  globals.css        Tailwind base + custom utilities
  sitemap.ts          Sitemap route
  robots.ts            Robots.txt route
components/
  Navbar.tsx           Sticky nav with active-section highlighting
  Hero.tsx              Hero with portrait, press-stamp badge, breaking ticker
  About.tsx             Bio, mission, stats
  Experience.tsx      Career timeline
  Achievements.tsx  Achievement cards
  NewsCoverage.tsx  Coverage-area grid
  Gallery.tsx           Photo gallery + lightbox
  Skills.tsx             Animated skill bars
  Testimonials.tsx  Testimonial cards
  Contact.tsx          Contact form, details, map placeholder
  Footer.tsx             Footer with quick links + socials
  SectionHeading.tsx  Shared section heading
  PageLoader.tsx      Initial load animation
  ScrollProgress.tsx  Top scroll progress bar
  ScrollToTop.tsx      Floating scroll-to-top button
  Lightbox.tsx           Gallery image lightbox
lib/
  data.ts                  All editable site content
  utils.ts                 Small helpers
public/images/           Optimized photo variants + favicon/OG assets
```

## Design notes

The visual language borrows from wire-service dispatches and press
credentials: a monospace utility face for datelines and bylines, a serif
display face for headlines, hairline rules, and a single deep-red accent
used sparingly for "live" and "breaking" signals. Dark theme throughout,
built with restrained glassmorphism on nav and cards.
