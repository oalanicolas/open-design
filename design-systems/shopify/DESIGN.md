# Shopify

> Category: E-commerce
>
> Plataforma de comércio para criar, gerenciar e expandir negócios online.

## Palette

- **primary:** `#751be9`
- **secondary:** `#000a1e`
- **tertiary:** `#9a5bfd`
- **neutral:** `#71717a`
- **surface:** `#ffffff`
- **text:** `#18181b`
- **text-muted:** `#71717a`
- **border:** `#e4e4e7`
- **error:** `#ee0004`
- **success:** `#15883b`
- **warning:** `#e89900`
- **black:** `#000000`
- **white:** `#ffffff`
- **shade-10:** `#f4f4f5`
- **shade-20:** `#e4e4e7`
- **shade-30:** `#d4d4d8`
- **shade-40:** `#a1a1aa`
- **shade-50:** `#71717a`

## Overview

Shopify's marketing surface is a Polaris-friendly system reskinned for Tailwind CSS v4: a deep zinc neutral scale, a violet `#751be9` brand accent, and a roomy spacing scale that breathes around editorial typography. The voice is optimistic commerce — confident, plain-spoken, and accessible — wrapped around a system that pairs warm dark hero sections with crisp white content surfaces. Headings lean on `NeueHaasGrotesk` at modest weights (400) for European editorial feel, while body copy sits at weight 500 to hold up against varied photography and gradient backdrops.

## Colors

The palette is intentionally restrained. The `shade-*` ramp is a Tailwind zinc scale used for every neutral decision — text, borders, dividers, and surface tints — keeping the brand free to inflect with photography, gradients, and the rare violet accent. `primary` (`#751be9`) is reserved for focus rings, link emphasis, and the occasional CTA underline; the secondary `deep-navy` (`#000a1e`) anchors hero sections that gradient-blend toward `deep-teal` (`#113439`) on the brochure surfaces. The `pistachio-10` and `aloe-10` greens are Polaris-derived soft tints used for highlight chips and merchant-related callouts — they appear in copy fragments rather than primary chrome. State colors split into a "dark surface" pair (`error #ee0004`, `success #15883b`, `warning #e89900`) and a softer "light surface" pair (`error-light #ff6669`, `success-light #7aeb9f`, `warning-light #f1be09`) so the same status semantics work over both navy hero panels and white content panels. Note: several CSS variables in the source (e.g., `#ffffff1a` for disabled input rings on dark surfaces) carry alpha; those values are documented in prose here because the DESIGN.md spec only accepts 6-digit hex in YAML.

## Typography

Hierarchy follows a numbered `t1`–`t8` scale (titles) plus `b1`–`b6` (body) and a top-level `dsp` (display) — both mobile and desktop variants are declared, with desktop being meaningfully larger (`t1` shifts from 2.75rem to 3.75rem, `dsp` aliases to `t1` on desktop). Headings use `--heading-weight: 400` to keep editorial pages calm; body copy uses `--body-weight: 500` for legibility against gradients and photography. The brand pairs two self-hosted families: `NeueHaasGrotesk` (the canonical UI sans, declared in `--font-neuehaas`) and `ShopifySans` (a custom marketing display family in weights 300–900, kept available for legacy hero sections). Specialty display faces — `DrukCondSuper`, `FT88`, `Roslindale`, `GTSuperDisplay`, `Trap`, `FeatureDisplay` — exist in the font registry as campaign-only typefaces and should be used sparingly. Use the `t1`/`dsp` scale for hero, `t2`–`t3` for section titles, `t4`–`t6` for sub-section emphasis, `body-lg` for marketing lede, `body-md` for prose, and `body-sm` for legal/footnote text. The mono stack (`--font-mono`) is the system fallback chain — there's no self-hosted mono in the surface CSS.

## Layout

