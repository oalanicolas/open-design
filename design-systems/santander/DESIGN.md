# Santander

> Category: Fintech
>
> Retail Banking · Source Homepage. O Programa Avançar te ensina como se proteger dos riscos online.

## Palette

- **primary:** `#cc0000`
- **secondary:** `#222222`
- **tertiary:** `#990000`
- **neutral:** `#f5f9fb`
- **surface:** `#ffffff`
- **text:** `#222222`
- **text-muted:** `#444444`
- **border:** `#767676`
- **error:** `#f14c4c`
- **success:** `#739e41`
- **brand-red:** `#cc0000`
- **brand-red-dark:** `#990000`
- **brand-red-soft:** `#fde5e5`
- **focus-blue:** `#5ab8ca`
- **focus-ring:** `#bde3ea`
- **surface-blue-tint:** `#eef6f8`
- **surface-card-soft:** `#f5f9fb`
- **surface-panel-blue:** `#cedee7`

## 1. Visual Theme & Atmosphere

Santander's visual system is anchored by an unmistakable red band: `#cc0000` in the extracted CSS, used on the header, logo fill, primary buttons, selected cards, icons, and action links. It is a high-recognition retail banking palette, not a subtle SaaS accent. Red carries identity and decisive action; white and near-white surfaces carry the day-to-day service content.

The type system is proprietary and strongly branded. `SantanderHeadline` gives headings their rounded, corporate voice, while `SantanderMicroText` handles navigation, cards, buttons, labels, and form fields. The source does not declare custom OpenType feature settings; the brand relies on its own font shapes, regular weights, and controlled line-height instead of tracking tricks.

Surfaces are mostly solid: white cards, soft blue-tinted utility panels, and red navigation bands. Depth appears through short dark shadows such as `0 2px 8px rgba(34,34,34,.4)`, especially on cards, dialogs, flyout menus, and mobile navigation. Dark/black moments appear in overlays and cinematic search/background treatments, but the resolved DSS component layer is primarily light.

The most distinctive choice is the combination of severe Santander red with compact 4px component rounding. The system feels direct and transactional: fixed red header, white service cards, underlined red text buttons, and very explicit focus/error/success colors.

**Key Characteristics:**

- Santander red `#cc0000` is the identity anchor and primary action color.
- Hover red darkens to `#990000`, never to blue.
- Components use compact `4px` radius as the default.
- Cards are white with `#767676` borders and short dark shadows.
- Forms use floating labels in `SantanderMicroText`.
- Focus is cyan/blue: `#5ab8ca` border and `#bde3ea` focus ring.
- Body text is charcoal `#222222`; secondary labels use `#444444`.
- Error and success are explicit: `#f14c4c` and `#739e41`.
- The system favors solid surfaces over glass or blur.
- Dark overlays are contextual, not the default component canvas.

## 2. Color Palette & Roles

### Primary

- **Santander Red** (`#cc0000`): `.dss-header`, `.dss-button--primary`, `.logo-header-mobile path`. Brand identity, primary CTA fill, selected borders, action icon color.
- **Santander Red Dark** (`#990000`): `.dss-button--primary:hover`, `.dss-button--secondary:hover`. Hover/pressed state for red actions.
- **Santander Red Soft** (`#fde5e5`): `.dss-button--secondary:hover`, `.dss-option-button--active`. Soft action background for secondary and option states.

### Brand & Dark

- **Black Overlay** (`#000000`): `search-autocomplete fullscreen-background`. Used for immersive fullscreen hover/search overlays.
- **Charcoal Text** (`#222222`): `.dss-page-menu`, card title text. Main readable text against white.
- **Header White** (`#ffffff`): `.dss-header`, `.dss-button--primary`. High-contrast text and card surface.

### Accent Colors

- **Focus Cyan** (`#5ab8ca`): `.dss-form-field__input:focus`. Input focus border.
- **Focus Ring Blue** (`#bde3ea`): `.dss-button:focus`. Accessible ring color.
- **Soft Blue Surface** (`#eef6f8`): `.dss-accordion__item-header:hover`. Gentle hover surface.
- **Panel Blue** (`#cedee7`): background declaration in the homepage CSS. Decorative support panel.
- **Warning Amber** (`#f2a51a`): detected CSS token. Warning/notice accent where needed.

