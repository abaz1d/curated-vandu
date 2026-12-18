---
name: CURATED — The Art of Gifting
description: Editorial luxury minimalist gifting catalog and cart experience built on monochrome ink/paper contrast with sharp lime precision accents.
colors:
  lime-signal: "#cdff00"
  joy-cobalt: "#1649ff"
  joy-sun: "#ffb800"
  joy-coral: "#e03e2d"
  joy-emerald: "#178a4b"
  ink-obsidian: "#101010"
  ink-soft: "#161616"
  warm-paper: "#f4f3eb"
  pure-white: "#ffffff"
  editorial-cream: "#e9e8df"
  graphite-muted: "#5c5c55"
  stone-muted: "#b7b7b3"
  hairline-light: "rgba(15, 15, 15, 0.12)"
typography:
  display:
    fontFamily: "'satoshi', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(36px, 5.4vw, 80px)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  display-italic:
    fontFamily: "'serifItalic', Georgia, 'Times New Roman', serif"
    fontSize: "clamp(32px, 3vw, 52px)"
    fontWeight: 400
    lineHeight: 1.08
    letterSpacing: "-0.005em"
  numeral:
    fontFamily: "'serifNum', Georgia, 'Times New Roman', serif"
    fontSize: "clamp(38px, 3.6vw, 56px)"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  body:
    fontFamily: "'satoshi', 'Helvetica Neue', Arial, sans-serif"
    fontSize: "16.5px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
rounded:
  sm: "4px"
  pill: "999px"
spacing:
  gutter-desktop: "56px"
  gutter-mobile: "20px"
  section-desktop: "clamp(64px, 7vw, 112px)"
  section-mobile: "48px"
  grid-gap: "clamp(16px, 2vw, 28px)"
components:
  button-primary:
    backgroundColor: "{colors.ink-obsidian}"
    textColor: "{colors.warm-paper}"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
  button-primary-hover:
    backgroundColor: "{colors.lime-signal}"
    textColor: "{colors.ink-obsidian}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-obsidian}"
    rounded: "{rounded.sm}"
    padding: "11px 20px"
  card-product:
    backgroundColor: "{colors.pure-white}"
    rounded: "{rounded.sm}"
    padding: "18px"
---

# Design System: CURATED — The Art of Gifting

## Overview

**Creative North Star: "The Editorial Gift Monograph"**

CURATED translates corporate and seasonal gifting into a restrained, high-contrast editorial monograph inspired by `ad.boutique`. Generous warm-paper margins, crisp hairline borders, and alternating `#101010` ink and `#f4f3eb` paper surfaces frame each gift set like an archival edition rather than a loud storefront.

Motion and precision accents stay disciplined: bold geometric sans-serif headings pair with italic editorial serifs, while `#cdff00` lime appears strictly as an active indicator, hover radial fill, floating menu orb, and custom pointer.

**Key Characteristics:**
- High-contrast monochrome ink (`#101010`) and warm paper (`#f4f3eb`) grounds with `4px` structural radius
- Self-hosted `satoshi`, `serifItalic`, and `serifNum` typography with `tabular-nums` on all prices and counters
- Sticky adaptive top header (`.v5c-bar`), WAAPI curved FLIP bottom `Menu` orb (`.v5c-orb`), and horizontal card drawer (`.v5m`)
- Radial-fill hover buttons (`.adb-btn`), sibling-dimming link rows (`.adb-paths-list`), and WAAPI arc-to-cart feedback

## Colors

A strictly restrained monochrome palette punctuated by a single electric lime interaction signal.

### Primary
- **Lime Signal** (`#cdff00`): Active dots, radial button hover fill, floating Menu orb, active filter indicators, and text selection highlight.

### Joyful Creative Accents
- **Joy Cobalt** (`#1649ff` / `--joy-cobalt`): Primary action accents, `CORPORATE` category pills, active thumbnail outlines, and focus highlights.
- **Joy Sun** (`#ffb800` / `--joy-sun`): Hero italic highlight, active slide dot indicators, slider arrow hover, and soft warm customization callout wash (`--joy-sun-soft: #fff6d6`).
- **Joy Coral** (`#e03e2d` / `--joy-coral`): `SEASONAL` category pills, story quote tags, and creative milestone markers.
- **Joy Emerald** (`#178a4b` / `--joy-emerald`): Cart confirmation highlights, customization readiness indicators, and multi-address shipping steps.