Spacing follows a base `--spacing: 0.25rem` (4px) unit with named multiples — `xs` 4px, `sm` 8px, `md` 16px, `lg` 24px, `xl` 32px, `2xl` 40px, `3xl` 64px, `4xl` 80px, `5xl` (declared but seldom referenced). The high-density end of the scale collapses around 4–16px for tight UI clusters; the marketing surface uses `3xl`/`4xl` for the generous between-section gutters that give the homepage its calm rhythm. The radius scale is moderate: `md` 6px and `lg` 8px for inputs and small chips, `xl` 12px for buttons and pills (when not pill-shaped), `2xl` 16px for cards. The grid relies on a `--gutter` variable plus a developer-mode debug overlay (`--grid__devMode-4`/`-8`/`-12-md`/`-12-lg`) — production layouts route through Tailwind container queries rather than a fixed grid. Headers reserve `--header-height` so sticky/full-bleed sections can offset cleanly.

## Components

**Buttons.** The component-properties scan returned a sparse signal — only the global `button { border-radius: 0; background-color: #0000; color: inherit; cursor: pointer }` reset selector was captured. Real CTAs on Shopify pages are rounded pills or rectangles drawn through utility classes (`.rounded-2xl`, `.rounded-xl`); treat the `0px` `button_radius` in the preview tokens as a CSS-reset artifact, not a brand decision. Two button surface modes are inferable from the ring-color tokens: a "light secondary" variant (border `#3f3f46`, hover `#71717a`, focus `#000`, active `#71717a`, disabled `#d4d4d8`) and a "dark secondary" variant (border `#fff`, hover `#d4d4d8`, focus `#fff`, active `#a1a1aa`, disabled `#71717a`) — these mirror each other so the same secondary button can sit on either surface. Primary CTAs trend solid black on white in the live UI; `preview_tokens.button_primary_bg` reflects that inferred decision.

**Cards.** The component scan captured transform / transition declarations (`perspective(50px) translateZ(-20px)`, `opacity .7s`) but no border-radius — Shopify's marketing cards rely on Tailwind utility classes (most often `.rounded-2xl` = 16px) and a hero/left/right/overlay variant family (`card--hero`, `card--left`, `card--right`, `card--overlay`) with subtle 3D parallax transforms. Use the `--radius-2xl` (16px) value for production cards. Cards use `card_bg #f4f4f5` (shade-10) on light surfaces and inherit transparent backgrounds on hero panels.

**Inputs.** Same caveat as buttons — the captured input data shows the global reset (`border-radius: 0`, `background-color: transparent`, `color: inherit`). Focus state surfaces a `#ffffffb3` text color (white at 70% alpha) on dark surfaces. Real inputs in the marketing surface use `--radius-md` 6px to `--radius-lg` 8px depending on context, with a `1px` ring outline driven by the `.ring-input-*-border` token family (light: `#d4d4d8` default, `#71717a` hover, `#751be9` focus; dark: `#ffffff1a` borders that cannot be expressed in 6-digit hex). The autofill transition trick (`transition: background-color 9999s ease-in-out`) is used to suppress browser yellow autofill colors.

**Links.** Links are the most clearly tokenized component — five states (`default`, `hover`, `active`, `focus`, `disabled`) and two surface modes (`-dark` for use on dark backgrounds, `-light` for use on light backgrounds). On dark surfaces: default `#9797a2`, hover `#d4d4d8`, active `#a1a1aa`, focus `#ffffff`, disabled `#71717a`. The default font weight is 550 (a custom intermediate between semibold 600 and bold 550-aliased). Focus outline is the brand violet `#751be9` — the single strongest brand chrome decision in the system.

**Navigation.** The page markdown shows a multi-tier mega-nav with picture cards, sub-section links grouped by audience ("Crie o seu próprio site", "Venda em qualquer lugar", "Marketing e análises", "Administre seus negócios"), and a "Voltar" back-affordance for nested mobile drawers. Sticky header height is reserved via `--header-height`. Nav links inherit the link-state token family above.

## Implementation

