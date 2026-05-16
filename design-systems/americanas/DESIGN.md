# Americanas

> Category: E-commerce
>
> Ecommerce Marketplace · Source Homepage. Precisando de iPhone, creatina ou daquela barra de chocolate no meio da tarde? Passou na Americanas, colocou na cestinha, aproveitou as ofertas, comprou!

## Palette

- **primary:** `#ed0030`
- **secondary:** `#00419e`
- **tertiary:** `#141c58`
- **neutral:** `#171a1c`
- **surface:** `#ffffff`
- **text:** `#171a1c`
- **text-muted:** `#5d666f`
- **border:** `#e3e6e8`
- **error:** `#b20024`
- **success:** `#016810`
- **brand-blue:** `#00419e`
- **brand-blue-dark:** `#002c71`
- **brand-blue-deep:** `#002155`
- **brand-red-dark:** `#d1002a`
- **brand-red-deep:** `#760018`
- **accent-orange:** `#f75b2b`
- **accent-sky:** `#8db6fa`

## 1. Visual Theme & Atmosphere
Americanas reads as a high-contrast retail surface with a strong red identity and a pragmatic blue utility layer. The red is not decorative noise; it is the brand anchor. Blue appears as the action system and as a deeper support tone for structure, focus, and secondary semantics.

Typography is compact, neutral, and commerce-first. Roboto Flex carries the interface with tight spacing, strong weights for actions, and restrained letter-spacing so prices, labels, and navigation stay legible in dense merchandising layouts. The overall voice is functional rather than editorial.

Surfaces stay mostly flat and white, with light gray borders and small-radius cards. Depth is minimal and practical. The most distinctive choice is the combination of a vivid red CTA language with otherwise conservative neutral surfaces, which keeps the page energetic without making the layout feel ornamental.

**Key Characteristics:**
- Red is the brand anchor, not an accent afterthought.
- Blue handles utility, hierarchy, and supporting actions.
- Roboto Flex is the primary voice across headings and UI.
- Headings stay compact and neutral, not dramatic.
- Surfaces are flat white with light gray separation.
- Cards use small radii and subtle shadowing.
- Buttons are bold and retail-oriented, not pill-shaped.
- Focus states rely on pale blue rather than heavy outlines.
- The page feels transactional, fast, and commerce-native.

## 2. Color Palette & Roles
### Primary
- **Americanas Red** (`#ed0030`): `--fs-color-main-?`. Brand identity, header emphasis, primary CTA, and key link hover.
- **Americanas Red Dark** (`#d1002a`): hover and active state for primary red actions.
- **Americanas Deep Red** (`#760018`): deep tonal support for alerting and emphasis.

### Brand & Dark
- **Americanas Blue** (`#00419e`): `--fs-color-main-2`. Secondary brand tone, utility action color, and structural contrast.
- **Americanas Blue Dark** (`#002c71`): `--fs-color-main-3`. Deep panel and hierarchy tone.
- **Americanas Blue Deep** (`#002155`): `--fs-color-main-4`. Darkest brand layer for immersive contrast.
- **Cookie Banner Navy** (`#141c58`): `--cta-variants.primary.bg`. Deep special-case action color.

### Accent Colors
- **Retail Orange** (`#f75b2b`): `--tokens-detected colors.hex`. Warm merchandising accent.
- **Focus Sky** (`#8db6fa`): `--fs-color-focus-ring`. Interactive halo and accessibility cue.

### Interactive
- **Hover Red** (`#d1002a`): `--fs-color-primary-bkg-hover`. Primary action hover.
- **Active Red** (`#002155`): `--fs-color-primary-bkg-active` is not present as hex directly in the output, but the blue-deep family is used for stronger action depth.
- **Focus Ring Blue** (`#8db6fa`): focus highlight for links, buttons, and inputs.

### Neutral Scale
- **Pure White** (`#ffffff`): `--fs-color-neutral-0`. Page background and card fill.
- **Snow** (`#f1f2f3`): `--fs-color-main-0`. Soft panel background and light section fill.
- **Line Gray** (`#e3e6e8`): `--fs-color-neutral-2`. Default border and divider tone.
- **Cool Gray** (`#c7ccd1`): `--fs-color-neutral-3`. Input and UI demarcation.
- **Slate Gray** (`#5d666f`): `--fs-color-neutral-6`. Secondary text.
- **Deep Ink** (`#171a1c`): `--fs-color-neutral-7`. Body text and high-contrast copy.

