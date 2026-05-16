# Wise

> Category: Fintech
>
> 160+ countries, 40 currencies, one account.

## Palette

- **primary:** `#9fe870`
- **secondary:** `#163300`
- **secondary-foreground:** `#0e0f0c`
- **tertiary:** `#9fe870`
- **neutral:** `#868685`
- **background:** `#ffffff`
- **foreground:** `#0e0f0c`
- **surface:** `#ffffff`
- **surface-foreground:** `#0e0f0c`
- **card:** `#ffffff`
- **card-foreground:** `#0e0f0c`
- **popover:** `#ffffff`
- **popover-foreground:** `#0e0f0c`
- **muted-foreground:** `#868685`
- **accent:** `#9fe870`
- **destructive:** `#d03238`
- **border:** `#e8ebe6`
- **input:** `#ffffff`

## 1. Visual Theme & Atmosphere

Wise reads as a **agent-ready** system. 160+ countries, 40 currencies, one account. The visual language is anchored by the primary CTA color `#9fe870`. Surfaces sit on `#ffffff` with text in `#0e0f0c`. Depth is communicated through a layered shadow ladder rather than aggressive contrast.

## 2. Color Palette & Roles

Primary actions use `#9fe870`. secondary surfaces use `#163300`. destructive uses `#d03238` (never reuse the accent for errors).

## 3. Typography Rules

The primary face (`Inter`) carries UI text, labels, and headings. Mono (`ui-monospace`) marks code and technical labels. Display sits at 48px/1.1, body at 16px/1.5.

## 4. Components

Primary buttons fill solid (`var(--Button-background)`) with `var(--Button-border-radius)` radius. Secondary buttons render transparent on surface with a hairline border. Ghost buttons hold text-only on surface for tertiary actions. Cards are flat surfaces unless elevated for hover; inputs ride on the input slot with a focus ring tied to the primary color.

## 5. Layout Principles

section padding uses the `48px` step. Spacing follows the extracted scale; mobile collapses by halving section padding and stacking grid columns.

## 6. Depth & Elevation

The elevation ladder spans flat, raised, overlay — flat surfaces dominate; raise only for floating UI. inset shadows (hairline, ring, well, etched) act as hairline borders rather than depth.

## 7. Do's and Don'ts

**Do** use the primary slot (`#9fe870`) for the dominant CTA on every surface. **Don't** reuse the accent (#9fe870) for destructive states — that role belongs to `#d03238`. **Do** hold the type scale tight; **don't** invent intermediate sizes outside the extracted scale.

## 8. Responsive Behavior

Spacing collapses by halving section padding at the medium breakpoint. Type scale clamps display headings to ~75% of desktop size on mobile. Container width consumes the viewport with a 1.5rem inset. Cards stack vertically; horizontal grids fall to single column.

## 9. Accessibility & Interaction

WCAG AA contrast across all text + background pairings. Focus rings use the brand ring slot at 2-3px outline. Tap targets minimum 44x44px. `prefers-reduced-motion` disables non-essential transitions. Keyboard navigation traverses all interactive surfaces in a logical order.

## 10. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: `#9fe870`
- Surface canvas: `#ffffff`
- Foreground / ink: `#0e0f0c`

### Example Component Prompt

Generate a hero with Wise's layout. Use `#ffffff` as the canvas, Sans for headlines, and a primary CTA with `#9fe870` background and `var(--Button-border-radius)` radius.

### Iteration Guide

1. Start from the extracted tokens — don't invent.
2. Apply component recipes exactly before introducing variants.
3. Match the brand's spacing rhythm; avoid arbitrary stops.
4. Keep type weights tight — display, heading, body only.

## 11. Implementation

Stack: Next.js 16 + Tailwind v4 + shadcn/ui (or equivalent). Tailwind config maps each `colors.*` slot to a CSS variable mounted on `:root`. Components consume `var(--primary)` etc. directly via shadcn naming. Build pipeline: tokens.json → globals.css → component library.

---
<!-- migrated from apps/design/src/data/designs/wise/DESIGN.md -->