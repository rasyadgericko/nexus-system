# NEXUS_SYSTEM

> AI orchestration infrastructure for high-output creative teams and production houses.

A high-performance landing page built with vanilla HTML, CSS, and JavaScript — no build step, no bundler, no framework overhead.

---

## Overview

NEXUS_SYSTEM is a marketing landing page for an AI project orchestration platform targeting creative agencies and production houses. The design language is minimalist, monochrome, and data-dense — inspired by terminal interfaces and operational dashboards.

---

## Features

- **Interactive hero** — Aceternity-style isometric grid with hover color-fill effect (4,800 DOM nodes, event-delegated, built on idle)
- **Ambient lighting** — Fixed `mix-blend-mode: screen` overlay with breathing animations, visible through all opaque section backgrounds
- **Animated stat counters** — Ease-out expo number animation triggered on scroll
- **Bar chart reveal** — Staggered bar animations via IntersectionObserver
- **Tab switcher** — Console demo section with three content panels
- **Testimonial carousel** — Pixel-accurate translateX slider with auto-play, touch/swipe support, and dot navigation
- **CTA spotlight** — Static breathing top-glow + mouse-tracked radial spotlight with CSS custom properties
- **Scroll reveal** — Fade-up entrance animation for all major elements
- **Active nav highlighting** — Section-aware link states via IntersectionObserver
- **Responsive** — Fully mobile-optimised; hamburger menu with smooth open/close

---

## Tech Stack

| Layer | Tool |
|---|---|
| CSS utilities | [Tailwind CSS](https://tailwindcss.com) (CDN) |
| Icons | [Lucide](https://lucide.dev) v0.469.0 (CDN, deferred) |
| Typography | Space Grotesk (local woff2), JetBrains Mono (system fallback) |
| JS | Vanilla ES5-compatible, IIFE-scoped modules |
| Build | None — open `index.html` directly |

---

## Project Structure

```
nexus-system/
├── index.html          # Full page markup
├── styles.css          # All custom styles and animations
├── main.js             # All interactions and page logic
└── assets/
    ├── logo.svg        # Navbar and footer logo
    ├── favicon.png     # Browser tab icon
    ├── webclip.png     # iOS home screen icon
    └── fonts/
        ├── SpaceGrotesk-Light.woff2
        ├── SpaceGrotesk-Regular.woff2
        ├── SpaceGrotesk-Medium.woff2
        ├── SpaceGrotesk-SemiBold.woff2
        └── SpaceGrotesk-Bold.woff2
```

---

## Getting Started

No build step required. Open directly in a browser:

```bash
open index.html
```

Or serve locally for best results (avoids font CORS on some browsers):

```bash
# Python
python3 -m http.server 3000

# Node
npx serve .
```

Then visit `http://localhost:3000`.

---

## Performance

Optimised for high PageSpeed / Lighthouse scores:

- **Preconnect** to CDN origins (`cdn.tailwindcss.com`, `unpkg.com`)
- **Preloaded** critical font weights (Regular + Bold) to eliminate FOUT
- **Deferred** Lucide script — non-render-blocking
- **Explicit dimensions** on all `<img>` elements — zero CLS
- **requestIdleCallback** for hero grid build — keeps TTI clean
- **will-change: transform** on continuously-animated marquee and glow elements
- **content-visibility: auto** on comparison, testimonials, and pricing sections

---

## Browser Support

Modern evergreen browsers (Chrome 85+, Firefox 83+, Safari 15+). The `content-visibility` optimisation degrades gracefully in older browsers with no visual impact.

---

## License

MIT — free to use, modify, and distribute.