### Interactive

- **Primary hover** (`#990000`): dark red fill for primary and icon-button hover.
- **Secondary hover background** (`#fde5e5`): pale red wash for outlined and option buttons.
- **Card hover border** (`#444444`): `.dss-card:hover:not(.dss-card--selected)`.
- **Selected border** (`#cc0000`): `.dss-card--selected`.
- **Input focus border** (`#5ab8ca`): `.dss-form-field__input:focus`.

### Neutral Scale

- **Text strong** (`#222222`): main copy, menu text, card labels.
- **Text muted** (`#444444`): secondary card descriptions, form labels, tooltip body inversion base.
- **Disabled gray** (`#cccccc`): disabled buttons, disabled form labels, muted dividers.
- **Mid border gray** (`#767676`): default card and input border.
- **Soft surface** (`#f5f9fb`): auto-service card background and low-emphasis content panels.

### Surface & Borders

- **Surface** (`#ffffff`): cards, inputs, flyouts, dialogs, and page sections.
- **Card border** (`#767676`): default DSS card/input edge.
- **Dialog/flyout border** (`#cccccc`): secondary structural border.
- **Icon wrapper border** (`#f0f0f0`): card option icon wrapper edge.

### Shadow Colors

- **Charcoal Shadow** (`rgba(34,34,34,.4)`): card, dialog, menu, product-card shadow base.
- **Black Modal Overlay** (`rgba(0,0,0,.6)`): dialog fade animation overlay.
- **Black Hover Overlay** (`#000000` with opacity transitions): fullscreen search result hover.

### Color Philosophy

Santander separates identity from utility with very little ambiguity: red is brand and action, charcoal is information, white is service surface, and cyan appears only as a functional focus affordance. The pale red hover background lets secondary actions stay recognizably Santander without turning every control into a filled red block.

## 3. Typography Rules

### Font Family

The branded family stack is proprietary. `SantanderHeadline` is the display and heading face, with `SantanderHeadline-Light` and `SantanderHeadline-Bold` also declared. `SantanderMicroText` is the dominant UI and component face, including buttons, forms, headers, cards, menus, and captions. `SantanderText` is available as a general text family through the cookie/header CSS bundles, but this extracted page leans heavily on `SantanderMicroText` for operational UI.

No `font-feature-settings` declarations were detected. Do not add stylistic sets, tabular numerals, or custom letter spacing unless a local product context introduces them explicitly.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|---|---|---:|---:|---:|---:|---|---|
| display-hero | SantanderHeadline | 80px | 400 | 96px | 0em | none | Large campaign/hero title from `5rem` scale. |
| display-large | SantanderHeadline | 72px | 400 | 80px | 0em | none | Large editorial headline. |
| section-heading | SantanderHeadline | 40px | 400 | 56px | 0em | none | Hero/section title from `.texto-hero h1`. |
| subheading-large | SantanderHeadline | 34px | 400 | 51px | 0em | none | Section headings from `2.1rem` source. |
| subheading | SantanderHeadline | 24px | 400 | 32px | 0em | none | Card option title scale. |
| body-large | SantanderMicroText | 18px | 400 | 28px | 0em | none | Larger body/navigation copy. |
| body | SantanderMicroText | 16px | 400 | 24px | 0em | none | Default UI and form text. |
| body-small | SantanderMicroText | 14px | 400 | 18px | 0em | none | Card descriptions, hints, compact labels. |
| button | SantanderMicroText | 16px | 400 | 24px | 0em | none | Primary, secondary, text, and option buttons. |
| button-small | SantanderMicroText | 14px | 400 | 18px | 0em | none | Compact actions and floated labels. |
| link | SantanderMicroText | 16px | 400 | 24px | 0em | none | Red underlined actions. |
| caption | SantanderMicroText | 14px | 400 | 18px | 0em | none | Hints, form helper text. |
| caption-small | SantanderMicroText | 13px | 400 | 16px | 0em | none | Mobile modal/body support. |
| micro | SantanderMicroText | 12px | 400 | 16px | 0em | none | Small metadata when needed. |
| icon | SantanderIcons | 16px | 400 | 16px | 0em | none | Icon glyphs only. |
| h1 | SantanderHeadline | 72px | 400 | 80px | 0em | none | Backward-compatible alias. |
| h2 | SantanderHeadline | 40px | 400 | 56px | 0em | none | Backward-compatible alias. |
| h3 | SantanderHeadline | 24px | 400 | 32px | 0em | none | Backward-compatible alias. |
| h4 | SantanderMicroText | 18px | 700 | 28px | 0em | none | Menu heading alias. |
| body-lg | SantanderMicroText | 18px | 400 | 28px | 0em | none | Backward-compatible alias. |
| body-md | SantanderMicroText | 16px | 400 | 24px | 0em | none | Backward-compatible alias. |
| body-sm | SantanderMicroText | 14px | 400 | 18px | 0em | none | Backward-compatible alias. |
| label | SantanderMicroText | 14px | 400 | 18px | 0em | none | Floating form label. |
| mono | Consolas/Courier New | 14px | 400 | 18px | 0em | none | Fallback only; no Santander monospace was detected. |

