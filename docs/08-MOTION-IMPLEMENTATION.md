# 08 — MOTION & INTERACTION FIDELITY: Canto da Sereia Moda Praia

---

## Executive Summary

This document defines the **Motion Grammar & Interaction Architecture** for **Canto da Sereia Moda Praia**, reverse-engineered from `haoqi.design`. Every animation serves a functional purpose (spatial orientation, content hierarchy, magnetic feedback) without gratuitous decoration or scroll jank.

---

## 1. Complete Interaction & Motion Matrix

| INTERACTION NAME | TRIGGER | TARGET ELEMENT | ANIMATED PROPERTY | DURATION | EASING FUNCTION | SCROLL RELATIONSHIP | RESPONSIVE BEHAVIOR |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero Entrance Sequence** | `DOMContentLoaded` event | Header, 3D bubble word, monumental headline | `opacity`, `transform (translateY)` | `800ms` staggered | `cubic-bezier(0.16, 1, 0.3, 1)` | Static trigger on page load | Reduced delay on mobile screens |
| **Monolithic Text Line Reveal** | `IntersectionObserver` threshold `0.2` | `.statement-editorial-title`, `.balloon-title`, `.tunnel-main-title` | `clip-path (inset)`, `transform (translateY)` | `700ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Fires once when scrolled into view | Standard reveal on all viewports |
| **Project Card Media Unveil** | `IntersectionObserver` threshold `0.15` | `.project-media-wrapper` | `transform (scale, translateY)`, `opacity` | `650ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Sequential staggered reveal per row | Stagger disabled on mobile stack |
| **Magnetic Mouse 3D Tilt** | `mousemove` over window | `#bubble-wrapper`, `#floating-heart`, `#floating-cursor` | `transform (translate3d, rotate)` | Real-time (`lerp(0.08)`) | Linear interpolation | Independent of scroll position | Disabled on touch screens (`pointer: coarse`) |
| **Real-time HUD Coords Tracker** | `mousemove` over window | `#hud-mouse-coords`, `.footer-hud-coords` | Text node string update | Immediate (`0ms`) | Direct DOM update | Active across entire page height | Displays static default on touch devices |
| **Cutout Portrait Parallax** | `scroll` window event | `.cutout-portrait-frame` | `transform (translateY)` | Continuous | Smooth scroll factor (`offset * 0.08`) | Driven by window scroll position | Disabled on mobile viewports |
| **Header Backdrop Blur Shift** | `scroll` threshold `40px` | `.site-header` | `background-color`, `box-shadow` | `300ms` | `ease` | State switch on Y-scroll threshold | Preserved across all viewports |
| **Interactive Swatch Selector** | `click` on `.swatch-btn` | `#img-top-preview`, `#img-bottom-preview` | `opacity`, `transform (scale)` | `200ms` | `ease-out` | User action trigger | Fully touch-optimized |
| **Dark Tunnel Particle Drift** | Continuous loop | `.tunnel-particle-canvas` | `background-position` | `20000ms` infinite | `linear` | Background ambient loop | Low-intensity background layer |

---

## 2. Technical Implementation & Performance Controls

1. **Hardware Acceleration & Layer Isolation:**
   - All animated elements use GPU-accelerated CSS properties (`transform`, `opacity`).
   - `will-change: transform, opacity` applied strictly during active transition states to prevent unnecessary memory allocation.

2. **IntersectionObserver Architecture:**
   - Scroll reveals are driven by native `IntersectionObserver` instances rather than high-frequency scroll event listeners, preventing layout thrashing and guaranteeing 60 FPS performance.

3. **Accessibility & Reduced Motion:**
   - Full compliance with `@media (prefers-reduced-motion: reduce)`:
     - Animations are set to `duration: 0.01ms`.
     - Parallax transforms and magnetic mouse tilt physics are bypassed for users with motion sensitivity.