### Surface & Borders
- **Surface White** (`#ffffff`): `--fs-color-body-bkg`. Core canvas color.
- **Card Snow** (`#f1f2f3`): `--fs-color-main-0`. Soft card / subpanel background.
- **Hairline Gray** (`#e3e6e8`): `--fs-color-neutral-2`. Borders and separators.
- **Soft Divider** (`#dbdbdb`): `--fs-color-main-1`. Secondary divider tone.

### Shadow Colors
- **Black Shadow** (`rgba(0,0,0,.078)`): card elevation shadow.
- **Black Shadow Deep** (`rgba(0,0,0,.16)`): input and elevated surface shadow.

### Color Philosophy
The palette is shaped like a retail system that wants immediate recognition but low visual friction. Red carries the brand identity, blue carries trustworthy action states, and the neutrals keep the commerce grid readable at speed. The result is deliberately pragmatic: a branded storefront, not a glossy campaign page.

## 3. Typography Rules
### Font Family
Primary family: `Roboto Flex`. Use it for display, body, buttons, links, labels, and navigation. The source also exposes `Roboto` and `Bungee Spice`, but the system voice is clearly carried by Roboto Flex; `Bungee Spice` is decorative and not the base text family.

Monospace fallback: `Consolas, Menlo, Monaco, ui-monospace, monospace`. Use this only for code or technical labels. OpenType emphasis is restrained: use `ss01` for the UI voice and `tnum` for prices, counters, and tabular data.

### Hierarchy
| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|---|---|---:|---:|---:|---:|---|---|
| display-hero | Roboto Flex | 56px | 300 | 1.12 | -0.02em | ss01 | Major hero headline |
| display-large | Roboto Flex | 48px | 400 | 1.15 | -0.02em | ss01 | Landing section lead |
| section-heading | Roboto Flex | 36px | 400 | 1.16 | -0.01em | ss01 | Page section headers |
| subheading-large | Roboto Flex | 28px | 400 | 1.2 | -0.01em | ss01 | Feature or promo titles |
| subheading | Roboto Flex | 20px | 400 | 1.25 | 0em | ss01 | Card and module titles |
| body-large | Roboto Flex | 19px | 400 | 1.5 | 0em | ss01 | Rich editorial body |
| body | Roboto Flex | 16px | 400 | 1.5 | 0em | ss01 | Default paragraph text |
| body-small | Roboto Flex | 14px | 400 | 1.42 | 0em | ss01 | Helper text and dense copy |
| button | Roboto Flex | 14px | 700 | 1.16 | 0em | ss01 | Primary actions and CTAs |
| button-small | Roboto Flex | 12px | 700 | 1.2 | 0em | ss01 | Compact actions |
| link | Roboto Flex | 14px | 700 | 1.2 | 0em | ss01 | Navigation and inline links |
| caption | Roboto Flex | 13px | 400 | 1.35 | 0em | ss01 | Secondary metadata |
| caption-small | Roboto Flex | 12px | 400 | 1.25 | 0em | ss01 | Micro helper text |
| caption-tabular | Roboto Flex | 12px | 700 | 1.25 | 0em | tnum | Prices, counts, totals |
| micro | Roboto Flex | 11px | 400 | 1.2 | 0em | ss01 | Tiny labels |
| nano | Roboto Flex | 9px | 400 | 1.1 | 0em | ss01 | Edge-case fine print |
| code-body | Consolas, Menlo, Monaco, ui-monospace, monospace | 13px | 400 | 1.4 | 0em | tnum | Technical or developer text |

### Principles
- Headlines stay lighter than the buttons; weight 300 to 400 keeps the interface from feeling aggressive.
- Roboto Flex should stay compact and numerically precise, especially in price and promo contexts.
- Use tabular figures for prices and totals so merchandising columns do not jitter.
- Keep letter-spacing near zero; Americanas is dense and retail-driven, not airy or editorial.
- Reserve heavier weights for buttons, links, and tab labels where action needs to pop.
- Avoid decorative display fonts in body copy; `Bungee Spice` is not the system voice.

## 4. Components
### Buttons

**Primary Action** (`button-primary`)
- Background: `#ed0030`
- Text: `#ffffff`
- Border: `#ed0030`
- Padding: `0px`
- Radius: `8px`
- Font: `14px Roboto Flex weight 700`
- Hover: `#d1002a` background
- Use: Primary retail CTA and destructive emphasis

