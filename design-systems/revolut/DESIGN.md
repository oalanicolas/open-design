# Revolut

> Category: Fintech
>
> Join 35+ million customers globally using Revolut to send money to 160+ countries, hold up-to 36 currencies in app, spend in 150+ currenc...

## Palette

- **primary:** `#191c1f`
- **secondary:** `#00a87e`
- **secondary-foreground:** `#191c1f`
- **tertiary:** `#e23b4a`
- **neutral:** `#8d969e`
- **background:** `#f4f4f4`
- **foreground:** `#191c1f`
- **surface:** `#f4f4f4`
- **surface-foreground:** `#191c1f`
- **card:** `#f4f4f4`
- **card-foreground:** `#191c1f`
- **popover:** `#f4f4f4`
- **popover-foreground:** `#191c1f`
- **muted-foreground:** `#8d969e`
- **accent:** `#e23b4a`
- **destructive:** `#e23b4a`
- **border:** `#ffffff`
- **input:** `#f4f4f4`

## 1. Visual Theme & Atmosphere

Revolut reads as a **agent-ready** system. Join 35+ million customers globally using Revolut to send money to 160+ countries, hold up-to 36 currencies in app, spend in 150+ currencies, and manage their money. The visual language is anchored by the primary CTA color `#191c1f` paired with the `#e23b4a` accent for editorial moments. Surfaces sit on `#f4f4f4` with text in `#191c1f`. Depth is communicated through alpha-bordered hairlines rather than aggressive contrast.

## 2. Color Palette & Roles

Primary actions use `#191c1f`. secondary surfaces use `#00a87e`. brand accent `#e23b4a` reserves for editorial highlights, not generic CTAs. destructive uses `#e23b4a` (never reuse the accent for errors).

## 3. Typography Rules

The primary face (`Inter`) carries UI text, labels, and headings. Mono (`ui-monospace`) marks code and technical labels. Display sits at 48px/1.1, body at 16px/1.5.

## 4. Components

# extraction_gap(prose: 4. Components) — Buttons (primary/secondary/ghost), cards (default/hover), inputs (focus state), nav, badges. Note signature shadows or behavior.

## 5. Layout Principles

section padding uses the `48px` step. Spacing follows the extracted scale; mobile collapses by halving section padding and stacking grid columns.

## 6. Depth & Elevation

inset shadows (hairline) act as hairline borders rather than depth.

## 7. Do's and Don'ts

**Do** use the primary slot (`#191c1f`) for the dominant CTA on every surface. **Don't** reuse the accent (#e23b4a) for destructive states — that role belongs to `#e23b4a`. **Do** hold the type scale tight; **don't** invent intermediate sizes outside the extracted scale.

## 8. Responsive Behavior

Spacing collapses by halving section padding at the medium breakpoint. Type scale clamps display headings to ~75% of desktop size on mobile. Container width consumes the viewport with a 1.5rem inset. Cards stack vertically; horizontal grids fall to single column.

## 9. Accessibility & Interaction

WCAG AA contrast across all text + background pairings. Focus rings use the brand ring slot at 2-3px outline. Tap targets minimum 44x44px. `prefers-reduced-motion` disables non-essential transitions. Keyboard navigation traverses all interactive surfaces in a logical order.

## 10. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: `#191c1f`
- Brand accent: `#e23b4a`
- Surface canvas: `#f4f4f4`
- Foreground / ink: `#191c1f`

### Example Component Prompt

Generate a hero with Revolut's layout. Use `#f4f4f4` as the canvas, Sans for headlines, and a primary CTA with `#191c1f` background and `12px` radius.

### Iteration Guide

1. Start from the extracted tokens — don't invent.
2. Apply component recipes exactly before introducing variants.
3. Match the brand's spacing rhythm; avoid arbitrary stops.
4. Keep type weights tight — display, heading, body only.

## 11. Implementation

Stack: Next.js 16 + Tailwind v4 + shadcn/ui (or equivalent). Tailwind config maps each `colors.*` slot to a CSS variable mounted on `:root`. Components consume `var(--primary)` etc. directly via shadcn naming. Build pipeline: tokens.json → globals.css → component library.

---
<!-- migrated from apps/design/src/data/designs/revolut/DESIGN.md -->