# Stone

> Category: Fintech
>
> Conta PJ com cartão grátis, Maquininha com taxas personalizadas, Seguros e atendimento humano em 5 segundos.

## Palette

- **primary:** `#4c4e54`
- **secondary:** `#20252a`
- **secondary-foreground:** `#20252a`
- **tertiary:** `#0fcc7d`
- **neutral:** `#4c4e54`
- **background:** `#ffffff`
- **foreground:** `#20252a`
- **surface:** `#ffffff`
- **surface-foreground:** `#20252a`
- **card:** `#ffffff`
- **card-foreground:** `#20252a`
- **popover:** `#ffffff`
- **popover-foreground:** `#20252a`
- **muted-foreground:** `#667781`
- **accent:** `#4c4e54`
- **destructive:** `#d96758`
- **border:** `#d5dee8`
- **input:** `#ffffff`

## 1. Visual Theme & Atmosphere

Stone reads as a **marketing-gradient** system. Conta PJ com cartão grátis, Maquininha com taxas personalizadas, Seguros e atendimento humano em 5 segundos. The visual language is anchored by the primary CTA color `#4c4e54`. Surfaces sit on `#ffffff` with text in `#20252a`. Depth is communicated through a layered shadow ladder rather than aggressive contrast.

## 2. Color Palette & Roles

Primary actions use `#4c4e54`. secondary surfaces use `#20252a`. destructive uses `#d96758` (never reuse the accent for errors).

## 3. Typography Rules

The primary face (`Inter`) carries UI text, labels, and headings. Display sits at 2.5rem/3rem, body at 1rem/1.5rem.

## 4. Components

Primary buttons fill solid (`#4c4e54`) with `2px` radius. Secondary buttons render transparent on surface with a hairline border. Ghost buttons hold text-only on surface for tertiary actions. Cards are flat surfaces unless elevated for hover; inputs ride on the input slot with a focus ring tied to the primary color.

## 5. Layout Principles

section padding uses the `15px` step. Spacing follows the extracted scale; mobile collapses by halving section padding and stacking grid columns.

## 6. Depth & Elevation

The elevation ladder spans raised, modal — flat surfaces dominate; raise only for floating UI. inset shadows (hairline) act as hairline borders rather than depth.

## 7. Do's and Don'ts

**Do** use the primary slot (`#4c4e54`) for the dominant CTA on every surface. **Don't** reuse the accent (brand swatch) for destructive states — that role belongs to `#d96758`. **Do** hold the type scale tight; **don't** invent intermediate sizes outside the extracted scale.

## 8. Responsive Behavior

Spacing collapses by halving section padding at the medium breakpoint. Type scale clamps display headings to ~75% of desktop size on mobile. Container width consumes the viewport with a 1.5rem inset. Cards stack vertically; horizontal grids fall to single column.

## 9. Accessibility & Interaction

WCAG AA contrast across all text + background pairings. Focus rings use the brand ring slot at 2-3px outline. Tap targets minimum 44x44px. `prefers-reduced-motion` disables non-essential transitions. Keyboard navigation traverses all interactive surfaces in a logical order.

## 10. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: `#4c4e54`
- Surface canvas: `#ffffff`
- Foreground / ink: `#20252a`

### Example Component Prompt

Generate a hero with Stone's layout. Use `#ffffff` as the canvas, Sans for headlines, and a primary CTA with `#4c4e54` background and `2px` radius.

### Iteration Guide

1. Start from the extracted tokens — don't invent.
2. Apply component recipes exactly before introducing variants.
3. Match the brand's spacing rhythm; avoid arbitrary stops.
4. Keep type weights tight — display, heading, body only.

## 11. Implementation

Stack: Next.js 16 + Tailwind v4 + shadcn/ui (or equivalent). Tailwind config maps each `colors.*` slot to a CSS variable mounted on `:root`. Components consume `var(--primary)` etc. directly via shadcn naming. Build pipeline: tokens.json → globals.css → component library.

---
<!-- migrated from apps/design/src/data/designs/stone/DESIGN.md -->