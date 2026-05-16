# Amazon

> Category: E-commerce
>
> Ecommerce Marketplace · Source Homepage. Deals, delivery, cart and account flows in one dense marketplace shell.

## Palette

- **primary:** `#ff9900`
- **secondary:** `#232f3e`
- **tertiary:** `#ffd814`
- **neutral:** `#888c8c`
- **surface:** `#ffffff`
- **text:** `#0f1111`
- **text-muted:** `#565959`
- **border:** `#d5d9d9`
- **error:** `#b12704`
- **success:** `#04734b`
- **amazon-orange:** `#ff9900`
- **amazon-orange-deep:** `#e47911`
- **squid-ink:** `#131921`
- **squid-ink-light:** `#37475a`
- **prime-blue:** `#1a98ff`
- **prime-blue-deep:** `#146eb4`
- **cta-yellow:** `#ffd814`
- **cta-yellow-border:** `#fcd200`

# Amazon — Design System

## 1. Visual Theme & Atmosphere

Amazon is a marketplace-utility design system. It optimizes for density, scan-ability, and conversion across millions of SKUs — not for the polished hero moments of an enterprise SaaS landing page. The visual language is built from three anchors that almost everyone recognizes on sight: the **Amazon Orange smile** (`#FF9900`), the **Squid Ink navy header** (`#131921` and `#232F3E`), and the **CTA Yellow buy button** (`#FFD814`). Together they form a palette that reads "store" before it reads "brand" — the chrome is meant to disappear so the products can speak.

The typography is the Amazon Ember family — a custom Adobe-collaborated typeface in four cuts (Ember regular, Ember Modern, Ember Modern Display, Ember Modern Text) with weights from 200 through 700 and italic for every weight. Headlines run weight 700 at 21–36px, body sits at 14px weight 400, prices are emphasized with weight 700 at 12–14px (caption-tabular), and microcopy at 11–12px is everywhere — store badges, shipping promises, review counts. There is no tracking philosophy beyond defaults. Letter-spacing is `0` across the system. Density is the brand voice; whitespace is rationed.

Surface treatment is mostly flat with **strategic gradient accents** — the legacy yellow CTAs (`linear-gradient(top,#f8e3ad,#EEBA37)`), red lightning-deal flags (`linear-gradient(to bottom,#cb0400,#a50200)`), and the Prime green confirmation gradient (`linear-gradient(92.41deg,#003d32,#04734b)`). Shadows are utilitarian: a soft `0 2px 5px 0 rgba(213,217,217,.5)` lifts cards and buttons just enough to register, while focus is signalled with the **iconic orange ring** `0 0 0 2px #F90, 0 0 0 3px rgba(255,153,0,.5)` that is — unambiguously — the Amazon hover/focus pattern.

The single most distinctive visual choice is **the orange focus ring**. Every interactive element on the site, from search to checkout, halos the same `#F90` glow. It is the most-repeated brand cue after the wordmark itself.

**Key Characteristics:**
- Brand identity color is **Amazon Orange `#FF9900`** (logo "smile arrow" + focus halo), NOT the most-used UI color
- Header band is **Squid Ink Navy `#131921`** with a `#232F3E` sub-header — dark + dense + dropdown-heavy
- Primary CTA is **Yellow `#FFD814`** with a hairline border `#FCD200` — black text, never white
- "Add to Cart" CTA uses warmer **orange-yellow `#FFA41C`** to differentiate from "Buy Now" yellow
- Default button radius is **8px**; card radius is **4px**; input radius is **5px**; badge radius is **2px**
- Action links are **teal `#007185`** by default and **burnt-orange `#C7511F`** on hover/active
- Sale + lightning deal flags are **deep red `#CC0C39`** with white badge text at weight 700
- Body text is **`#0F1111`** (near-black, used 212×) — never `#000000`
- Hairline borders are **`#D5D9D9`** (74 references) — softer than `#CCC`
- Focus state across the entire site uses **`#F90` orange ring** — system-defining, do not replace

## 2. Color Palette & Roles

