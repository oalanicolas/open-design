# Nubank

> Category: Fintech
>
> Saiba mais sobre o Nubank - sua vida financeira sem complicações, asteriscos ou letras miúdas.

## Palette

- **primary:** `#820AD1`
- **secondary:** `#3E1874`
- **secondary-foreground:** `#000000`
- **tertiary:** `#D2A5FF`
- **neutral:** `#777777`
- **background:** `#FFFFFF`
- **foreground:** `#000000`
- **surface:** `#FFFFFF`
- **surface-foreground:** `#000000`
- **card:** `#FFFFFF`
- **card-foreground:** `#000000`
- **popover:** `#FFFFFF`
- **popover-foreground:** `#000000`
- **muted-foreground:** `#777777`
- **accent:** `#820AD1`
- **destructive:** `#D01D1C`
- **border:** `#E4E4E4`
- **input:** `#FFFFFF`

## 1. Visual Theme & Atmosphere

Somos incansáveis pra você não precisar ser | Nubank reads as a **shadcn-neutral** system. Saiba mais sobre o Nubank - sua vida financeira sem complicações, asteriscos ou letras miúdas. The visual language is anchored by the primary CTA color `#820AD1`. Surfaces sit on `#FFFFFF` with text in `#000000`. Depth is communicated through alpha-bordered hairlines rather than aggressive contrast.

## 2. Color Palette & Roles

Primary actions use `#820AD1`. secondary surfaces use `#3E1874`. destructive uses `#D01D1C` (never reuse the accent for errors).

## 3. Typography Rules

The primary face (`graphikRegular`) carries UI text, labels, and headings. Display sits at 56px/1.1, body at 16px/1.5.

## 4. Components

# extraction_gap(prose: 4. Components) — Buttons (primary/secondary/ghost), cards (default/hover), inputs (focus state), nav, badges. Note signature shadows or behavior.

## 5. Layout Principles

section padding uses the `1em` step. Spacing follows the extracted scale; mobile collapses by halving section padding and stacking grid columns.

## 6. Depth & Elevation

# extraction_gap(prose: 6. Depth & Elevation) — Shadow philosophy (shallow/deep). What creates perceived depth (alpha tints vs shadows). Brand-specific shadow names.

## 7. Do's and Don'ts

**Do** use the primary slot (`#820AD1`) for the dominant CTA on every surface. **Don't** reuse the accent (brand swatch) for destructive states — that role belongs to `#D01D1C`. **Do** hold the type scale tight; **don't** invent intermediate sizes outside the extracted scale.

## 8. Responsive Behavior

Spacing collapses by halving section padding at the medium breakpoint. Type scale clamps display headings to ~75% of desktop size on mobile. Container width consumes the viewport with a 1.5rem inset. Cards stack vertically; horizontal grids fall to single column.

## 9. Accessibility & Interaction

WCAG AA contrast across all text + background pairings. Focus rings use the brand ring slot at 2-3px outline. Tap targets minimum 44x44px. `prefers-reduced-motion` disables non-essential transitions. Keyboard navigation traverses all interactive surfaces in a logical order.

## 10. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: `#820AD1`
- Surface canvas: `#FFFFFF`
- Foreground / ink: `#000000`

### Example Component Prompt

Generate a hero with Somos incansáveis pra você não precisar ser | Nubank's layout. Use `#FFFFFF` as the canvas, Sans for headlines, and a primary CTA with `#820AD1` background and `24px` radius.

### Iteration Guide

1. Start from the extracted tokens — don't invent.
2. Apply component recipes exactly before introducing variants.
3. Match the brand's spacing rhythm; avoid arbitrary stops.
4. Keep type weights tight — display, heading, body only.

## 11. Implementation

Stack: Next.js 16 + Tailwind v4 + shadcn/ui (or equivalent). Tailwind config maps each `colors.*` slot to a CSS variable mounted on `:root`. Components consume `var(--primary)` etc. directly via shadcn naming. Build pipeline: tokens.json → globals.css → component library.

---
<!-- migrated from apps/design/src/data/designs/nubank/DESIGN.md -->