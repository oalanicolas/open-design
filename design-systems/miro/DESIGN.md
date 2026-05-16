# Miro

> Category: Design System
>
> Speed up product development from ideation to launch.

## Palette

- **primary:** `#5b76fe`
- **primary-foreground:** `#ffffff`
- **secondary:** `#00b473`
- **secondary-foreground:** `#1c1c1e`
- **tertiary:** `#5b76fe`
- **neutral:** `#c7cad5`
- **background:** `#ffffff`
- **foreground:** `#1c1c1e`
- **surface:** `#ffffff`
- **surface-foreground:** `#1c1c1e`
- **card:** `#ffffff`
- **card-foreground:** `#1c1c1e`
- **popover:** `#ffffff`
- **popover-foreground:** `#1c1c1e`
- **muted-foreground:** `#c7cad5`
- **accent:** `#5b76fe`
- **accent-foreground:** `#ffffff`
- **destructive:** `#ffc6c6`

## 1. Visual Theme & Atmosphere

AI Innovation Workspace reads as a **agent-ready** system. Speed up product development from ideation to launch. The visual language is anchored by the primary CTA color `#5b76fe`. Surfaces sit on `#ffffff` with text in `#1c1c1e`. Depth is communicated through a layered shadow ladder rather than aggressive contrast.

## 2. Color Palette & Roles

Primary actions use `#5b76fe`. secondary surfaces use `#00b473`. destructive uses `#ffc6c6` (never reuse the accent for errors).

## 3. Typography Rules

The primary face (`Inter`) carries UI text, labels, and headings. Mono (`ui-monospace`) marks code and technical labels. Display sits at 48px/1.1, body at 16px/1.5.

## 4. Components

# extraction_gap(prose: 4. Components) — Buttons (primary/secondary/ghost), cards (default/hover), inputs (focus state), nav, badges. Note signature shadows or behavior.

## 5. Layout Principles

section padding uses the `48px` step. Spacing follows the extracted scale; mobile collapses by halving section padding and stacking grid columns.

## 6. Depth & Elevation

The elevation ladder spans flat, raised, floating — flat surfaces dominate; raise only for floating UI. inset shadows (hairline) act as hairline borders rather than depth.

## 7. Do's and Don'ts

**Do** use the primary slot (`#5b76fe`) for the dominant CTA on every surface. **Don't** reuse the accent (#5b76fe) for destructive states — that role belongs to `#ffc6c6`. **Do** hold the type scale tight; **don't** invent intermediate sizes outside the extracted scale.

## 8. Responsive Behavior

Spacing collapses by halving section padding at the medium breakpoint. Type scale clamps display headings to ~75% of desktop size on mobile. Container width consumes the viewport with a 1.5rem inset. Cards stack vertically; horizontal grids fall to single column.

## 9. Accessibility & Interaction

WCAG AA contrast across all text + background pairings. Focus rings use the brand ring slot at 2-3px outline. Tap targets minimum 44x44px. `prefers-reduced-motion` disables non-essential transitions. Keyboard navigation traverses all interactive surfaces in a logical order.

## 10. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: `#5b76fe`
- Surface canvas: `#ffffff`
- Foreground / ink: `#1c1c1e`

### Example Component Prompt

Generate a hero with AI Innovation Workspace's layout. Use `#ffffff` as the canvas, Sans for headlines, and a primary CTA with `#5b76fe` background and `8px` radius.

### Iteration Guide

1. Start from the extracted tokens — don't invent.
2. Apply component recipes exactly before introducing variants.
3. Match the brand's spacing rhythm; avoid arbitrary stops.
4. Keep type weights tight — display, heading, body only.

## 11. Implementation

Stack: Next.js 16 + Tailwind v4 + shadcn/ui (or equivalent). Tailwind config maps each `colors.*` slot to a CSS variable mounted on `:root`. Components consume `var(--primary)` etc. directly via shadcn naming. Build pipeline: tokens.json → globals.css → component library.

---
<!-- migrated from apps/design/src/data/designs/miro/DESIGN.md -->