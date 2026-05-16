# Stripe

> Category: Fintech
>
> Plataforma de pagamentos e infraestrutura financeira para empresas.

## Palette

- **primary:** `#533afd`
- **secondary:** `#061b31`
- **secondary-foreground:** `#061b31`
- **tertiary:** `#ff6118`
- **neutral:** `#64748d`
- **background:** `#ffffff`
- **foreground:** `#061b31`
- **surface:** `#ffffff`
- **surface-foreground:** `#061b31`
- **card:** `#ffffff`
- **card-foreground:** `#061b31`
- **popover:** `#ffffff`
- **popover-foreground:** `#061b31`
- **muted:** `#f8fafd`
- **muted-foreground:** `#64748d`
- **accent:** `#7232f1`
- **destructive:** `#d8351e`
- **border:** `#e5edf5`

## 1. Visual Theme & Atmosphere

Stripe reads as a **marketing-gradient** system. Stripe é uma plataforma de serviços financeiros que ajuda todos os tipos de empresas a aceitar pagamentos, construir modelos flexíveis de faturamento e gerenciar movimentação de dinheiro. The visual language is anchored by the primary CTA color `#533afd`. Surfaces sit on `#ffffff` with text in `the foreground slot`. Depth is communicated through a layered shadow ladder rather than aggressive contrast.

## 2. Color Palette & Roles

Primary actions use `#533afd`. secondary surfaces use `#061b31`. destructive uses `#d8351e` (never reuse the accent for errors).

## 3. Typography Rules

The primary face (`sohne-var`) carries UI text, labels, and headings. Mono (`SourceCodePro`) marks code and technical labels. Display sits at 2.5rem/1.12, body at 1rem/1.4.

## 4. Components

Primary buttons fill solid (`var(--hds-color-button-primary-bg)`) with `var(--hds-space-core-radius-sm)` radius. Secondary buttons use the surface background with a `1px solid var(--hds-color-surface-border-quiet)` border. Ghost buttons hold text-only on surface for tertiary actions. Cards are flat surfaces unless elevated for hover; inputs ride on the input slot with a focus ring tied to the primary color.

## 5. Layout Principles

section padding uses the `8px` step. Spacing follows the extracted scale; mobile collapses by halving section padding and stacking grid columns.

## 6. Depth & Elevation

The elevation ladder spans flat, raised, floating, overlay, modal — flat surfaces dominate; raise only for floating UI. inset shadows (hairline) act as hairline borders rather than depth.

## 7. Do's and Don'ts

**Do** use the primary slot (`#533afd`) for the dominant CTA on every surface. **Don't** reuse the accent (brand swatch) for destructive states — that role belongs to `#d8351e`. **Do** hold the type scale tight; **don't** invent intermediate sizes outside the extracted scale.

## 8. Responsive Behavior

Spacing collapses by halving section padding at the medium breakpoint. Type scale clamps display headings to ~75% of desktop size on mobile. Container width consumes the viewport with a 1.5rem inset. Cards stack vertically; horizontal grids fall to single column.

## 9. Accessibility & Interaction

WCAG AA contrast across all text + background pairings. Focus rings use the brand ring slot at 2-3px outline. Tap targets minimum 44x44px. `prefers-reduced-motion` disables non-essential transitions. Keyboard navigation traverses all interactive surfaces in a logical order.

## 10. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: `#533afd`
- Surface canvas: `#ffffff`

### Example Component Prompt

Generate a hero with Stripe's layout. Use `#ffffff` as the canvas, Sans for headlines, and a primary CTA with `#533afd` background and `var(--hds-space-core-radius-sm)` radius.

### Iteration Guide

1. Start from the extracted tokens — don't invent.
2. Apply component recipes exactly before introducing variants.
3. Match the brand's spacing rhythm; avoid arbitrary stops.
4. Keep type weights tight — display, heading, body only.

## 11. Implementation

Stack: Next.js 16 + Tailwind v4 + shadcn/ui (or equivalent). Tailwind config maps each `colors.*` slot to a CSS variable mounted on `:root`. Components consume `var(--primary)` etc. directly via shadcn naming. Build pipeline: tokens.json → globals.css → component library.

---
<!-- migrated from apps/design/src/data/designs/stripe/DESIGN.md -->