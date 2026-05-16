# Kraken

> Category: Fintech
>
> Own the power of your money with Kraken.

## Palette

- **primary:** `#7132f5`
- **primary-foreground:** `#ffffff`
- **secondary:** `#5741d8`
- **secondary-foreground:** `#101114`
- **tertiary:** `#7132f5`
- **neutral:** `#dedee5`
- **background:** `#ffffff`
- **foreground:** `#101114`
- **surface:** `#ffffff`
- **surface-foreground:** `#101114`
- **card:** `#ffffff`
- **card-foreground:** `#101114`
- **popover:** `#ffffff`
- **popover-foreground:** `#101114`
- **muted-foreground:** `#dedee5`
- **accent:** `#7132f5`
- **accent-foreground:** `#ffffff`
- **destructive:** `#5741d8`

## 1. Visual Theme & Atmosphere

Kraken reads as a **agent-ready** system. Own the power of your money with Kraken. The visual language is anchored by the primary CTA color `#7132f5`. Surfaces sit on `#ffffff` with text in `#101114`. Depth is communicated through a layered shadow ladder rather than aggressive contrast.

## 2. Color Palette & Roles

Primary actions use `#7132f5`. secondary surfaces use `#5741d8`. destructive uses `#5741d8` (never reuse the accent for errors).

## 3. Typography Rules

The primary face (`Inter`) carries UI text, labels, and headings. Mono (`ui-monospace`) marks code and technical labels. Display sits at 48px/1.1, body at 16px/1.5.

## 4. Components

Primary buttons fill solid (`var(--background-color-ds-button-brand-high,#7132f5)`) with `12px` radius. Secondary buttons render transparent on surface with a hairline border. Ghost buttons hold text-only on surface for tertiary actions. Cards are flat surfaces unless elevated for hover; inputs ride on the input slot with a focus ring tied to the primary color.

## 5. Layout Principles

section padding uses the `8px` step. Spacing follows the extracted scale; mobile collapses by halving section padding and stacking grid columns.

## 6. Depth & Elevation

The elevation ladder spans flat, raised, overlay — flat surfaces dominate; raise only for floating UI.

## 7. Do's and Don'ts

**Do** use the primary slot (`#7132f5`) for the dominant CTA on every surface. **Don't** reuse the accent (#7132f5) for destructive states — that role belongs to `#5741d8`. **Do** hold the type scale tight; **don't** invent intermediate sizes outside the extracted scale.

## 8. Responsive Behavior

Spacing collapses by halving section padding at the medium breakpoint. Type scale clamps display headings to ~75% of desktop size on mobile. Container width consumes the viewport with a 1.5rem inset. Cards stack vertically; horizontal grids fall to single column.

## 9. Accessibility & Interaction

WCAG AA contrast across all text + background pairings. Focus rings use the brand ring slot at 2-3px outline. Tap targets minimum 44x44px. `prefers-reduced-motion` disables non-essential transitions. Keyboard navigation traverses all interactive surfaces in a logical order.

## 10. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: `#7132f5`
- Surface canvas: `#ffffff`
- Foreground / ink: `#101114`

### Example Component Prompt

Generate a hero with Kraken's layout. Use `#ffffff` as the canvas, Sans for headlines, and a primary CTA with `#7132f5` background and `12px` radius.

### Iteration Guide

1. Start from the extracted tokens — don't invent.
2. Apply component recipes exactly before introducing variants.
3. Match the brand's spacing rhythm; avoid arbitrary stops.
4. Keep type weights tight — display, heading, body only.

## 11. Implementation

Stack: Next.js 16 + Tailwind v4 + shadcn/ui (or equivalent). Tailwind config maps each `colors.*` slot to a CSS variable mounted on `:root`. Components consume `var(--primary)` etc. directly via shadcn naming. Build pipeline: tokens.json → globals.css → component library.

---
<!-- migrated from apps/design/src/data/designs/kraken/DESIGN.md -->