**Primary Hover** (`button-primary-hover`)
- Background: `#d1002a`
- Text: `#ffffff`
- Border: `#d1002a`
- Padding: `0px`
- Radius: `8px`
- Font: `14px Roboto Flex weight 700`
- Use: Explicit hover state for red CTAs

**Secondary Action** (`button-secondary`)
- Background: `transparent`
- Text: `#ed0030`
- Border: `#ed0030`
- Padding: `12px 8px`
- Radius: `8px`
- Font: `14px Roboto Flex weight 700`
- Hover: `#ed0030` background
- Use: Secondary CTA and outlined action

**Ghost Action** (`button-ghost`)
- Background: `transparent`
- Text: `#333333`
- Border: `transparent`
- Padding: `0px`
- Radius: `10px`
- Font: `14px Roboto Flex weight 400`
- Use: Inline utility action or low-emphasis control

### Cards & Containers

**Card** (`card`)
- Background: `#ffffff`
- Border: `#e3e6e8`
- Radius: `4px`
- Shadow: `0 4px 4px 0 rgba(0,0,0,.078)`
- Padding: `0px`
- Use: Product tiles, content modules, and dense containers

### Inputs & Forms

**Text Input** (`input-text`)
- Background: `#ffffff`
- Text: `#666666`
- Border: `#c7ccd1`
- Radius: `8px`
- Padding: `12px 8px`
- Focus Border: `#8db6fa`
- Use: Search, CEP entry, and form fields

### Badges / Tags / Pills

**Default Badge** (`badge-default`)
- Background: `#e0f0e0`
- Text: `#016810`
- Border: `transparent`
- Radius: `16px`
- Padding: `0px 8px`
- Font: `14px Roboto Flex weight 700`
- Use: Status chip, promo marker, or availability note

### Navigation

**Header Bar** (`nav-header`)
- Background: `#ed0030`
- Text: `#ffffff`
- Border Bottom: `#d1002a`
- Backdrop: none
- Height: `56px`
- Use: Top-level brand bar and primary site navigation

### Decorative Elements
The system uses light borders, small shadows, and strong color blocks rather than ornamental flourishes. There is no glass treatment, no visible blur layer, and no large-radius candy shape language. Decorative emphasis comes from red fills, blue focus rings, and compact spacing around dense retail content.

## 5. Layout Principles
### Spacing System
Base unit is 4px. The extracted scale resolves to `4, 8, 12, 16, 24, 32, 40, 48, 56, 64, 72, 80, 88, 96px` via the source spacing steps. Use small increments around controls and slightly larger jumps between content blocks.

### Grid & Container
The page favors a full-width retail header, followed by centered content bands and dense product grids. Containers should keep content tight and scan-friendly; large editorial gutters would feel out of character.

### Whitespace Philosophy
Whitespace is functional rather than luxurious. It exists to keep prices, offers, and navigation readable, not to create a premium gallery effect. The page is optimized for rapid decision-making, so vertical spacing should separate meaning, not dramatize it.

### Border Radius Scale
- `0px`: hard resets and structural utilities
- `1px`: hairline separation
- `2px`: minimal softening
- `4px`: cards and compact containers
- `8px`: inputs and primary retail controls
- `10px`: ghost / utility controls
- `16px`: badges and pills
- `9999px`: only when full-round is functionally required

## 6. Depth & Elevation
| Level | Treatment | Use |
|---|---|---|
| Flat | White surface, no shadow | Base page and sections |
| Ambient | Very light gray border | Panels and low-emphasis groupings |
| Standard | `0 4px 4px 0 rgba(0,0,0,.078)` | Cards and product modules |
| Elevated | `0 4px 8px -2px rgba(0,0,0,.16)` | Inputs, popovers, and transient UI |
| Deep | Blue or red fill with no shadow | Header bands and strong action blocks |
| Ring | `#8db6fa` focus halo | Keyboard focus and accessibility state |

### Shadow Philosophy
Depth is intentionally modest. Americanas relies on border contrast, saturated action colors, and compact card lifts instead of dramatic elevation. Shadows stay soft and retail-practical so the product grid remains the focus.