### Principles

- Use `SantanderHeadline` for page and card titles; do not set Santander hero headings in generic `Arial` or `Inter`.
- Keep most Santander UI text at weight 400; reserve weight 700 for menu heads and numeric emphasis.
- Do not add letter spacing to `SantanderHeadline`; the source keeps tracking at `0em`.
- Use `SantanderMicroText` for buttons, labels, headers, menu items, cards, and helpers.
- Keep red links underlined when they behave like text buttons, matching `.dss-button` and homepage links.
- Treat icon fonts as glyph systems only; never use `SantanderIcons` for readable copy.

## 4. Components

### Buttons

**Primary Red** (`button-primary`)
- Background: `#cc0000`
- Text: `#ffffff`
- Border: `transparent`
- Padding: 8px 16px
- Radius: 4px
- Font: 16px `SantanderMicroText` weight 400
- Hover: `#990000` background
- Use: Primary banking CTAs such as "Abra sua conta" and "Acesse".

**Primary Red Hover** (`button-primary-hover`)
- Background: `#990000`
- Text: `#ffffff`
- Border: `transparent`
- Padding: 8px 16px
- Radius: 4px
- Font: 16px `SantanderMicroText` weight 400
- Use: Explicit hover state for filled red CTAs.

**Primary Disabled** (`button-primary-disabled`)
- Background: `#cccccc`
- Text: `#ffffff`
- Border: `transparent`
- Padding: 8px 16px
- Radius: 4px
- Font: 16px `SantanderMicroText` weight 400
- Use: Disabled primary CTA.

**Secondary Outline** (`button-secondary`)
- Background: `#ffffff`
- Text: `#cc0000`
- Border: `#cc0000`
- Padding: 8px 16px
- Radius: 4px
- Font: 16px `SantanderMicroText` weight 400
- Hover: `#fde5e5` background, `#990000` text/border
- Use: Secondary CTA where red presence is needed without full fill.

**Secondary Hover** (`button-secondary-hover`)
- Background: `#fde5e5`
- Text: `#990000`
- Border: `#990000`
- Padding: 8px 16px
- Radius: 4px
- Font: 16px `SantanderMicroText` weight 400
- Use: Explicit hover state for outlined buttons.

**Ghost / Text Red** (`button-ghost`)
- Background: `transparent`
- Text: `#cc0000`
- Border: `transparent`
- Padding: 8px
- Radius: 4px
- Font: 16px `SantanderMicroText` weight 400
- Hover: `#990000` text
- Use: Text actions, underlined banking links, icon-button variants.

### Cards & Containers