### Neutral
- **Ink Obsidian** (`#101010`): Primary ink on light surfaces, dark hero/footer ground, primary button surface, and active courier cards.
- **Ink Soft** (`#161616`): Raised dark card surface inside `.adb-ink` sections.
- **Warm Paper** (`#f4f3eb`): Primary page canvas (`.adb-paper`), text on dark ink grounds, and Cart Drawer background.
- **Pure White** (`#ffffff`): Elevated product cards, filter inputs, detail modal, and Cart summary bar.
- **Editorial Cream** (`#e9e8df`): Media placeholder background behind 4:3 product photography.
- **Graphite Muted** (`#5c5c55`): Secondary descriptions, category counts, and muted labels on light grounds.
- **Stone Muted** (`#b7b7b3`): Secondary copy and footer navigation links on `#101010` dark grounds.
- **Hairline Light** (`rgba(15, 15, 15, 0.12)`): Structural `1px` dividers, card borders, and ruled list separators.

### Named Rules
**The One-Signal Rule.** `#cdff00` lime is reserved strictly for active state indicators, button hover fills, the floating Menu orb, and selection highlights—never as a background wash over large content blocks.

## Typography

**Display Font:** `'satoshi', 'Helvetica Neue', Arial, sans-serif` (paired with `'serifItalic'` for expressive emphasis and `'serifNum'` for step/preloader numerals)
**Body Font:** `'satoshi', 'Helvetica Neue', Arial, sans-serif`

**Character:** Crisp geometric sans-serif authority balanced by italic serif pauses for emotional lift and classical serif numerals for sequence and telemetry.

### Hierarchy
- **Display Hero** (`700`, `clamp(36px, 5.4vw, 80px)`, `1.02`, `-0.025em`): Landing hero headline paired with `serifItalic` second line.
- **Display Section** (`700`, `clamp(32px, 3vw, 52px)`, `1.08`, `-0.015em`): View headlines (`Why CURATED`, `Products`, `How to Order`, `Stories`, `Contact`).
- **Title / Card** (`700`, `17px–24px`, `1.22–1.25`): Product card titles, Vision/Mission headings, and order steps.
- **Body** (`400`, `16.5px` desktop / `15.5px` mobile, `1.5`): Editorial copy capped at `58ch` measure (`max-width: 58ch` on `.text-lead`).
- **Label / Numeric** (`600–700`, `11.5px–15px`, `tabular-nums`): Category badges, IDR prices, cart counts, and courier fees.

### Named Rules
**The Direct-Headline Rule.** Never place uppercase tracked kickers or eyebrows above display headings; let the `satoshi` + `serifItalic` headline carry its own hierarchy.

## Layout

Centered container (`--adb-wrap-max: 1440px`) with `--adb-gutter` (`56px` desktop, `20px` mobile) and responsive section rhythm (`--adb-section`: `clamp(64px, 7vw, 112px)` desktop, `48px` mobile).

- **Products Grid (`.cur-prod-grid`)**: `4` columns (`> 1200px`), `3` columns (`<= 1200px`), `2` columns (`<= 860px`), and `1` column (`<= 520px`), with `min-width: 0` and `overflow-wrap: anywhere` preventing card overflow.
- **Order Timeline (`.pz-grid`)**: Two-column sticky stage + clickable milestone stack on desktop (`>= 1024px`), collapsing to a single-column vertical rail with `.pz-node` circle markers on mobile.

## Elevation & Depth

Surfaces rely primarily on tonal contrast (`#ffffff` cards on `#f4f3eb` paper) and `1px` hairline borders; shadows appear on hover lift or floating overlays.

### Shadow Vocabulary
- **Shadow 1 (`--adb-shadow-1`)**: `0 1px 1px rgba(38, 32, 18, 0.04), 0 2px 6px -1px rgba(38, 32, 18, 0.05), 0 10px 24px -10px rgba(38, 32, 18, 0.1)` — hover lift on product, story, and timeline cards.
- **Shadow 2 (`--adb-shadow-2`)**: `0 1px 2px rgba(38, 32, 18, 0.04), 0 6px 14px -4px rgba(38, 32, 18, 0.07), 0 22px 44px -16px rgba(38, 32, 18, 0.16)` — showcase triptych hover and Product Detail modal.
- **Shadow Float (`--adb-shadow-float`)**: `0 8px 30px rgba(16, 16, 16, 0.22)` — floating Menu orb and status toast.