## 7. Do's and Don'ts
### Do's
- Do use `#ed0030` for the brand anchor in CTAs, header bands, and priority links.
- Do keep buttons at `14px` and `700` weight so actions read instantly in a dense catalog.
- Do use `Roboto Flex` across the interface; it matches the neutral, utility-driven retail tone.
- Do keep card corners at `4px` and input corners at `8px` for the system’s mixed softness.
- Do use `#8db6fa` for focus states instead of loud black outlines.
- Do use `#00419e` when a secondary action needs distance from the red brand call.

### Don'ts
- Don't make primary buttons navy just because the page uses blue elsewhere; `#ed0030` is the brand identity.
- Don't use heavy 600/900 headlines across the page; the system depends on restrained weight, not poster typography.
- Don't introduce pill buttons as the default shape; the observed system is squared and compact.
- Don't add glass blur or translucent frosted panels; the design language is solid-surface retail.
- Don't turn body copy pure black `#000000`; the system uses deep ink and slate, not absolute black.
- Don't use decorative display faces in merchant copy; `Bungee Spice` is not the interface voice.

## 8. Responsive Behavior
### Breakpoints
| Name | Width | Key Changes |
|---|---:|---|
| Mobile | 0-767px | Stacked regions, smaller gutters, condensed nav |
| Tablet | 768-1023px | Two-column groups, slightly larger touch areas |
| Desktop | 1024px+ | Full retail grid, persistent header, wider merchandising rows |

### Touch Targets
Keep actionable controls at least 44px tall on touch devices. The source buttons are visually compact, so vertical padding should be expanded on mobile while preserving the same visual hierarchy.

### Collapsing Strategy
The layout should collapse by reducing column count first, then tightening spacing, then simplifying navigation affordances. Headlines can step down one role, but the red CTA treatment and the compact retail rhythm should remain intact.

### Image Behavior
Product and promo imagery should stay image-first and crop-safe. Tiles should preserve central subject matter, and banner art should scale without introducing empty framing or soft focus effects.

## 9. Agent Prompt Guide
### Quick Color Reference
- Primary CTA: Americanas Red (`#ed0030`)
- CTA Hover: Red Dark (`#d1002a`)
- Secondary Brand: Blue (`#00419e`)
- Deep Brand: Blue Dark (`#002c71`)
- Background: Pure White (`#ffffff`)
- Heading text: Deep Ink (`#171a1c`)
- Body text: Slate Gray (`#5d666f`)
- Border: Hairline Gray (`#e3e6e8`)
- Focus Ring: Sky Blue (`#8db6fa`)

### Example Component Prompts
- Create a hero banner on a white background with a 56px Roboto Flex headline at weight 300, line-height 1.12, letter-spacing -0.02em, color `#171a1c`, and a primary CTA button in `#ed0030` with white text, 8px radius, and 14px bold Roboto Flex.
- Build a product card with white background, `#e3e6e8` border, 4px radius, and `0 4px 4px 0 rgba(0,0,0,.078)` shadow; keep the title at 20px Roboto Flex weight 400 and the price in tabular 12px bold text.
- Design a badge chip with `#e0f0e0` background, `#016810` text, 16px radius, 0 8px padding, and bold 14px Roboto Flex so it reads as a calm status marker.
- Create a navigation header in `#ed0030` with white text, a 56px bar height, and a darker red bottom border `#d1002a`; keep nav labels at 14px bold Roboto Flex.
- Produce a search input with white background, `#c7ccd1` border, 8px radius, 12px 8px padding, 16px Roboto Flex text, and a `#8db6fa` focus border.
- Render a secondary promotional section using `#00419e` as the support color, white text, and restrained spacing so the section feels structural rather than campaign-heavy.

### Iteration Guide
1. Keep the red CTA color anchored to `#ed0030`; do not let blue become the dominant action color.
2. Use Roboto Flex weight 300 only for large hero headlines; regular content should remain 400.
3. Keep button radii at 8px or below so the UI stays compact and retail-native.
4. Let cards stay nearly flat; use the soft shadow only when you need a product tile to lift off the white page.
5. Keep headings in deep ink `#171a1c`, not pure black, so the page feels aligned with the source palette.
6. Use `#8db6fa` for focus and accessibility states; it is the clearest interactive cue in the extracted system.
7. Preserve the dense commerce rhythm with modest spacing; over-whitespace will make the page feel like a marketing landing page instead of a storefront.
8. Keep labels and helper text in slate gray `#5d666f` so the hierarchy remains readable without extra color noise.

---
<!-- migrated from apps/design/src/data/designs/americanas/DESIGN.md -->