### Primary
- **Amazon Orange** (`#ff9900`): `--amazon-orange`. Brand identity color — appears in the logo "smile arrow", the focus ring across all interactive elements, and as accent on rating stars + "Today's Deals" wordmark.
- **Amazon Orange Deep** (`#e47911`): `--amazon-orange-deep`. Hover/active variant — used on orange-tinted CTAs (Subscribe & Save, "Try Prime").

### Brand & Dark
- **Squid Ink** (`#131921`): `--squid-ink`. Top global navigation band — the highest-density color surface on the page.
- **Squid Ink Light** (`#232f3e`): `--squid-ink-light`. Sub-navigation strip + dark badges + footer band.
- **Squid Ink Mid** (`#37475a`): `--squid-ink-mid`. Tertiary dark surface — used on department dropdown background.

### Accent Colors
- **CTA Yellow** (`#ffd814`): `--cta-yellow`. Primary buy button fill (Sign In, Buy Now). Always paired with `#0F1111` text.
- **CTA Yellow Border** (`#fcd200`): `--cta-yellow-border`. Hairline on CTA Yellow buttons — slightly darker, never the same hue.
- **CTA Yellow Hover** (`#f7ca00`): inferred hover variant — 5% luminance drop.
- **Yellow Secondary** (`#f0c14b`): `--cta-yellow-secondary`. Legacy "Add to Cart" gradient base — used on cart + checkout buttons.
- **Cart Orange** (`#ffa41c`): used on the "Add to Cart" CTA (warmer than Buy Now Yellow to disambiguate the two adjacent buttons).
- **Sale Red** (`#cc0c39`): `--red-sale`. Promo flag fill, "Lightning Deal" badge, price strikethrough text.
- **Sale Red Deep** (`#a50200`): gradient bottom-stop on red CTAs.
- **Whole Foods Green** (`#04734b`): success / grocery confirmation — gradient stop on `linear-gradient(92.41deg,#003d32,#04734b)`.

### Interactive
- **Link Teal** (`#007185`): default link color — "See more options", "Add to List", category breadcrumbs.
- **Link Teal Active** (`#017185`): visited / active link state — 12 references.
- **Link Hover Orange** (`#c7511f`): `--link-hover-orange`. The brand's signature hover color — link, nav, and breadcrumb hover all converge on burnt orange (47 references on `nav-action-signin-button` selector class group).
- **Prime Blue** (`#1a98ff`): Prime branding + "Prime" badge background — system-reserved, never reuse for generic UI.
- **Prime Blue Deep** (`#146eb4`): Prime logo + Prime focus shadow base.
- **Blue Link Alt** (`#0066c0`): older link color still used in legacy modules.
- **Focus Blue** (`#2162a1`): inset focus shadow — `inset 0 0 0 3px #2162a1, inset 0 0 0 6px #fff` — used inside form controls (40 references).

### Neutral Scale
- **Body Text** (`#0f1111`): `--text`. Near-black; the brand's default heading + body color (212 references).
- **Text Muted** (`#565959`): `--text-muted`. Secondary text, button label default, helper text.
- **Text Soft** (`#6f7373`): placeholder text, input value default.
- **Text Quiet** (`#888888`): metadata, "Sponsored" labels.
- **Mid Gray** (`#888c8c`): button border, divider — 86 references.
- **Border Gray** (`#d5d9d9`): hairline border — most common (74 references).
- **Cool Gray** (`#bbbfbf`): table strokes.
- **Surface Cool** (`#f0f2f2`): secondary button bg, table headers — 58 references.
- **Surface Hover** (`#f7fafa`): button hover wash.
- **Surface Tint** (`#edf8ff`): input.hover background — soft blue tint signalling form focus.
- **Surface Deal** (`#f3f3f3`): nav.default bg — sub-nav strip / utility wash.
- **Pure White** (`#ffffff`): card surface + page background (607 references — the most-used color overall).

### Surface & Borders
- **Page** `#ffffff` → **Card** `#ffffff` → **Header** `#131921` → **Sub-Header** `#232f3e`. The card's only separation from the page is the hairline `#d5d9d9` and the soft drop-shadow.
- **Divider strong**: `#888c8c` (1px). Used on dropdowns + form-section breaks.
- **Divider hairline**: `#d5d9d9` (1px). Used on every product card.
- **Divider quiet**: `#e7e7e7` (1px). Used on table row separators.