**DSS Card** (`card`)
- Background: `#ffffff`
- Text: `#222222`
- Border: `#767676`
- Radius: 4px
- Shadow: `0 2px 8px 0 rgba(34,34,34,.4)`
- Padding: 16px
- Use: Product cards, option cards, service cards.

**Selected Card** (`card-selected`)
- Background: `#ffffff`
- Border: `#cc0000`
- Radius: 4px
- Shadow: `0 2px 8px 0 rgba(34,34,34,.4)`
- Padding: 16px
- Use: Selected DSS card state.

### Inputs & Forms

**Text Input** (`input-text`)
- Background: `#ffffff`
- Text: `#444444`
- Border: `#767676`
- Radius: 4px
- Padding: 8px 16px
- Font: 16px `SantanderMicroText` weight 400
- Focus: `#5ab8ca` border
- Use: Standard text field with floating label.

**Text Input Focus** (`input-text-focus`)
- Background: `#ffffff`
- Text: `#444444`
- Border: `#5ab8ca`
- Radius: 4px
- Padding: 8px 16px
- Font: 16px `SantanderMicroText` weight 400
- Outline: `0`
- Use: Active form field state.

**Text Input Error** (`input-text-error`)
- Background: `#ffffff`
- Text: `#444444`
- Border: `#f14c4c`
- Radius: 4px
- Padding: 8px 16px
- Font: 16px `SantanderMicroText` weight 400
- Use: Validation error state.

### Badges / Tags / Pills

**Default Badge** (`badge-default`)
- Background: `#ffffff`
- Text: `#222222`
- Border: `#cccccc`
- Radius: 4px
- Padding: 2px 8px
- Font: 14px `SantanderMicroText` weight 400
- Use: Compact labels. The source only exposes partial `.dss-badge` positioning, so keep badges quiet and rectangular.

### Navigation

**Header Navigation** (`nav-header`)
- Background: `#cc0000`
- Text: `#ffffff`
- Border bottom: `transparent`
- Backdrop filter: `none`
- Height: 56px mobile, 80px at `min-width: 768px`
- Font: 16px `SantanderMicroText` weight 400
- Use: Fixed top navigation/header band.

**Tab Default** (`tab-default`)
- Background: `#ffffff`
- Text: `#222222`
- Border: `transparent`
- Radius: 0px
- Padding: 21px 24px
- Font: 16px `SantanderMicroText` weight 400
- Hover: `#eef6f8` background
- Use: Tabular/accordion-like navigation surfaces.

**Tooltip** (`tooltip`)
- Background: `#444444`
- Text: `#ffffff`
- Border: `#444444`
- Radius: 4px
- Padding: 8px
- Font: 14px `SantanderMicroText` weight 400
- Use: Small contextual help, with a solid dark surface.

### Decorative Elements

The system uses short shadows, solid red bands, underlined red text actions, and occasional black fullscreen overlays. No glassmorphism or backdrop-blur tokens were detected. The only round/full shapes are utility avatars and badge positioning; the core banking UI remains rectangular at `4px`.

## 5. Layout Principles

### Spacing System

The effective base unit is 8px. Core component values are `8px`, `16px`, and `24px`, with marketing/page sections using `40px` padding and responsive container gutters. The extracted scale is: 4, 8, 12, 16, 24, 40, 48px.

### Grid & Container

The page uses Bootstrap-like responsive conventions and explicit media queries around `768px`, `1200px`, and `1920px`. Cards move between carousel/list patterns and multi-column grids. Product/service cards are constrained around 288px by default and expand to 360px at very large desktop sizes.

Hero and campaign sections use large image/background areas with headline copy over or near them. Header navigation is fixed, with a mobile menu and red top band. Mobile gutters commonly collapse to 15px/40px container padding depending on the block.

### Whitespace Philosophy

Santander's spacing is roomy at the section level and compact inside components. The homepage gives banking tasks enough breathing room with large padded blocks, then uses dense service cards so users can scan many financial actions quickly.

Do not turn the interface into a sparse luxury layout. The brand needs operational density: many products, services, and support tasks visible in a structured grid, with red actions standing out from white cards.

