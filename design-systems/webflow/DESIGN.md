# Webflow

> Category: Design System
>
> Create custom, responsive websites with the power of code — visually.

## Palette

- **primary:** `#146ef51a`
- **secondary:** `#7a3dff`
- **secondary-foreground:** `#080808`
- **tertiary:** `#146ef5`
- **neutral:** `#d8d8d8`
- **background:** `#ffffff`
- **foreground:** `#080808`
- **surface:** `#ffffff`
- **surface-foreground:** `#080808`
- **card:** `#ffffff`
- **card-foreground:** `#080808`
- **popover:** `#ffffff`
- **popover-foreground:** `#080808`
- **muted-foreground:** `#d8d8d8`
- **accent:** `#146ef5`
- **destructive:** `#ed52cb`
- **border:** `#d8d8d8`
- **input:** `#ffffff`

## 1. Visual Theme & Atmosphere

Webflow reads as a **agent-ready** system. Create custom, responsive websites with the power of code — visually. The visual language is anchored by the primary CTA color `#146ef51a` paired with the `#146ef5` accent for editorial moments. Surfaces sit on `#ffffff` with text in `#080808`. Depth is communicated through a layered shadow ladder rather than aggressive contrast.

## 2. Color Palette & Roles

Primary actions use `#146ef51a`. secondary surfaces use `#7a3dff`. brand accent `#146ef5` reserves for editorial highlights, not generic CTAs. destructive uses `#ed52cb` (never reuse the accent for errors).

## 3. Typography Rules

The primary face (`WF Visual Sans Variable`) carries UI text, labels, and headings. Mono (`ui-monospace`) marks code and technical labels. Display sits at 48px/1.1, body at 16px/1.5.

## 4. Components

Primary buttons fill solid (`#146ef51a`) with `.5rem` radius. Secondary buttons render transparent on surface with a hairline border. Ghost buttons hold text-only on surface for tertiary actions. Cards are flat surfaces unless elevated for hover; inputs ride on the input slot with a focus ring tied to the primary color.

## 5. Layout Principles

section padding uses the `10px` step. Spacing follows the extracted scale; mobile collapses by halving section padding and stacking grid columns.

## 6. Depth & Elevation

The elevation ladder spans raised, floating, modal — flat surfaces dominate; raise only for floating UI. inset shadows (hairline, ring) act as hairline borders rather than depth.

## 7. Do's and Don'ts

**Do** use the primary slot (`#146ef51a`) for the dominant CTA on every surface. **Don't** reuse the accent (#146ef5) for destructive states — that role belongs to `#ed52cb`. **Do** hold the type scale tight; **don't** invent intermediate sizes outside the extracted scale.

## 8. Responsive Behavior

Spacing collapses by halving section padding at the medium breakpoint. Type scale clamps display headings to ~75% of desktop size on mobile. Container width consumes the viewport with a 1.5rem inset. Cards stack vertically; horizontal grids fall to single column.

## 9. Accessibility & Interaction

WCAG AA contrast across all text + background pairings. Focus rings use the brand ring slot at 2-3px outline. Tap targets minimum 44x44px. `prefers-reduced-motion` disables non-essential transitions. Keyboard navigation traverses all interactive surfaces in a logical order.

## 10. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: `#146ef51a`
- Brand accent: `#146ef5`
- Surface canvas: `#ffffff`
- Foreground / ink: `#080808`

### Example Component Prompt

Generate a hero with Webflow's layout. Use `#ffffff` as the canvas, Sans for headlines, and a primary CTA with `#146ef51a` background and `.5rem` radius.

### Iteration Guide

1. Start from the extracted tokens — don't invent.
2. Apply component recipes exactly before introducing variants.
3. Match the brand's spacing rhythm; avoid arbitrary stops.
4. Keep type weights tight — display, heading, body only.

## 11. Implementation

Stack: Next.js 16 + Tailwind v4 + shadcn/ui (or equivalent). Tailwind config maps each `colors.*` slot to a CSS variable mounted on `:root`. Components consume `var(--primary)` etc. directly via shadcn naming. Build pipeline: tokens.json → globals.css → component library.

---
<!-- migrated from apps/design/src/data/designs/webflow/DESIGN.md -->