### Shadow Colors
Amazon's shadows are gray-cool, NEVER brand-tinted. The most-used shadow (`0 2px 5px 0 rgba(213,217,217,.5)`) uses the same hue family as the hairline border — making depth feel like an extension of the border, not a separate elevation system.

The exception is the focus ring: `0 0 0 2px #F90, 0 0 0 3px rgba(255,153,0,.5)`. This shadow IS the brand — orange aura, two-stop falloff, used on every focused interactive element.

### Color Philosophy
The palette is **utility first, identity second**. Pure white dominates because product photography needs a neutral backdrop. The dark navy is reserved for navigation chrome — the page background never goes dark. Orange is sprinkled SPARINGLY on the chrome (logo, focus, ratings) so that every appearance reads as "Amazon" without exhausting the eye. Yellow is reserved for actions the user is supposed to take — buying — never for decoration. Red is reserved for urgency (sale, deal, low stock). Teal is reserved for navigation actions (links, breadcrumbs). Burnt orange is reserved for the *transition* between resting and acting (hover, focus). Each color does one job. Reuse outside its job is the cardinal sin of the system.

## 3. Typography Rules

### Font Family
- **Primary headline + display**: `Amazon Ember Modern Display` (weights 400, 500, 700, italic for each). Self-hosted from `m.media-amazon.com/images/S/sash/`.
- **Primary text**: `Amazon Ember Modern Text` (weights 400, 500, 700, italic). Optimized for paragraph density at 13–16px.
- **Universal fallback**: `Amazon Ember` (weights 200, 300, 400, 500, 700, italic). Original 2014 cut still served for compatibility.
- **System fallback chain**: `Arial, sans-serif`. Amazon never falls through to a serif.
- **OpenType features**: NO custom feature flags detected. The brand relies on default font metrics — no `ss01`, no `tnum`. Tabular price alignment is achieved via fixed-width markup, not via `font-variant-numeric`.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|---|---|---|---|---|---|---|---|
| display-hero | Amazon Ember Modern Display | 36px | 700 | 1.22 | 0em | — | Department landing page hero |
| display-large | Amazon Ember Modern Display | 28px | 700 | 32px | 0em | — | Section "Today's Deals" / "Best Sellers" headline |
| section-heading | Amazon Ember | 21px | 700 | 1.4 | 0em | — | Card-row heading ("Customers also bought") |
| subheading-large | Amazon Ember | 18px | 700 | 24px | 0em | — | Product-detail H2 |
| subheading | Amazon Ember | 17px | 500 | 24px | 0em | — | Modal/dialog title |
| body-large | Amazon Ember / Modern Text | 16px | 400 | 24px | 0em | — | Product description body |
| body | Amazon Ember / Modern Text | 14px | 400 | 20px | 0em | — | Default paragraph + product titles |
| body-small | Amazon Ember | 13px | 400 | 1.4 | 0em | — | Secondary copy in cards |
| button | Amazon Ember | 15px | 500 | 20px | 0em | — | Default button label |
| button-small | Amazon Ember | 13px | 400 | 16px | 0em | — | Sign In, header CTAs (33px tall buttons) |
| link | Amazon Ember | 13px | 400 | 20px | 0em | — | "See all results", "Add to Cart" |
| caption | Amazon Ember | 12px | 400 | 16px | 0em | — | "Sponsored", helper text |
| caption-tabular | Amazon Ember | 12px | 700 | 16px | 0em | — | Price + savings — bold for scan |
| caption-small | Amazon Ember | 11px | 700 | 16px | 0em | — | Badges, "Prime", "Lightning Deal" |
| micro | Amazon Ember | 10px | 400 | 16px | 0em | — | Footer fine print |

### Principles
- Default weight is **400** for body, **500** for buttons, **700** for prices and badges. Weight 200/300 exists in the font but is rarely used outside marketing-page promotional text.
- Pricing is ALWAYS bold (`weight 700`). The `<sup>` cents fragment is `13px` while the dollar integer is `14–28px` — a deliberate visual emphasis on the dollar amount.
- Headings use the **Modern Display** cut; body uses **Modern Text**. Mixing them in the same paragraph block is wrong — Display has tighter side-bearings tuned for big sizes, Text has open counters tuned for small sizes.
- Line-height shrinks as size grows: body at 1.43 (20/14), display-hero at 1.22. This is intentional — display headlines hug each other; body paragraphs breathe.
- Letter-spacing is **always `0`**. Amazon does NOT track headlines tight (no `-0.02em`) and does NOT track captions wide (no `+0.05em`). The Ember family is metrically tuned to need no manual tracking.
- Italic is used for legal disclaimers and "(out of stock)" labels — NEVER for emphasis in marketing copy.

