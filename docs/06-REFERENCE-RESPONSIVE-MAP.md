# 06 — REFERENCE RESPONSIVE MAP: Mobile & Multi-Device Adaptation Architecture

---

## Executive Summary

In accordance with **MANIFESTO.md Rule 14**, responsive design is NOT simple column stacking (`flex-direction: column`). This document defines the multi-device adaptation architecture derived from the reference, ensuring that mobile (`390x844`), tablet (`768x1024`), and desktop (`1440x900`) viewports retain equal visual impact, intentional spatial density, and narrative strength.

---

## 1. Responsive Breakpoint Specification

```css
/* Core Breakpoint Token System */
--breakpoint-mobile:  390px;  /* Mobile Viewports (iPhone 12/14/15) */
--breakpoint-tablet:  768px;  /* iPad / Tablet Viewports */
--breakpoint-laptop:  1024px; /* Small Laptops / Tablets Landscape */
--breakpoint-desktop: 1440px; /* Standard Desktop Viewport Target */
```

---

## 2. Component-by-Component Responsive Adaptation Matrix

| COMPONENT / SCENE | DESKTOP VIEWPORT (1440px) | TABLET VIEWPORT (768px) | MOBILE VIEWPORT (390px) | RESPONSIVE REASONING & INTENT |
| :--- | :--- | :--- | :--- | :--- |
| **01. Header Navigation** | Full horizontal bar: Logo left, center badge stickers, navigation links right, live HUD metrics. | Logo left, collapsed badge stickers, navigation links right. | Compact header bar: Logo left, live store status pill center, burger/action button right. | Eliminates header clutter on mobile while keeping core brand identity and immediate store status visible. |
| **01. Hero Entrance** | Asymmetric 3-layer composition: Monumental headline (`110px`), 3D floating bubble word (`"Sereia"`), right-aligned hero model photo ([`imgi_66`](file:///c:/cli/Canto%20da%20Sereia%20Moda%20Praia/imagens/imgi_66_643592702_18443058007107166_4918759059454859943_n.webp)). | Balanced 2-layer composition: Headline (`72px`), centered 3D bubble, hero photo centered underneath. | Vertical stack hierarchy: 3D bubble emblem top (`180px`), Monumental headline (`44px`), hero model photo occupying 65% viewport height below. | Preserves monumental typography impact and hero photo dominance without squeezing elements horizontally. |
| **02. Brand Statement** | 2-column editorial layout: Left column 35% (cutout portrait/mural), Right column 65% (large headline & manifesto lead). | 2-column layout (40% / 60%) with reduced font sizes (`28px`). | 1-column vertical rhythm: Cutout mural portrait top with handwritten signature, followed immediately by bold manifesto text (`22px`). | Maintains narrative flow: visual anchor first, followed by readable brand story. |
| **03. Bento Showcase Grid** | Asymmetric multi-column grid (1-col main feature `100%`, 2-col splits `50%/50%`, 4-col rows `25%` each). | 2-column uniform grid for all cards, main feature remaining `100%` top. | Structured single-column bento flow (`100%` width per card) with full hairline borders, `+` crosshair ticks, and neon category tags. | Preserves bento card identity, high-DPI product detail, and hairline border aesthetics on touch devices. |
| **04. 3D Shape Transition** | Full-width 3D blue/turquoise ocean polygon balloon container with centered extra-bold title (`84px`). | Medium 3D polygon container with title (`56px`). | Full-bleed rounded container with reduced 3D padding and strong title (`32px`). | Ensures 3D statement container remains legible and non-overflowing on mobile screens. |
| **05. Starfield / Dark Tunnel** | Full-bleed 100vw dark black section with 250vh scroll pinning and high-density radial wave rays. | Full-bleed dark section with 180vh scroll pinning and moderate ray density. | Full-bleed dark section with 120vh scroll pinning, simplified ray count (GPU optimized), and stacked 4.9★ review quotes. | Maintains maximum visual shock and contrast shift while protecting mobile frame rates and battery life. |
| **06. Interactive Playground** | Interactive canvas with draggable 3D objects and mouse coordinate tracking. | Touch-enabled canvas with tap-to-swap mix-and-match swatch preview. | Tap-to-select mix & match preview cards with instant top/bottom swatch toggle. | Replaces mouse hover physics with tactile touch selection optimized for thumbs. |
| **07. Footer & Outro** | Iridescent sky blue mesh background: Monumental headline (`76px`) over 3D bubble logo + 2-column contact metadata footer. | Centered headline (`52px`) + 2-column footer. | Stacked vertical footer: Monumental headline (`36px`), prominent WhatsApp CTA button, SBC store address card, contact links. | Direct path to conversion: mobile users can tap once to launch WhatsApp or open Google Maps directions. |

---

## 3. Touch & Mobile Ergonomics Protocol

1. **Thumb Zone CTA Placement:** All primary conversion triggers (WhatsApp button, "Monte Seu Conjunto" builder CTA) are placed within the natural mobile thumb reach zone (bottom 35% of mobile screen).
2. **Tap Target Minimum Sizes:** Interactive buttons, links, and swatch pickers adhere to a strict minimum hit target of `48px x 48px` with clear active feedback states.
3. **No Horizontal Scroll Leakage:** Page container enforces `overflow-x: hidden` at root level; all technical grid lines and hairline borders resize via CSS `calc()` and container queries.
