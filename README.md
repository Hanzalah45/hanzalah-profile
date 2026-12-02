# Hanzalah Seikhai - portfolio (Next.js + Motion)

JavaScript project. Next.js 15 (App Router), React 19, [Motion](https://motion.dev) (Framer Motion) for animation.
Builds to plain static files, so it runs on Netlify, Cloudflare Pages, or any Apache/Laragon folder.

## Run on your computer

```
npm install
npm run dev        # http://localhost:3000  (live reload)
```

## Build the static site

```
npm run build      # creates the "out" folder
```

Deploy: `npx vercel deploy --prod` (project `hanzalah-profile` on Vercel).
Forms: the contact form uses Netlify Forms, so it works once the site is on Netlify (Site settings > Forms > enable notifications).

## Where things are

| What | Where |
|---|---|
| All text, links, services, projects, FAQ | `lib/site.js` |
| Blog posts | `lib/posts.js` |
| Colours, fonts, spacing | `app/globals.css` (tokens at the top, `:root`) |
| Animations | `components/Motion.jsx` (Reveal, SectionHead), `Hero.jsx`, `Statement.jsx`, `Demo.jsx`, `Work.jsx`, `app/template.js` (page transitions) |
| Images, videos, fonts | `public/img`, `public/videos`, `public/fonts` |

## Animation cheat sheet

- Fade-up on scroll: wrap anything in `<Reveal>` (`delay`, `y` props). `<Reveal as="a" href="...">` renders another tag.
- Scroll-linked effects: `useScroll` + `useTransform` (see `Statement.jsx`, the parallax in `Hero.jsx`).
- Enter/exit: `AnimatePresence` (see `Work.jsx`, `Demo.jsx`, `Nav.jsx`).
- Visitors with "reduce motion" turned on get no movement (`MotionConfig` in `Providers`).

## Before going live

Set `NEXT_PUBLIC_SITE_URL` (Netlify > Environment variables) to your real domain. It drives canonical links, sitemap, robots and JSON-LD.
Default is `https://hanzalah-profile.vercel.app`.