## 4. Components

### Buttons

**Primary Buy Now Yellow** (`button-primary`)
- Background: `#ffd814`
- Text: `#0f1111`
- Border: `1px solid #fcd200`
- Padding: `0 11px` (height fixed at 33px)
- Radius: `8px`
- Font: 13px Amazon Ember weight 400
- Shadow: `0 2px 5px 0 rgba(213,217,217,.5)`
- Hover: `#f7ca00` background
- Use: "Sign In", "Buy Now", "Confirm"

**Cart Orange** (`button-primary-cart`)
- Background: `#ffa41c` (gradient base — paired with `linear-gradient(top,#f7dfa5,#f0c14b)` on legacy)
- Text: `#0f1111`
- Border: `1px solid #ff8f00`
- Padding: `0 11px`
- Radius: `8px`
- Font: 13px Amazon Ember weight 400
- Hover: `#fa8900` background
- Use: "Add to Cart" — kept warmer than Buy Now Yellow to disambiguate the two stacked buttons.

**Secondary Gray** (`button-secondary`)
- Background: `#f0f2f2`
- Text: `#0f1111`
- Border: `1px solid #d5d9d9`
- Padding: `0 10px`
- Radius: `8px`
- Font: 13px Amazon Ember weight 400
- Shadow: `0 2px 5px 0 rgba(213,217,217,.5)`
- Hover: `#f7fafa` background, border darkens to `#888c8c`
- Use: "Continue", "Back", "Cancel", non-final actions.

**Ghost Link** (`button-ghost`)
- Background: `transparent`
- Text: `#007185` (link teal)
- Border: `transparent`
- Padding: `0`
- Radius: `3px`
- Font: 13px Amazon Ember weight 400
- Hover: text shifts to `#c7511f` (burnt orange)
- Use: inline actions like "See all", "Add to List", "Compare with similar".

### Cards & Containers

**Product Card** (`card`)
- Background: `#ffffff`
- Border: `1px solid #d5d9d9`
- Radius: `4px`
- Padding: `20px`
- Shadow: `0 2px 5px 0 rgba(213,217,217,.5)`
- Inner content: title `body` (14px), price `caption-tabular` (12px weight 700), rating + review count `body-small`.

**Card Hover** (`card-hover`)
- Background: `#ffffff`
- Border: `#c8f3fa` (Prime-leaning soft cyan halo)
- Outline: `3px solid #C8F3FA`
- Shadow: `0 0 3px #C8F3FA`
- This hover is reserved for "Customers who viewed this also viewed" carousel cards.

### Inputs & Forms

**Input Text** (`input-text`)
- Background: `#ffffff`
- Text: `#0f1111`
- Border: `1px solid #888c8c`
- Radius: `5px`
- Padding: `5px 11px`
- Font: 16px Amazon Ember weight 400
- Focus: border keeps `#888c8c`, the orange focus ring takes over via `box-shadow: 0 0 0 2px #F90, 0 0 0 3px rgba(255,153,0,.5)`
- Hover background tints to `#edf8ff` (soft cyan)
- Disabled text: `#565959`

**Search Input** (the one that defines the page)
- Background: `#ffffff`
- Border: hairline `#d5d9d9` left, joined to a yellow Search button (`#febd69` gradient base) on the right with shared 8px radius corners.
- Font: 14px Amazon Ember weight 400.
- Focus ring: orange — same as all other inputs.

### Badges / Tags / Pills

**Default Badge** (`badge-default`)
- Background: `#232f3e`
- Text: `#ffffff`
- Border: `transparent`
- Radius: `2px` (sharp — almost square)
- Padding: `4px 6px`
- Font: 11px Amazon Ember weight 700
- Shadow: `0 1px 2px 0 rgba(0,0,0,.1)`
- Use: navigation chips, "More options", category labels.