- **Stack:** Tailwind CSS v4.1 with a Polaris-derived custom token layer; Cloudflare CDN; Google Analytics / GTM. No detected component library — utility-first with a `brochure2` asset bundle.
- **Tailwind config path:** Inline `@layer theme` with `--color-*`, `--space-*`, `--radius-*`, and `--font-size-*` declarations (Tailwind v4 token style).
- **Token surface:** All design tokens are CSS custom properties under `@layer theme`. Mobile/desktop variants of the typography scale share names but live in different media-scoped declarations.
- **Self-hosted fonts:** `NeueHaasGrotesk` (400/500/600), `ShopifySans` (300/400/500/700/800/900), `IBMPlexMono` (300/400/500/600), and a long campaign-font tail (`DrukCondSuper`, `DrukTextHeavy`, `FT88`, `Roslindale`, `Trap`, `FeatureDisplay`, `GoodSans`, `PathwayGothicOne`, `GraphikCondensed`, `GTSuperDisplay`, `GTSuperTextBook`, `GTSuperText`, `NaturalMarker`, `NaturalMarkerItalic`, `GaramondNovaProCondensedLight`, `GaramondNovaProCondensedLightItalic`, `GTAmericaMono`, `Inter-Variable`, `PolySans`, `Noto Sans JP`) all served from `cdn.shopify.com/static/fonts/` and `cdn.shopify.com/shopifycloud/brochure2/production/fonts/`.
- **Token → utility mapping:** `--color-shade-*` → `bg-shade-*` / `text-shade-*` / `ring-shade-*`; `--space-*` → `p-*`/`m-*`/`gap-*`; `--radius-*` → `rounded-*`; `--font-size-t*`/`--font-size-b*` → typography utility classes (`text-t1`, `text-b3`, etc.).
- **Component source root:** Tailwind utility classes inline; no detected JSX/TSX or component framework references in the surface CSS.
- **Regenerate command:** Not applicable — tokens are authored directly in CSS.

## Do's and Don'ts

- **Do** keep the brand violet `#751be9` reserved for focus rings, link emphasis, and rare CTA accents. Overuse dilutes its function as a wayfinding cue.
- **Do** use the `shade-*` zinc ramp for every neutral surface, divider, and text color — the system is intentionally chromatically flat outside the violet accent and state colors.
- **Do** pair `NeueHaasGrotesk` headings at weight 400 with body at weight 500. Heavier heading weights look off-brand against the editorial spacing scale.
- **Do** use `pistachio-10` and `aloe-10` for "merchant success" highlights and chips, not for primary chrome.
- **Don't** invent additional radius values — stick to `md`/`lg`/`xl`/`2xl`. The system has only four declared radii for a reason.
- **Don't** use the campaign display fonts (`DrukCondSuper`, `Trap`, `FeatureDisplay`, `Roslindale`, etc.) for routine UI. They're seasonal/editorial only.
- **Don't** assume button radius is `0` based on the component-properties capture — that's a CSS reset artifact. Real CTAs use `rounded-xl` (12px) or `rounded-2xl` (16px) classes.
- **Don't** introduce new state colors. Map every error/success/warning into the existing `dark`/`light` pair so the same component can render correctly on both navy and white surfaces.

## Agent Implementation Contract

**Primary goal.** Recreate Shopify marketing as commerce editorial: neutral zinc foundation, deep navy hero moments, restrained violet accent, NeueHaas/Faktum-like typography, rounded-xl CTAs, and merchant-success warmth. Do not reduce it to generic purple SaaS.

**Tailwind/shadcn conversion.** Map `--background` to `#ffffff`, `--foreground` to `#18181b`, `--primary` to `#751be9`, `--primary-foreground` to `#ffffff`, `--secondary` to `#000a1e`, `--accent` to `#9a5bfd`, `--muted` to `#f4f4f5`, `--muted-foreground` to `#71717a`, `--border` to `#e4e4e7`, `--ring` to `#751be9`, and `--radius` to `0.75rem`. For shadcn, override buttons to 12px/16px radius and reserve violet for focus/link emphasis unless the section explicitly uses it as CTA.

**Responsive behavior.** Mobile should keep generous section gutters, large editorial headings, and clear commerce CTAs. Hero gradients can collapse, but the navy/violet relationship must remain.

**Use.** Zinc neutral scale, deep navy commerce hero, restrained violet, merchant-success greens, and editorial spacing.

**Avoid.** Treating violet as decoration everywhere, square CTAs from CSS reset artifacts, campaign fonts in routine UI, heavy shadows, and invented radius values.

**Known gaps for agents.** Shopify relies heavily on art direction, merchant imagery, and seasonal campaign type. If those assets are absent, prefer a clean commerce layout over invented visuals.

---
<!-- migrated from apps/design/src/data/designs/shopify/DESIGN.md -->