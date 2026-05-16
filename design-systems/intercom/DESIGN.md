# Intercom

> Category: Design System
>
> The only helpdesk with a natively integrated AI Agent.

## Palette

- **primary:** `#111111`
- **secondary:** `#fe4c02`
- **secondary-foreground:** `#111111`
- **tertiary:** `#ff5600`
- **neutral:** `#dedbd6`
- **background:** `#faf9f6`
- **foreground:** `#111111`
- **surface:** `#faf9f6`
- **surface-foreground:** `#111111`
- **card:** `#faf9f6`
- **card-foreground:** `#111111`
- **popover:** `#faf9f6`
- **popover-foreground:** `#111111`
- **muted-foreground:** `#dedbd6`
- **accent:** `#ff5600`
- **destructive:** `#ff5600`
- **border:** `#dedbd6`
- **input:** `#faf9f6`

## 1. Visual Theme & Atmosphere

Intercom reads as a **agent-ready** system. The only helpdesk with a natively integrated AI Agent. The visual language is anchored by the primary CTA color `#111111` paired with the `#ff5600` accent for editorial moments. Surfaces sit on `#faf9f6` with text in `#111111`. Depth is communicated through alpha-bordered hairlines rather than aggressive contrast.

## 2. Color Palette & Roles

Primary actions use `#111111`. secondary surfaces use `#fe4c02`. brand accent `#ff5600` reserves for editorial highlights, not generic CTAs. destructive uses `#ff5600` (never reuse the accent for errors).

## 3. Typography Rules

The primary face (`Saans`) carries UI text, labels, and headings. Mono (`SaansMono`) marks code and technical labels. Display sits at 48px/1.1, body at 16px/1.5.

## 4. Components

Primary buttons fill solid (`#0000`) with `0` radius. Secondary buttons render transparent on surface with a hairline border.  Cards are flat surfaces unless elevated for hover; inputs ride on the input slot with a focus ring tied to the primary color.

## 5. Layout Principles

section padding uses the `10px` step. Spacing follows the extracted scale; mobile collapses by halving section padding and stacking grid columns.

## 6. Depth & Elevation

# extraction_gap(prose: 6. Depth & Elevation) — Shadow philosophy (shallow/deep). What creates perceived depth (alpha tints vs shadows). Brand-specific shadow names.

## 7. Do's and Don'ts

**Do** use the primary slot (`#111111`) for the dominant CTA on every surface. **Don't** reuse the accent (#ff5600) for destructive states — that role belongs to `#ff5600`. **Do** hold the type scale tight; **don't** invent intermediate sizes outside the extracted scale.

## 8. Responsive Behavior

Spacing collapses by halving section padding at the medium breakpoint. Type scale clamps display headings to ~75% of desktop size on mobile. Container width consumes the viewport with a 1.5rem inset. Cards stack vertically; horizontal grids fall to single column.

## 9. Accessibility & Interaction

WCAG AA contrast across all text + background pairings. Focus rings use the brand ring slot at 2-3px outline. Tap targets minimum 44x44px. `prefers-reduced-motion` disables non-essential transitions. Keyboard navigation traverses all interactive surfaces in a logical order.

## 10. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: `#111111`
- Brand accent: `#ff5600`
- Surface canvas: `#faf9f6`
- Foreground / ink: `#111111`

### Example Component Prompt

Generate a hero with Intercom's layout. Use `#faf9f6` as the canvas, Sans for headlines, and a primary CTA with `#111111` background and `0` radius.

### Iteration Guide

1. Start from the extracted tokens — don't invent.
2. Apply component recipes exactly before introducing variants.
3. Match the brand's spacing rhythm; avoid arbitrary stops.
4. Keep type weights tight — display, heading, body only.

## 11. Implementation

Stack: Next.js 16 + Tailwind v4 + shadcn/ui (or equivalent). Tailwind config maps each `colors.*` slot to a CSS variable mounted on `:root`. Components consume `var(--primary)` etc. directly via shadcn naming. Build pipeline: tokens.json → globals.css → component library.

---
<!-- migrated from apps/design/src/data/designs/intercom/DESIGN.md -->