**Prime Badge** (`badge-prime`)
- Background: `#1a98ff`
- Text: `#ffffff`
- Radius: `2px`
- Padding: `4px 6px`
- Font: 11px Amazon Ember weight 700
- Use: ONLY for Prime-eligible items. The blue is system-reserved.

**Lightning Deal Badge** (`badge-deal`)
- Background: `#cc0c39`
- Text: `#ffffff`
- Radius: `2px`
- Padding: `4px 6px`
- Font: 11px Amazon Ember weight 700
- Use: ONLY for time-bound deals. Red is the urgency signal.

### Navigation

**Top Header Band** (`nav-header`)
- Background: `#131921` (Squid Ink)
- Text: `#ffffff`
- Height: `60px`
- Padding: `0 14px`
- Contains: Amazon logo (left), location flyout, search bar (center), language/account/cart cluster (right).
- Hover treatment: `1px` outline border (`6px` radius) appears on hover around each header zone — this is Amazon's signature "hover zone" cue.

**Sub-Header Band** (`nav-subheader`)
- Background: `#232f3e`
- Text: `#ffffff`
- Height: `39px`
- Padding: `0 14px`
- Contains: hamburger "All", department links, language strip.
- Default font: 14px weight 400; hover color shifts to `#c7511f` burnt orange.

**Department Flyout / Mega Menu** (`nav-flyout`)
- Background: `#f3f3f3`
- Text: `#333333`
- Border bottom: `1px solid #d5d9d9`
- Hover row: bg `#d4d4d4`, text `#c7511f`.
- Active row: bg `#efefef`, text `#c7511f`.
- Item radius: `2px` (small inset highlight).

### Decorative Elements
- **Yellow CTA gradient**: `linear-gradient(top,#f8e3ad,#EEBA37)` on legacy "Add to Cart" buttons — softer than the flat `#FFD814`.
- **Red Sale gradient**: `linear-gradient(to bottom,#cb0400,#a50200)` on "Today's Deals" badges and lightning deal flags.
- **Prime Green gradient**: `linear-gradient(92.41deg,#003d32,#04734b)` reserved for Whole Foods + Amazon Fresh sections — this is the only cool gradient in the system.
- **Inset top-light reflection** on legacy buttons: `0 1px 0 0 rgba(255,255,255,.5)` simulates a 1px highlight at the top — a glassy cue from the older AUI era still present on certain CTAs.
- **Inset bottom-line on links/breadcrumbs on hover**: `inset 0 -2px 0 0 #0a7cd1` — a 2px underline cue produced via shadow rather than border-bottom.

## 5. Layout Principles

### Spacing System
Base unit is **4px**. Scale: `2 / 4 / 8 / 12 / 20 / 32 / 48`. Note the jump from 12 to 20 (skipping 16) — this is because card content padding is canonically 20px (card shell padding `0 20px`, vertical gutter 20px). 16px shows up only in nested icon-text pairs, never as a card gutter.

### Grid & Container
- Page max-width: **1500px** with multiple internal sub-containers at `1700px / 1280px / 1100px / 1000px` (the most-detected breakpoint width is `1700px` — Amazon allows extra-wide layout for product carousels).
- Standard product-card row is **5 cards per row** at desktop, 4 at tablet, 2 at small tablet, 1 at mobile.
- Hero blocks use **two-column layout** (1 image-only column at left, content stack at right) at 372×232px image aspect.
- Grid gutter is **16–20px** (varies by surface).

### Whitespace Philosophy
Amazon **rations** whitespace. The brand's information density is a feature, not a defect — a customer scanning for the cheapest 4-pack of paper towels needs ten options visible at once, not three with generous breathing room. Padding inside cards is 20px (generous for the brand) but the page-level gutter between cards is 8–12px. Typography line-height stays tight (1.22–1.4) to maximize the number of products visible above the fold. This is the opposite of an Apple or Stripe surface — Amazon's whitespace philosophy is "show one more product".

