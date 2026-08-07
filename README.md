# Maven Solutions — Studio Website

Marketing site for Maven Solutions, a web & app development studio in Round Rock, TX.

**Stack:** Astro 5 · Tailwind CSS v4 · deploys anywhere static (built with Vercel in mind — same setup as the Coinly site).

## Quickstart

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Structure

```
src/
├── styles/global.css     # design tokens (@theme), buttons, cards, animations
├── layouts/Layout.astro  # <head>, fonts, scroll-reveal script
├── components/
│   ├── Nav.astro         # fixed nav + mobile menu
│   ├── Hero.astro        # headline, spec card, drafting grid
│   ├── Ticker.astro      # capabilities marquee
│   ├── Services.astro    # the four service cards (routes device)
│   ├── Work.astro        # selected work — placeholder wireframe covers
│   ├── Process.astro     # numbered 4-step timeline
│   ├── Why.astro         # dark band: proof points + stat counters
│   ├── CTA.astro         # closing call to action
│   └── Footer.astro
└── pages/index.astro     # assembles the homepage
```

## Design system

Everything is driven by the `@theme` block at the top of `src/styles/global.css`.
Change a token there and the whole site follows.

- **Palette:** paper `#F7F6F3` · ink `#14161D` · cobalt `#2438F0` · ice `#EEF1FE` · peri `#A0ADFF` (accent on dark)
- **Type:** Schibsted Grotesk (display) · Instrument Sans (body) · Spline Sans Mono (labels/annotations)
- **Identity:** a "drafting / spec sheet" motif — mono eyebrow labels, blueprint grid in the hero, the status spec card, services named as routes (`/websites`, `/apps`…), wireframe cover art on work cards.

Animations: page-load hero sequence (`.intro`), scroll reveals (`data-reveal`, stagger with `--rd`), ticker, counters, hover lifts. All respect `prefers-reduced-motion`.

## Placeholders to replace before launch

- [ ] **Work projects** in `src/components/Work.astro` — three fictional placeholders (Ember & Oak, Northline Fitness, Bloom Dental). Swap names + covers for real Maven builds; the wireframe SVGs are designed to be replaced by `<img>` screenshots.
- [ ] **Stats** in `src/components/Why.astro` — adjust to numbers Maven can honestly claim.
- [ ] **Email** in `CTA.astro` and `Nav.astro` (`hello@mavensolutions.com` is a placeholder).
- [ ] **Social links** in `Footer.astro`.
- [ ] **Domain** in `astro.config.mjs` (`site`) once registered.
- [ ] OG image (`public/og.jpg` + meta tag in `Layout.astro`).

## Roadmap (next increments)

1. Perfect the homepage (this pass).
2. Break out dedicated pages: `/work` (case studies), `/services`, `/about`, `/contact`.
3. Contact form with a backend (Google Apps Script like Coinly/Truss, or Resend).
4. Real project screenshots + case study template.
5. SEO pass: sitemap, robots, structured data, OG image.
6. Analytics (Vercel Analytics or Plausible).
