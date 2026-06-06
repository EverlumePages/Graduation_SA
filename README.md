# 🎓 Graduation Celebration — A Magical Multi-Page Site

A wildly over-the-top, magical, masculine, whimsical congratulations site for
a graduate, built with **React + Vite + Tailwind CSS + React Router v6 +
Framer Motion**. Every element on every page is animated.

## Pages

1. **Home** — exploding confetti, 3D mortarboard centerpiece, animated
   "Congratulations" headline.
2. **Gallery** — two ornate framed photos with 3D tilt, sparkle bursts, laurel
   corners, and hanging tassels.
3. **Message** — heartfelt letter that reveals word-by-word with shimmer text
   and sparkle underlines.
4. **Surprise** — interactive Achievement Gift box. Tap 5 times to charge it,
   then watch it explode open into a spinning trophy reveal.
5. **Finale** — "Toss Your Cap!" button triggers a full-screen takeover of
   flying caps, fireworks, and confetti, plus a hand-drawn laurel flourish.

## Quick start

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Personalize it

Everything you'll typically want to change lives in **[`src/config.js`](src/config.js)**:

| Constant | What it controls |
|---|---|
| `GRADUATE_NAME` | The graduate's first name — flows through every page. |
| `GALLERY.ceremonyCaption` / `GALLERY.momentCaption` | The two photo captions. |
| `MESSAGE_LETTER` | The full text of the heartfelt note. Wrap words in `{{shimmer:word}}` or `{{underline:word}}` to apply effects. |
| `SURPRISE_REVEAL` | The personalized message that appears inside the opened gift. |
| `FINALE_MESSAGE` | The closing send-off. |

### Swap the photos

See [`public/README-photos.md`](public/README-photos.md). TL;DR: drop
`grad-ceremony.jpg` and `grad-moment.jpg` into `/public`. Until you do, the
Gallery page falls back to high-quality Unsplash placeholders automatically.

## Project structure

```
src/
├── components/
│   ├── backgrounds/     # persistent animated layers (stars, particles, floating caps)
│   ├── effects/         # confetti, sparkles, fireworks, cap-toss explosion
│   ├── gift/            # the achievement gift box + milestone orbs
│   ├── icons/           # hand-drawn SVGs (cap, diploma, laurel, trophy, tassel)
│   ├── ui/              # buttons, animated headings, shimmer text, tilt card
│   ├── Layout.jsx       # navbar + persistent backgrounds + outlet
│   ├── MagicalNavbar.jsx
│   └── PageTransition.jsx
├── hooks/               # usePrefersReducedMotion, useMousePosition
├── pages/               # the 5 routed pages
├── App.jsx              # routes + AnimatePresence
├── config.js            # ★ edit me to personalize
└── main.jsx
```

## Tech notes

- **Animations:** Framer Motion does the heavy lifting. Particles, confetti
  pieces, and floating decor use GPU-friendly transforms (translate/rotate/
  scale/opacity) only.
- **Reduced motion:** the site honors `prefers-reduced-motion` and halves
  particle counts; CSS keyframe loops are also dampened in `index.css`.
- **Mobile:** the navbar moves to the bottom on small screens, particle counts
  are reduced, and every interaction is tap-friendly.
- **No external animation libs:** confetti, sparkles, fireworks, and the cap
  rain are all hand-built — keeps the bundle tiny.

## Have fun

Built with love. Cap up. 🎓