### Border Radius Scale
- `0px` — no rounding (legacy buttons, table cells)
- `2px` — `--rounded-sm` — badges, deal flags, link focus, nav-item highlight
- `3px` — link default radius (used on the hover underline shadow trick)
- `4px` — `--rounded-md` — cards (most common card radius)
- `5px` — input radius (slightly larger than card radius — input is a singular surface)
- `7px` — secondary radius on legacy buttons
- `8px` — `--rounded-lg` — primary buttons (most common button radius)
- `12px` — `--rounded-xl` — modal corners
- `9999px` — `--rounded-full` — avatars + circle icon buttons (rendered from `50%` in source)

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat | `box-shadow: none` | Default cards inside a list, page background |
| Hairline | `border: 1px solid #d5d9d9` | Card outline, dropdown panel, search input |
| Standard | `0 2px 5px 0 rgba(213,217,217,.5)` | Buttons, sticky add-to-cart bar — Amazon's most-used shadow |
| Soft | `0 4px 4px rgba(0,0,0,.06)` | Toast notifications, Nano-bar callouts |
| Heavy | `0 2px 6px 0 #000` | Mobile-app overlays + docked panels |
| Card-Hover | `0 0 3px #C8F3FA` + `outline: 3px solid #C8F3FA` | Carousel hover treatment — soft cyan halo |
| Focus-Brand | `0 0 0 2px #F90, 0 0 0 3px rgba(255,153,0,.5)` | The Amazon orange focus ring — every interactive element |
| Focus-Inset | `inset 0 0 0 3px #2162a1, inset 0 0 0 6px #fff` | Inset focus on form controls — 40 references |
| Focus-Prime | `0 0 0 2px #1a98ff, 0 0 0 3px rgba(26,152,255,.5)` | Reserved for Prime-context controls |

### Shadow Philosophy
Amazon's shadows are **cool-gray and modest**. They sit `0–4px` below the surface, never further. The brand never simulates the "Apple lift" or the "Stripe layered" elevation system. The reason: heavy shadows bend the eye to the chrome instead of the product photography, and on a white-background marketplace where every card carries a product image, the photo IS the elevation. The shadow's only job is to separate the card from the next card — not to make it float.

The **focus ring is the exception** and it is intentional. The orange ring is brand-tinted on purpose — `#F90` is the brand. When you focus an Amazon input, you should feel "I am inside Amazon now". The two-stop falloff (`#F90` solid → `rgba(255,153,0,.5)` softer) makes the ring legible against any background — white card, navy header, gray nav, yellow CTA — without changing.

## 7. Do's and Don'ts

**Do's**
- ✅ Use `#FFD814` Yellow for "Buy Now" / "Sign In" — never substitute another shade
- ✅ Use `#FFA41C` Cart Orange for "Add to Cart" — keep it different from Buy Now Yellow on purpose
- ✅ Pair CTA Yellow with `#0F1111` near-black text — never white text
- ✅ Use the orange focus ring `0 0 0 2px #F90, 0 0 0 3px rgba(255,153,0,.5)` on every focusable element
- ✅ Use `#C7511F` burnt-orange for link hover and nav hover — both action surfaces share the same hover hue
- ✅ Set price text to weight 700 — Amazon prices are always bold
- ✅ Cap card border-radius at 4px and button radius at 8px — never invert this hierarchy
- ✅ Use Amazon Ember Modern Display for headlines, Amazon Ember Modern Text for body — they're tuned for different sizes
- ✅ Use the Squid Ink `#131921` only on the global header band — never as a section background