### Border Radius Scale

- `0px`: tab strips, resets, square structural edges.
- `1px`: rare tight control edge.
- `2px`: minor utility radius from detected CSS radii.
- `4px`: default buttons, cards, inputs, tooltips, dialogs.
- `8px`: navigation/control group rounding from component summary.
- `20px`: special auto-service card treatment.
- `9999px`: circular avatars or percentage radii only.

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat | White surface, no shadow | Tabs, plain cards, form fields before focus. |
| Ambient | `#f5f9fb` or `#eef6f8` background | Auto-service tiles, accordion hover, low-emphasis panels. |
| Standard | `0 2px 8px 0 rgba(34,34,34,.4)` | DSS cards and product cards. |
| Elevated | `0 2px 16px -2px rgba(34,34,34,.4)` | Flyout menus and navigation drawers. |
| Deep | `0 0 20px 0 rgba(0,0,0,.5)` | Modal/dialog content in overlay contexts. |
| Ring | `0 0 0 4px #bde3ea` | Keyboard focus on buttons and option buttons. |

### Shadow Philosophy

Santander shadows are practical and dark, not atmospheric. They separate actionable panels from dense banking content and make menus/dialogs read as operational layers. The system is not flat-only, but the shadow vocabulary stays short, dark, and functional rather than soft, colorful, or glassy.

## 7. Do's and Don'ts

### Do

- Do use Santander red `#cc0000` for primary CTAs, selected cards, header bands, and action icons.
- Do darken red to `#990000` on hover rather than introducing a different action hue.
- Do use `SantanderHeadline` for headings and card title numerals.
- Do use `SantanderMicroText` for buttons, forms, menus, labels, helper text, and card descriptions.
- Do keep button, card, input, tooltip, and dialog radius at `4px`.
- Do use `#5ab8ca` and `#bde3ea` for focus states exactly where the DSS layer uses them.
- Do keep cards white with `#767676` borders when building financial product grids.
- Do preserve underlined red text actions for banking links.

### Don't

- Don't make Santander primary actions blue; `#007aff` is a Swiper library token, not the Santander identity color.
- Don't use pill-shaped primary buttons; the extracted button radius is `4px`, not `9999px`.
- Don't replace `SantanderHeadline` with generic geometric fonts for hero or card titles.
- Don't use `#cc0000` for body copy; red is action/brand, while body text is `#222222`.
- Don't add backdrop-blur or glass headers; `.dss-header` is a solid `#cc0000` surface.
- Don't soften the card shadow into a pastel glow; the source shadow is dark `rgba(34,34,34,.4)`.
- Don't invent large rounded cards everywhere; `20px` appears only in special auto-service cards.
- Don't use red hover fills on secondary buttons; the source uses pale `#fde5e5` with `#990000` text/border.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---:|---|
| Small mobile | 300px-500px | Cards tighten, headings drop to around `1.8rem`, mobile menus and compact card grids dominate. |
| Mobile/tablet | 768px | Header switches to 80px desktop height; carousel/card layouts gain desktop behavior; focus hover media rules activate. |
| Tablet range | 768px-1175px | Logo/header elements collapse, mobile options display, hero margin adjusts. |
| Desktop | 1200px | Multi-card layouts stabilize; product/card grids use wider columns. |
| Large desktop | 1920px | Buttons increase to 56px height, cards grow to 360px, component padding increases to 24px. |

### Touch Targets

Buttons are 48px high by default for primary/secondary controls, with 56px height at very large desktop. Search/header icon clickable areas use `44px`. Form inputs have `min-height: 48px`. Keep mobile touch targets at 44-48px minimum.

### Collapsing Strategy

Desktop navigation compresses into mobile options and hidden menus below the tablet range. Product and service cards move into narrower carousel/list patterns. Typography downscales from large headline sizes to `2.5rem` hero headings and smaller mobile section titles. Gutters collapse to 15px-40px depending on the block.

### Image Behavior

