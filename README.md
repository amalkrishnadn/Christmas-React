# Winter Wonderland

An interactive, storybook-at-night Christmas web application built with **React 19**, **Vite**, **Tailwind CSS**, **Framer Motion**, **HTML5 Canvas**, **`canvas-confetti`**, **`react-router`**, and the **Web Audio API**.

All artwork, icons, illustrations, animations, and festive audio are generated procedurally using **SVG**, **CSS**, **Canvas 2D**, and **Web Audio synthesis**—no external image or audio assets, no backend, and ready to deploy to **Vercel**.

---

## Features & Pages

- **Winter Village (`/`)**: Layered SVG night village with snow-capped mountains, glowing moon, twinkling stars, cozy cottages with rising chimney smoke, interactive village lights, and a live countdown to **25 December**.
- **Decorate the Tree (`/tree`)**: Drag-and-drop (plus touch & keyboard placement) baubles, candy canes, bells, snowflakes, fairy lights, and a star topper; toggle garland lights, auto-save to `localStorage`, and **download as PNG**.
- **Advent Calendar (`/advent`)**: 25 numbered doors featuring 3D `rotateY` card-flip animations revealing festive fun facts, holiday jokes, and mini challenges, persisted in `localStorage`.
- **Catch the Gifts (`/game`)**: HTML5 `<canvas>` arcade game with delta-time movement, keyboard (`←`/`→`, `A`/`D`, `P` pause) and touch/pointer controls, rising difficulty, lives, and persistent high score.
- **Secret Gift (`/gift`)**: Tap or press to shake the ribbon-wrapped mystery box and burst it open with `canvas-confetti` to reveal a randomized festive keepsake, coupon, or fortune.
- **Wish Card Maker (`/card`)**: Pick from 4 illustrated storybook themes, customize recipient, message, and sender with a live preview, auto-save drafts to `localStorage`, and export a crisp PNG card.
- **Global Atmosphere & Sound**:
  - Shared single-`requestAnimationFrame` `<canvas>` for 3-layer parallax snowfall and desktop cursor sparkles (capped at **150 particles** on desktop, **50** on mobile, scaled by delta time, and paused when the tab is hidden).
  - Twinkling navbar string lights and Santa's sleigh flying across the sky every 30 seconds.
  - Pure Web Audio API SFX and a synthesized **Jingle Bells** loop (**muted by default** with navbar toggles).
  - Full `prefers-reduced-motion` support and keyboard accessibility.

---

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Framer Motion (`MotionConfig reducedMotion="user"` & `AnimatePresence`)
- `react-router` (`BrowserRouter`, shared layout route, `React.lazy` + `Suspense`, and `*` 404 route)
- `canvas-confetti`
- `@fontsource/mountains-of-christmas` & `@fontsource/plus-jakarta-sans` (self-hosted fonts)

---

## Local Development

```bash
npm install
npm run dev
```

Build and preview the production bundle locally:

```bash
npm run lint
npm run build
npm run preview
```

---

## Deploying to Vercel

This project includes [`vercel.json`](./vercel.json) with an SPA fallback rewrite (`/(.*) -> /index.html`) so refreshing any client-side route (such as `/tree`, `/advent`, `/game`, `/gift`, or `/card`) works without returning a 404.

### Option 1: Vercel CLI
```bash
npm i -g vercel
vercel
```
Accept the defaults:
- **Framework Preset**: `Vite`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

For a production deployment:
```bash
vercel --prod
```

### Option 2: Vercel Dashboard (Git Integration)
1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the auto-detected **Vite** preset (`npm run build` → `dist`) and click **Deploy**.