**Don'ts**
- ❌ Don't use `#000000` for body text — Amazon uses `#0F1111` (212 references) for warmth on white
- ❌ Don't use white text on Yellow CTA — the contrast is wrong, body color is `#0F1111`
- ❌ Don't apply tracking (letter-spacing) on Amazon Ember — the metrics are tuned for `0`
- ❌ Don't use the Prime Blue `#1A98FF` outside Prime-related UI — it is brand-reserved
- ❌ Don't use the Sale Red `#CC0C39` for non-urgency surfaces — red signals deal/lightning, not generic "danger"
- ❌ Don't use weight 600 on Amazon Ember — the cuts ship at 200, 300, 400, 500, 700; weight 600 falls back to a blurry interpolation
- ❌ Don't use heavy elevation shadows (`0 8px 24px ...`) — Amazon caps drop-shadow at `0 4px 4px` and prefers hairlines
- ❌ Don't use rounded-pill (`border-radius: 9999px`) on text buttons — Amazon's button radius is `8px` flat
- ❌ Don't use serif fallbacks — Amazon's font stack is `Amazon Ember → Arial → sans-serif`, no serif
- ❌ Don't use teal `#007185` for hover states — teal is a default-link cue; hover converts to burnt orange `#C7511F`
- ❌ Don't apply backdrop-blur — Amazon does not use glassmorphism. Solid surfaces only.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|---|---|---|
| mobile-xs | < 320px | Collapses to 1-column product list. Nav becomes hamburger only. Sub-header hides. |
| mobile | 320–767px | Header strips Account flyout text, keeps icon. Search bar full-width. CTAs full-width. |
| tablet | 768–1024px | 2–3 cards per row. Sub-header reappears. Department flyout hovers from left. |
| desktop | 1025–1239px | 4 cards per row. Two-column hero. Department flyout becomes mega-menu. |
| desktop-lg | 1240–1499px | 5 cards per row. Standard reference layout. |
| desktop-xl | ≥ 1500px | Page max-width caps at 1500px; carousels can extend to 1700px wide for "Customers also bought" rows. |

### Touch Targets
- Minimum tap target: **44×44px** (Sign In button on mobile is 33px tall but expands to 44px in mobile breakpoint).
- Card click area: **entire card** is tappable, not just the title.
- Quantity-stepper: 32×32px buttons with 8px gap.

### Collapsing Strategy
- Sub-header strip (`nav-subheader`) hides on mobile, replaced by hamburger drawer.
- Hero image (372×232 desktop) collapses to 1:1 square at mobile.
- Product carousel converts from 5-up scroll to 2-up swipe.
- Buy Box (the Buy Now / Add to Cart panel) sticks to the bottom of the viewport on mobile.
- Department flyout becomes a side-drawer on tablet, full-screen overlay on mobile.
- Typography downscales by 1 step: display-hero 36→28px, body-large 16→14px, button 15→13px.

### Image Behavior
Product images use `object-fit: contain` on a white background (always white, never transparent). Aspect ratios vary (1:1 for products, 16:9 for editorial, 372:232 for hero modules). Lazy-loading + responsive `srcset` with 1x/2x DPR variants is standard. Skeleton-placeholder uses `linear-gradient(#eee 70px, transparent 0)` with `aui-skeleton-pulse` keyframe.

## 9. Agent Prompt Guide

### Quick Color Reference
- Primary brand: Amazon Orange (`#ff9900`)
- Header band: Squid Ink (`#131921`)
- Sub-header: Squid Ink Light (`#232f3e`)
- Buy Now CTA bg: CTA Yellow (`#ffd814`)
- Buy Now CTA border: CTA Yellow Border (`#fcd200`)
- Add to Cart CTA: Cart Orange (`#ffa41c`)
- CTA text: near-black (`#0f1111`)
- Body text: near-black (`#0f1111`)
- Muted text: gray (`#565959`)
- Link default: link teal (`#007185`)
- Link hover: burnt orange (`#c7511f`)
- Sale / Lightning Deal: red (`#cc0c39`)
- Prime accent: prime blue (`#1a98ff`)
- Border hairline: light gray (`#d5d9d9`)
- Card / page bg: white (`#ffffff`)
- Secondary surface: cool gray (`#f0f2f2`)
- Focus ring: orange `0 0 0 2px #F90, 0 0 0 3px rgba(255,153,0,.5)`

### Example Component Prompts

**Hero / department-page banner**
> "Build a department hero on a white background. Headline at 36px Amazon Ember Modern Display weight 700, line-height 1.22, color #0F1111. Subtitle at 18px weight 400, color #565959. Yellow CTA button (#FFD814 bg, 1px solid #FCD200 border, 8px radius, 0 11px padding, height 33px, text #0F1111 13px Amazon Ember weight 400, shadow `0 2px 5px 0 rgba(213,217,217,.5)`). Hover background to #F7CA00."

