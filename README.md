# Rheinel Fred M. Lacson — Portfolio (Next.js)

Live site: https://rheinlacson.netlify.app/

Version 2.1: the portfolio migrated from plain HTML/CSS/JS to
**Next.js (App Router) + React + TypeScript + Tailwind CSS**, with the first design step done:
the stars, moon, and galaxy effects are gone and the background is now a grain gradient
(React Bits **Grainient**) in the site's own colors.

## Run it

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the finished static site to /out
```

## Deploy

**Netlify** (current host): connect the repo or drag-drop. `netlify.toml` already sets
`npm run build` and publishes the `out` folder.
**Vercel**: import the repo, no settings needed.

The site is a static export (`output: "export"` in `next.config.ts`). Remove that line if you ever need API routes.

## Structure

```
src/
├── app/
│   ├── layout.tsx            Fonts, theme init, nav, cursor, grain background, back-to-top (shared by every page)
│   ├── globals.css           All site styles (was css/style.css)
│   ├── page.tsx              Home          (/)
│   ├── about/page.tsx        About         (/about)
│   ├── projects/page.tsx     Projects      (/projects)
│   ├── resume/page.tsx       Resume        (/resume)
│   ├── certifications/page.tsx
│   ├── blog/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── Nav.tsx               Navbar, theme toggle, mobile menu, sliding pill
│   ├── Footer.tsx            Footer (3 copy variants, same as the old site)
│   ├── Typewriter.tsx        Hero tagline
│   ├── ContactForm.tsx       Form + validation + Formspree
│   ├── GrainBackground.tsx   Full-screen grain gradient behind every page (colors per theme)
│   ├── Grainient/            React Bits <Grainient /> (JS + CSS variant) with TypeScript types
│   ├── CustomCursor.tsx, BackToTop.tsx, PageTransition.tsx
│   └── effects/              Behaviour for the page markup: ScrollEffects, StackDeck,
│                             ProjectGalleries, HoverEffects, AboutEffects, BlogExpand
└── styles/                   CSS that only belongs to one page (about, contact, certifications, projects)
public/assets/                Images (.webp), logo, resume PDF
```

## Notes

- Pages are Server Components; only the interactive parts are Client Components (`"use client"`).
- Tailwind is installed **without its preflight reset**, so nothing in the current design changes.
  Utility classes are ready to use for the redesign.
- Background colors live in `src/components/GrainBackground.tsx` (`PALETTES`, one per theme). Grain strength, speed, and
  cursor interaction are props on `<Grainient />` there (`grainAmount`, `speed`, `interactive`, `clickSwirl`).
- Old URLs such as `/about.html` still resolve on Netlify because the exported files are `about.html`, `blog.html`, etc.
- Contact form: turn on spam protection in the Formspree dashboard.