### Named Rules
**The Soft-Elevation Rule.** Zero-blur neo-brutalist offset shadows (`box-shadow: 4px 4px 0 #000`) are prohibited; depth comes exclusively from hairline borders, tonal shifts, and multi-layered soft shadows.

## Shapes

Sharp architectural geometry anchored by `--adb-radius: 4px` across buttons, cards, inputs, modals, and category pills—contrasted only by circular `50%` dots and the floating `Menu` orb.

## Components

### Buttons
- **Shape:** Sharp `4px` corners (`--adb-radius`), minimum `44px` touch target (`38px` compact `.adb-btn--sm` in dense card rows).
- **Primary (`.adb-btn--primary`)**: `#101010` ink fill, `#f4f3eb` paper text, `11px 20px` padding, radial `#cdff00` lime circle expansion (`::before` `scale(0)` to `scale(1)` over `700ms cubic-bezier(0.33, 1, 0.68, 1)`).
- **Hover / Focus:** Text transitions to `#101010`, arrow shifts `+3px` horizontally, focus ring uses `2px solid #101010` on light or `#cdff00` on dark.
- **Secondary (`.adb-btn--secondary`)**: Transparent fill with `1px solid rgba(15, 15, 15, 0.38)` border; radial hover fills with foreground ink.

### Chips & Filter Tabs
- **Style:** `4px` radius hairline buttons (`.cur-filter-tab`) with a `7px` status circle.
- **State:** Active tab flips to `#101010` ink fill, `#f4f3eb` text, and `#cdff00` lime dot.

### Cards / Containers
- **Corner Style:** `4px` radius (`--adb-radius`).
- **Background:** `#ffffff` on `#f4f3eb` paper (`#161616` inside dark `.adb-ink` monoliths).
- **Border:** `1px solid rgba(15, 15, 15, 0.12)` (`rgba(15, 15, 15, 0.38)` on hover).
- **Internal Padding:** `18px` on product cards, `24px–40px` on monoliths and modals.

### Inputs / Fields & Interactive Extensions
- **Style:** `4px` radius, `1px solid rgba(15, 15, 15, 0.38)` border, `#ffffff` background, `40px` min-height.
- **Numeric Quantity Input (`QtyInput`):** Direct keyboard digit input (`inputMode="numeric"`) with select-on-focus, `Enter`/`Escape`/`ArrowUp`/`ArrowDown` shortcuts, and `tabular-nums`.
- **Product Photo Slider (`ProductSlider`):** Scroll-snap horizontal multi-angle gallery with prev/next arrows, dot pagination, slide counter, and optional thumbnail strip (`showThumbs`).
- **Customization Alert (`.cur-custom-alert`):** Full `1px` perimeter border + soft multi-stop joyful tint + leading icon badge (no one-sided border stripes) highlighting custom branding & item flexibility.
- **Focus:** Inherits `2px` high-contrast `:focus-visible` outline; Top-Layer `<dialog>` modals suppress the custom `.v5-cur` cursor (`data-modal-open`) so native pointer/text cursors remain visible inside dialogs.

### Navigation
- **Adaptive Header (`.v5c-bar`)**: Fixed `72px` (`64px` mobile), `backdrop-filter: blur(16px)`, flips `.is-over-dark` polarity over `#101010` sections; houses `CURATED.` mark, 6-view desktop links with lime underline, Cart pill with live count & IDR total, and `Menu` dot trigger.
- **Floating Orb & Horizontal Drawer (`.v5c-orb`, `.v5m`)**: Curved WAAPI FLIP animation morphs `.v5c-mtrig__dot` into the bottom-center `84px` (`70px` mobile) lime orb on scroll; clicking opens the dark horizontal 6-card preview drawer with integrated search and category filters.

## Do's and Don'ts

### Do:
- **Do** preserve `tabular-nums` on every price, item counter, and page index (`01 / 06`).
- **Do** keep all scroll-reveal elements visible by default (`opacity >= 0.92`) and honor `prefers-reduced-motion: reduce`.
- **Do** use native `<dialog>` with backdrop blur and `overflow-x: hidden` for modals and the right-side Cart Drawer.

### Don't:
- **Don't** reintroduce neo-brutalist thick black borders, card tilt rotations, confetti, or hard offset shadows (`4px 4px 0`).
- **Don't** place tracked uppercase eyebrows/kickers above display headings.
- **Don't** hardcode system fonts for display or numeric headings where `satoshi`, `serifItalic`, or `serifNum` apply.