**Product card**
> "Build a product card. White background, 1px solid #D5D9D9 border, 4px radius, 20px padding, shadow `0 2px 5px 0 rgba(213,217,217,.5)`. Title in 14px Amazon Ember weight 400 color #0F1111, max 2 lines. Star rating (golden #FF9900 stars) + review count in 12px weight 400 color #565959 #007185. Price block: dollar integer 14px weight 700 color #0F1111, cents superscript 12px weight 700, savings strikethrough 12px color #565959. Hover converts border to #C8F3FA and adds outline 3px solid #C8F3FA."

**Buy box (product detail right column)**
> "Build a sticky right-column buy box. White card #FFFFFF, 1px #D5D9D9 border, 4px radius, 20px padding. Stack price (24px weight 700 #0F1111), Prime badge (badge-prime: #1A98FF bg, white text, 11px weight 700, 4px 6px padding, 2px radius), 'Add to Cart' yellow-orange button (#FFA41C bg, #FF8F00 border, 8px radius), 'Buy Now' yellow button (#FFD814 bg, #FCD200 border, 8px radius). Both buttons 33px tall, 13px Amazon Ember weight 400 black text. Quantity stepper above CTAs."

**Top global navigation**
> "Build a 60px header bar with background #131921. Left: Amazon logo (#FFFFFF). Center: location flyout (icon + 'Deliver to' text in 11px weight 400 color #FFFFFF, location city in 14px weight 700). Search bar at 14px weight 400, white #FFFFFF input with #D5D9D9 hairline, joined to a yellow search button #FEBD69 with 8px outer radius. Right: language flyout, 'Hello, Sign in / Account & Lists' (caption #FFFFFF + body weight 700 #FFFFFF), Returns & Orders, Cart icon with item-count badge in #F08804. Hover any header zone shows a 1px hairline outline at 6px radius."

**Lightning deal flag**
> "Build a horizontal lightning-deal flag. Background `linear-gradient(to bottom,#cb0400,#a50200)`. Text 'Lightning Deal' in white 11px Amazon Ember weight 700. Add lightning-bolt SVG glyph in white. Padding 4px 6px, 2px radius, shadow `0 1px 2px 0 rgba(0,0,0,.1)`. Append a countdown timer ('Ends in 02:14:33') in 11px weight 700 white below the badge."

**Dark sub-navigation strip**
> "Build a 39px sub-header bar with background #232F3E (Squid Ink Light). Hamburger icon + 'All' label on left, then department links: 'Today's Deals', 'Customer Service', 'Registry', 'Gift Cards', 'Sell'. Each link is 14px Amazon Ember weight 400 white. Hover state shifts text to #C7511F burnt orange and adds 1px solid white outline at 2px radius around the link area. Active state keeps burnt-orange text."

### Iteration Guide
1. Brand color is **`#FF9900` orange** — but it lives mostly on the focus ring + logo + ratings, NOT on backgrounds. If you're filling a CTA with `#FF9900`, you're wrong — fill with `#FFD814` (yellow) or `#FFA41C` (cart orange) and reserve orange for the focus halo.
2. Buy Now (`#FFD814`) and Add to Cart (`#FFA41C`) MUST be different shades. Customers expect to see two stacked buttons in different colors — collapsing them to one yellow breaks the conversion pattern.
3. Always set price text to **weight 700**. Amazon's price-bold weight is non-negotiable; weight 400 prices read as marketing copy, not transactional.
4. Default link color is **teal `#007185`**, hover is **burnt-orange `#C7511F`**. Never use blue (`#0066c0`) for new link work — that's the legacy color, retained only on older modules.
5. Card radius is `4px`, button radius is `8px`, badge radius is `2px`. The hierarchy is intentional: smaller-element-smaller-radius keeps the eye reading the larger surfaces as primary.
6. The orange focus ring `0 0 0 2px #F90, 0 0 0 3px rgba(255,153,0,.5)` is the brand's strongest single signal — apply it to every focusable element. Replacing it with a generic blue ring breaks brand recognition.
7. Never use Amazon Ember weight 600. The cuts ship at 200/300/400/500/700 — weight 600 will fall through to a blurry browser-interpolated weight. Use 500 or 700.
8. Header band stays `#131921`. Do not lighten it to `#232F3E` (the sub-header) or darken it to pure black. The two-tone navy is the brand's chrome signature.

---
<!-- migrated from apps/design/src/data/designs/amazon/DESIGN.md -->