Homepage imagery uses `object-fit: cover`, min-height rules, and responsive background positioning. Hero images maintain a minimum height around 22rem in mobile/tablet contexts. Product and service card imagery should keep fixed icon dimensions and avoid stretching beyond the detected 40-56px icon rhythm.

## 9. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: Santander Red (`#cc0000`)
- CTA Hover: Santander Red Dark (`#990000`)
- Secondary CTA Background: White (`#ffffff`)
- Secondary CTA Hover: Soft Red (`#fde5e5`)
- Background: White (`#ffffff`)
- Soft Panel: Blue Tint (`#f5f9fb`)
- Heading text: Charcoal (`#222222`)
- Body text: Charcoal (`#222222`)
- Muted text: Dark Gray (`#444444`)
- Border: Mid Gray (`#767676`)
- Focus Border: Santander Cyan (`#5ab8ca`)
- Focus Ring: Pale Blue (`#bde3ea`)
- Error: Form Red (`#f14c4c`)
- Success: Validation Green (`#739e41`)
- Link: Santander Red (`#cc0000`)

### Example Component Prompts

> "Create a Santander hero section with a solid white content surface and red navigation band. Use `SantanderHeadline` at 40px weight 400, line-height 56px, letter-spacing 0em, color #222222. Body copy uses `SantanderMicroText` at 18px weight 400, line-height 28px, color #444444. Primary CTA is #cc0000 with white text, 4px radius, 8px 16px padding, 16px SantanderMicroText weight 400, hover #990000."

> "Create a product card grid for banking services. Each card has #ffffff background, #767676 1px border, 4px radius, `0 2px 8px 0 rgba(34,34,34,.4)` shadow, 16px padding. Card title uses SantanderHeadline 24px weight 400, line-height 32px, color #222222. Description uses SantanderMicroText 14px weight 400, line-height 18px, color #444444. Selected state changes border to #cc0000."

> "Create a Santander form field. Input background #ffffff, text #444444, border #767676, radius 4px, min-height 48px, padding 8px 16px, font 16px SantanderMicroText weight 400, line-height 24px. Floating label uses #444444 at 16px, and active label becomes 14px line-height 18px. Focus border is #5ab8ca with outline 0. Error border and helper text are #f14c4c."

> "Create a compact badge/tag that matches Santander DSS. Use #ffffff background, #222222 text, #cccccc border, 4px radius, 2px 8px padding, and 14px SantanderMicroText weight 400. Keep it rectangular and quiet; do not use a pill shape or heavy red fill unless it is an explicit selected/action state."

> "Create a fixed Santander header. Use solid #cc0000 background, #ffffff text/icons, 56px height on mobile and 80px on desktop, 16px padding, and 16px SantanderMicroText weight 400. Do not add blur or glass. Header menu links stay white and may underline on hover."

> "Create a dark overlay search result state. Use #000000 as the fullscreen hover overlay with opacity transition, white #ffffff text on hover, and keep foreground content above the overlay. Red remains reserved for actions; the dark layer is cinematic context, not a default page background."

### Iteration Guide

1. Start every Santander UI with `#cc0000` as brand/action red, not the Swiper `#007aff` token.
2. Use `SantanderHeadline` for headings and `SantanderMicroText` for all component text; this is the strongest brand signal after color.
3. Keep button, input, card, tooltip, and dialog corners at `4px`; only special service cards may use `20px`.
4. For hover states, primary red becomes `#990000`; outlined actions use `#fde5e5` with `#990000` text and border.
5. Use `#222222` for main text and `#444444` for descriptions/labels; avoid pure black for ordinary copy except dark overlays.
6. Use focus exactly as extracted: input border `#5ab8ca`, focus ring `0 0 0 4px #bde3ea`.
7. Use short dark shadows like `0 2px 8px rgba(34,34,34,.4)` for cards and `0 2px 16px -2px rgba(34,34,34,.4)` for menus.
8. Keep Santander pages operationally dense: white service cards, red actions, compact labels, and clear banking task grids rather than decorative landing-page spacing.

---
<!-- migrated from apps/design/src/data/designs/santander/DESIGN.md -->