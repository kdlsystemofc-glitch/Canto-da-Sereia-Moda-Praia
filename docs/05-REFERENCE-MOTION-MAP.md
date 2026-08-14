# 05 — REFERENCE MOTION MAP: Motion Grammar & Interaction Logic

---

## Executive Summary

This document specifies the reverse-engineered motion design system of the reference site (`https://haoqi.design/`). Motion in this architecture is not decorative micro-animation; it is a **structural navigation mechanism** that guides user attention, establishes spatial depth, and creates tactile feedback.

---

## 1. Initial Page Load & Entrance Choreography

```
[0.0s] Page Load Initialized
  └── Canvas hairline grid fades in with opacity (duration: 400ms, ease-out)
  └── HUD Metadata text counters initialize (GMT-3 SBC time, coordinates counter count-up)
[0.3s] Hero 3D Asset Entrance
  └── Giant 3D Glossy "Sereia" translucent bubble graphic scales up (transform: scale(0.8) → scale(1.0), duration: 800ms, cubic-bezier(0.16, 1, 0.3, 1))
  └── Floating 3D Heart & Shell assets float with subtle perpetual sine-wave levitation Y-axis (+/- 12px, 4s duration loop)
[0.6s] Headline & Text Reveal
  └── Monumental headline ("MODA PRAIA COM AMOR") reveals line-by-line via CSS clip-path inset (inset(100% 0 0 0) → inset(0% 0 0 0), duration: 700ms)
[0.9s] Interactive HUD & Navbar Activation
  └── Header elements slide down into sticky position (translateY(-20px) → translateY(0), opacity: 1)
```

---

## 2. Scroll-Driven Physics & Pinning Mechanisms

### A. Parallax Layering (Hero & Statement Scenes)
- **Background Grid:** Scroll speed factor `0.3x` (moves slower than viewport, creating structural depth).
- **3D Floating Assets (Shells, Bubbles):** Scroll speed factor `1.25x` (moves faster than body text, floating above typography).
- **Headline & Body Text:** Scroll speed factor `1.0x` (standard viewport scroll velocity).

### B. Sticky HUD Metadata Bar
- The HUD metadata bar (`GMT-3 SBC`, mouse coordinates `X/Y`, live store status) remains persistently pinned along grid boundaries or sticky headers as the page scrolls.
- Numerical values (`X / Y` coordinates) continuously recalculate based on scroll offset and cursor movement.

### C. Full-Bleed Starfield / Bioluminescent Tunnel Scroll Pinning
- **Pin Duration:** `250vh` scroll length.
- **Behavior:** When the viewport reaches Scene 05 (the deep black tunnel scene), the outer container pins in place while internal canvas particles (bioluminescent ocean wave rays) accelerate radial expansion proportional to scroll delta (`scrollProgress 0.0 → 1.0`).
- **Exit Condition:** Upon reaching `scrollProgress = 1.0`, the container unpins smoothly and resumes standard page scroll into Scene 06.

---

## 3. Interactive Mouse Cursor & Magnetic Physics

1. **Mouse Coordinate Tracking:**
   - Real-time event listener tracks cursor position relative to viewport width/height (`window.innerWidth`, `window.innerHeight`).
   - Updates text HUD display: `X: [0000..1440] Y: [0000..0900]`.
2. **Magnetic Floating Assets:**
   - 3D hero assets (shells, sea stars, cursor arrows) calculate distance vector `(dx, dy)` from cursor center.
   - When cursor is within `200px` radius, assets subtly tilt (3D transform rotateX/rotateY max 15deg) and translate up to `24px` towards cursor position with smooth damping ease (`lerp(current, target, 0.08)`).
3. **Card Hover Micro-Interactions:**
   - Hovering over exhibition bento cards triggers:
     - Hairline border accent color shift (Neutral `#E5E7EB` → Brand Turquoise `#00B4D8`).
     - Card image subtle scale up (`scale(1.0) → scale(1.04)`, duration: 400ms, ease-out).
     - Category pill tag highlight (`background: #00B4D8`, `color: #FFFFFF`).

---

## 4. Text & Image Reveal Logic

* **Text Reveal Syntax:** Line-by-line reveal using `clip-path: inset(0 0 0 0)` triggered by `IntersectionObserver` with `threshold: 0.2`.
* **Image Reveal Syntax:** Image containers expand out of neutral grey placeholder blocks with subtle zoom-out filter blur transition (`filter: blur(8px) scale(1.1) → blur(0px) scale(1.0)`, duration: 600ms).

---

## 5. Performance & Frame-Rate Safety Constraints

> [!WARNING]
> - All scroll animations must utilize GPU-accelerated CSS properties (`transform: translate3d`, `opacity`, `will-change`).
> - Canvas particles in the Starfield/Wave tunnel scene must be rendered via Lightweight Canvas 2D or WebGL with a strict frame cap (60 FPS) and automatic fallback for reduced-motion settings (`prefers-reduced-motion: reduce`).
