# Nirav Korat — Portfolio

Personal portfolio for Nirav Korat: **AI + Finance + Technology**.
A dark, editorial site with a procedural 3D hero, built with Next.js (App Router), TypeScript,
Tailwind CSS 4, React Three Fiber / Drei and Framer Motion.

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
npm run lint
npm run build && npm start
```

## Edit your content

All content lives in `src/data/`. You should rarely need to touch components.

| File | What it controls |
|---|---|
| `personal.ts` | Name, taglines, hero copy, About text and interest cards, contact copy, site URL, resume path, portrait |
| `social.ts` | Email, GitHub, LinkedIn, Instagram. **Empty strings = not shown as live links.** |
| `projects.ts` | Project cards and detail pages (status, problem, features, stack, screenshots, links) |
| `skills.ts` | Technical expertise groups and the honest "Building with / Learning" tag |
| `journey.ts` | Timeline entries |
| `currently.ts` | "Currently Exploring" cards |
| `navigation.ts` | Navbar items (ids must match section ids) |

### Placeholders to replace

Search the code for `PLACEHOLDER` or check this list:

- [x] Email and LinkedIn added. Instagram is still empty in `src/data/social.ts`.
- [ ] `public/resume.pdf`: replace with your real resume (same file name).
- [ ] `src/data/personal.ts` → `portrait`: add a photo in `public/images/` (the About card shows an abstract visual until then).
- [ ] `src/data/personal.ts` → `siteUrl` or env `NEXT_PUBLIC_SITE_URL`: your real domain.
- [ ] `src/data/projects.ts`: GitHub links (Financial Market Intelligence is private for now), screenshots for
      Estate Frame and the concept projects, and real challenges/learnings where marked.
- [ ] Confirm the Financial Market Intelligence live demo URL is correct.

See [docs/EDITING_PROJECTS.md](docs/EDITING_PROJECTS.md) for a step-by-step guide to the Projects section.

## Contact form

The form validates input, has a honeypot field and a minimum fill time for spam protection, and never shows
a fake success message. It works in one of three modes, chosen automatically:

1. **Default: FormSubmit.** Messages are emailed to `social.email` through formsubmit.co (free, no account).
   The first message sends a one-time **"Activate form"** email to that inbox; click it once and every later
   message arrives normally. To use another service instead, set `NEXT_PUBLIC_CONTACT_ENDPOINT`
   (e.g. a Formspree URL).
2. **Email fallback:** if no endpoint is set but `social.email` is, submitting opens a pre-filled email draft
   and tells the visitor to press send in their mail app.
3. **Not configured:** with neither, the form explains that it isn't connected yet.

## 3D hero

`src/components/three/` holds a fully procedural scene (chrome sphere, glass rings, wire cage, particles)
lit by in-code Lightformers, so no models or HDR files are downloaded. It is lazy-loaded with
`next/dynamic`, uses fewer particles and lower DPR on mobile/touch devices, stops rendering when off screen,
stays still for `prefers-reduced-motion`, and falls back to a static CSS sphere when WebGL is unavailable.

## Deploy to Vercel

1. Import this repository at vercel.com/new (framework preset: Next.js).
2. Add `NEXT_PUBLIC_SITE_URL` (and optionally `NEXT_PUBLIC_CONTACT_ENDPOINT`) in Project → Settings → Environment Variables.
3. Deploy.

## Structure

```
src/
  app/            routes: /, /projects, /projects/[slug], /about, /contact, sitemap, robots, OG images
  components/
    layout/       Navbar, Footer, BackToTop, CurrentYear
    sections/     Hero, About, Projects, Skills, Journey, Currently, Contact
    three/        HeroVisual (loader + fallback), HeroScene, FloatingObject, SceneFallback
    ui/           Button, ProjectCard, ProjectCover, SectionHeading, TechnologyCard, SocialLinks, ContactForm, ...
  data/           all editable content
  hooks/          useReducedMotion, useMediaQuery
  lib/            utils, motion presets, contact validation
```
