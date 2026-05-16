# OpenAI

> Category: Design System
>
> We believe our research will eventually lead to artificial general intelligence, a system that can solve human-level problems.

## Palette

- **primary:** `#000000`
- **secondary:** `#ffffff`
- **secondary-foreground:** `#000000`
- **tertiary:** `#f1f1f1`
- **neutral:** `#e5e7eb`
- **background:** `#ffffff`
- **foreground:** `#000000`
- **surface:** `#ffffff`
- **surface-foreground:** `#000000`
- **card:** `#ffffff`
- **card-foreground:** `#000000`
- **popover:** `#ffffff`
- **popover-foreground:** `#000000`
- **muted-foreground:** `#4a5565`
- **accent:** `#000000`
- **destructive:** `#e40014`
- **border:** `#e5e7eb`
- **input:** `#ffffff`

## 1. Visual Theme & Atmosphere

OpenAI reads as a **polaris-friendly** system. We believe our research will eventually lead to artificial general intelligence, a system that can solve human-level problems. The visual language is anchored by the primary CTA color `#000000`. Surfaces sit on `#ffffff` with text in `#000000`. Depth is communicated through a layered shadow ladder rather than aggressive contrast.

## 2. Color Palette & Roles

Primary actions use `#000000`. secondary surfaces use `#ffffff`. destructive uses `#e40014` (never reuse the accent for errors).

## 3. Typography Rules

The primary face (`OpenAI Sans`) carries UI text, labels, and headings. Mono (`SF Mono`) marks code and technical labels. Display sits at 4rem/4rem, body at 1rem/1.5rem.

## 4. Components

Primary buttons fill solid (`var(--tweet-color-blue-primary)`) with `9999px` radius. Secondary buttons render transparent on surface with a hairline border. Ghost buttons hold text-only on surface for tertiary actions. Cards are flat surfaces unless elevated for hover; inputs ride on the input slot with a focus ring tied to the primary color.

## 5. Layout Principles

section padding uses the `1.14286em` step. Spacing follows the extracted scale; mobile collapses by halving section padding and stacking grid columns.

## 6. Depth & Elevation

The elevation ladder spans flat — flat surfaces dominate; raise only for floating UI. inset shadows (hairline, ring, well, etched) act as hairline borders rather than depth.

## 7. Do's and Don'ts

**Do** use the primary slot (`#000000`) for the dominant CTA on every surface. **Don't** reuse the accent (brand swatch) for destructive states — that role belongs to `#e40014`. **Do** hold the type scale tight; **don't** invent intermediate sizes outside the extracted scale.

## 8. Responsive Behavior

Spacing collapses by halving section padding at the medium breakpoint. Type scale clamps display headings to ~75% of desktop size on mobile. Container width consumes the viewport with a 1.5rem inset. Cards stack vertically; horizontal grids fall to single column.

## 9. Accessibility & Interaction

WCAG AA contrast across all text + background pairings. Focus rings use the brand ring slot at 2-3px outline. Tap targets minimum 44x44px. `prefers-reduced-motion` disables non-essential transitions. Keyboard navigation traverses all interactive surfaces in a logical order.

## 10. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: `#000000`
- Surface canvas: `#ffffff`
- Foreground / ink: `#000000`

### Example Component Prompt

Generate a hero with OpenAI's layout. Use `#ffffff` as the canvas, Sans for headlines, and a primary CTA with `#000000` background and `9999px` radius.

### Iteration Guide

1. Start from the extracted tokens — don't invent.
2. Apply component recipes exactly before introducing variants.
3. Match the brand's spacing rhythm; avoid arbitrary stops.
4. Keep type weights tight — display, heading, body only.

## 11. Implementation

Stack: Next.js 16 + Tailwind v4 + shadcn/ui (or equivalent). Tailwind config maps each `colors.*` slot to a CSS variable mounted on `:root`. Components consume `var(--primary)` etc. directly via shadcn naming. Build pipeline: tokens.json → globals.css → component library.

---
<!-- migrated from apps/design/src/data/designs/openai/DESIGN.md -->