# 07 — CLIENT DESIGN SYSTEM: Canto da Sereia Moda Praia

---

## Executive Summary

This document establishes the official **Client Design System** for **Canto da Sereia Moda Praia**. Built on the foundational manifesto principle:
- **REFERENCE DNA** controls **ARCHITECTURE, GRID, RHYTHM, AND GEOMETRY**.
- **CLIENT DNA** controls **COLOR ORIGIN, TYPOGRAPHY IDENTITY, PHOTOGRAPHY, AND COPY**.

---

## 1. Complete Color System & Token Specification

| TOKEN NAME | VALUE (HEX / RGBA) | SOURCE EVIDENCE | ROLE & APPLICATION | RATIONALE |
| :--- | :--- | :--- | :--- | :--- |
| `BRAND PRIMARY` | `#00B4D8` (`rgb(0, 180, 216)`) | Logo watercolor mermaid tail mark (`imgi_2`), illustration ocean background (`imgi_25`), mint high-waist swimsuit (`imgi_56`) | 3D bubble text gradient fill, primary brand anchor, active state highlights | Core ocean turquoise identity representing beauty, sea, and coastal energy. |
| `BRAND SECONDARY` | `#0077B6` (`rgb(0, 119, 182)`) | Logo subtitle text ("MODA PRAIA E FITNESS"), dark ocean depth contrast, men's sungas (`imgi_67`) | Subtitles, button gradient end, text link hover states | Deep ocean navy blue providing high contrast and structural weight. |
| `BRAND ACCENT` | `#8B5CF6` (`rgb(139, 92, 246)`) | Mascot digital illustrations (`imgi_25`, `imgi_33`, `imgi_38`), purple bikini bottom (`imgi_53`) | Accent glow effects, floating 3D heart/star accents, secondary category tags | Mystic mermaid violet adding warmth, magic, and feminine allure. |
| `BACKGROUND PRIMARY` | `#E0F7FA` → `#F0FDFA` → `#E2F1F8` | Coastal sunlight, clear cave waters in Jalapão (`imgi_39`) | Hero viewport atmospheric mesh gradient background | Soft, sun-drenched coastal water atmosphere replacing plain white. |
| `BACKGROUND SECONDARY`| `#F8FAFC` | Flat lay light wood floor & sand studio staging (`imgi_36` – `imgi_67`) | Scene 02+ background canvas with dot-matrix micro-pattern grid | Warm neutral canvas for editorial content readability. |
| `SURFACE` | `#FFFFFF` | Flat lay accessory frames, card backgrounds, glass header backdrop | Card containers, sticky header blur overlay, badge fill | Clean white surface providing crisp contrast for imagery and text. |
| `TEXT PRIMARY` | `#0F172A` (`rgb(15, 23, 42)`) | Brand logo lettering, physical product tag typography | Monumental extra-bold headlines, primary copy | Solid deep slate/black ensuring WCAG AAA legibility. |
| `TEXT SECONDARY` | `#475569` | Product catalog descriptions, store review copy | Body lead paragraphs, descriptive subtitles | Readable dark slate for long-form narrative comfort. |
| `INTERACTIVE` | `#10B981` (`rgb(16, 185, 129)`) | Store mural hand-painted green scales (`imgi_32`), handwritten signature overlay | Cursive signature overlay, active status dot indicator, tag pill borders | Vibrant sea green accent for personal human touchpoints and status indicators. |
| `BORDER` | `rgba(15, 23, 42, 0.08)` | Hairline grid architectural specification | Technical grid overlay lines, crosshair ticks (`+`), card borders | Subtle structural hairline boundaries preserving reference grid fidelity. |

---

## 2. Typography System & Geometry Mapping

| ROLE | TYPEFACE FAMILY | WEIGHT(S) | SIZE RANGE (DESKTOP / MOBILE) | LINE HEIGHT & TRACKING | RATIONALE & APPLICATION |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **DISPLAY** | `Syne` | `900` (Black) | `92px` / `38px` | `0.92` / `-0.04em` | Monumental extra-bold headline typography (`DESCUBRA A SEREIA...`). Matches reference typography geometry (bold, left-aligned, tight line-height) while asserting client authority. |
| **HEADING** | `Syne` | `800` (ExtraBold) | `36px` / `26px` | `1.22` / `-0.02em` | Section titles and editorial statements (`Se permita, seja livre, seja você`). |
| **BODY** | `Plus Jakarta Sans` | `400`, `500`, `700` | `18px` / `15px` | `1.75` / `normal` | Clean, modern, highly legible sans-serif for Portuguese text readability and customer storytelling. |
| **META / HUD** | `JetBrains Mono` | `500`, `600`, `700` | `11px` - `13px` | `1.2` / `+0.08em` | Technical HUD labels (`GMT-3 SBC`, `0696 X 0472 Y`), stamp badges, and navigation links. Replaces generic mono fonts. |
| **CURSIVE SIGNATURE** | `Caveat` | `600`, `700` | `48px` / `40px` | `1.0` / `-0.02em` | Handwritten cursive script for the brand signature overlay (`Canto da Sereia`). Captures authentic warmth, personal care, and store owner voice. |

---

## 3. Image Language & Staging Rules

1. **Aspect Ratios & Framing:**
   - Cutout Portrait Cards: `3.8:4` aspect ratio with `20px` border radius and `1px solid rgba(15, 23, 42, 0.1)` border.
   - Product Flat Lays: `1:1` square aspect ratio with clean studio lighting.
2. **Signature Overlapping Rules:**
   - Bright neon sea green (`#10B981`) handwritten cursive signature overlay (`Canto da Sereia`) positioned diagonally at `-10deg` across the top-left of the portrait image card.
3. **Hover Treatment:**
   - Smooth `scale(1.03)` image zoom with `0.5s ease` transition inside container overflow clipping.

---

## 4. Graphic Language & Motifs

- **Hairline Grid Overlay:** 12-column grid lines rendered in `rgba(15, 23, 42, 0.08)` with crosshair tick marks (`+`) at column intersections.
- **3D Translucent Glossy Bubble Text ("sereia"):** 3D volume bubble text styled with cyan/blue gradient fill, specular glass highlights, and perpetual levitation keyframes.
- **Floating 3D Accents:** 3D red heart (`💖`) and 3D cursor arrow (`📐`) levitating alongside the bubble text.
- **Dot-Matrix Micro-Grid Pattern:** `radial-gradient(rgba(15, 23, 42, 0.08) 1px, transparent 1px)` with `24px` grid spacing for Scene 02+ backgrounds.

---

## 5. Motion Personality

- **Levitation Loop:** `5000ms` Y-axis sine-wave float (`translateY(0px) → translateY(-16px)`).
- **Magnetic Mouse Physics:** Smooth damping `lerp(0.08)` tilt and vector displacement (`rotateX/Y max 15deg`).
- **Button / Link Hovers:** `250ms` transition, `-2px` Y-axis lift, turquoise border accent glow.
