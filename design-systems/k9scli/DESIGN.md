# K9s - Manage Your Kubernetes Clusters In Style

> Category: Developer Tools
>
> K9s provides a terminal UI to interact with your Kubernetes clusters.

# K9s Design System

> "Kubernetes CLI to manage your clusters in style." K9s is a terminal-based UI; the marketing site is a Jekyll/GitHub-Pages page that mirrors the CLI's restraint — Helvetica Neue, hairline borders, generous whitespace, no shadows, and a single indigo-blue logo wordmark sitting against a near-pure-white canvas.

## 1. Visual Theme & Atmosphere

K9s' surface is **terminal-quiet documentation**. There is no hero gradient, no card elevation, no glass blur — the page is built around legibility for a developer who arrived from `brew install k9s` and wants to read prose, copy a YAML block, and leave. The dominant chrome is a 5-pixel dark-charcoal stripe (`#424242`) above the masthead and a single hairline (`#e8e8e8`) below it. Every other "container" is just a 3-pixel-radius rectangle of light blue-tinted code background (`#eef0ff`) wrapped in the same hairline.

The palette anchor is the **K9s indigo `#2d54f4`** — it appears precisely once at scale (the wordmark in `span.logo-text` sized at 5em, weight 900) and is then withheld from the body. Hyperlinks use a brighter neighbour, `#2390ff`, so the wordmark stays the heaviest blue moment on the page. A single divergent accent — **lime `#a7c51f`** — colours `h1.post-title` and only `h1.post-title`. It is the loudest pixel on any post page and the only place the design lets a colour disagree with the surrounding charcoal.

Typography is one family — **Helvetica Neue, Helvetica, Arial, sans-serif** — with weight 400 as the default for all six heading levels and weight 300 reserved for the `.site-title` chrome. Display moments override to weight `bolder` (`.logo-text`, `div.logo`). Body text is `#333333` on `#ffffff` at 16px / 1.5; the only italic is reserved for `blockquote` and the orange dashed `.note` callout. There is no OpenType feature beyond the inherited `font-feature-settings: "kern" 1` from `body`.

The single most distinctive choice is what is **absent**: zero `box-shadow` declarations on UI surfaces (the only shadow is a `drop-shadow(8px 8px 10px #373831)` on `img.pic` — a screenshot frame, not a UI element), zero rounded buttons, zero badges, zero glassmorphism. The system communicates depth exclusively through **hairline border + alternating row stripe**. That makes the lime `#a7c51f` headline and the indigo `#2d54f4` wordmark the only chromatic events the eye has to lock onto.

**Key Characteristics:**
- Single typeface across the whole surface — Helvetica Neue, Helvetica, Arial, sans-serif fallback
- Brand identity = indigo wordmark `#2d54f4` (logo-only); link UI uses lighter `#2390ff` so logo stays heaviest
- Lime `#a7c51f` is the only chromatic accent on body content (post titles only)
- Flat surfaces — `box-shadow: none` everywhere except a single `drop-shadow` on screenshots
- Hairline border `#e8e8e8` is the entire elevation system
- Maximum content width 900px with 30px gutters (15px on mobile)
- Code blocks are the dominant container — 3px radius, `#eef0ff` blue-tinted background
- No buttons, no inputs, no badges — interaction lives in raw `<a>` tags
- Footer inverts to dark `#333333` with white text — the only inverted band on the page
- Pygments syntax highlighter is the densest colour zone (twelve named token hues)

## 2. Color Palette & Roles

### Primary
- **K9s Indigo** (`#2d54f4`): `span.logo-text` fill, `a.site-logo:hover`. The wordmark colour and brand anchor — used sparingly so the eye locks on it as the brand event.

### Brand & Dark
- **Charcoal Stripe** (`#424242`): `.site-header { border-top: 5px solid #424242 }` and `.site-title` text. The lone dark architectural element above the masthead.
- **Footer Black** (`#333333`): `.site-footer { background: #333 }`. Inverted band beneath the page.
- **Body Ink** (`#333333`): `body { color: #333 }`. All non-link text falls back to this.
- **Drop-shadow Slate** (`#373831`): `img.pic { filter: drop-shadow(... #373831) }`. Warm slate reserved for screenshot framing.

### Accent Colors
- **K9s Lime** (`#a7c51f`): `h1.post-title { color }`. The single olive-lime moment on the page; appears on top-level post titles only.
- **Link Blue** (`#2390ff`): default `<a>` and visited `<a>`. Lighter than the brand indigo so it never competes with the wordmark.
- **Link Hover** (`#4c49ff`): `a:hover`. Shifts toward the brand indigo on interaction.
- **Email Cyan** (`#00afdc`): `a.email`, `span.green`, `code.language-dockerfile`. Cyan utility used for mail and Dockerfile syntax.

### Interactive
- Links default `#2390ff` → hover `#4c49ff` → visited `#2390ff` (no visited dimming).
- Site-logo link inverts: default `#333333` → hover `#2d54f4` (brand ink resolves to brand indigo on hover).
- Email links: default `#00afdc` → hover `blue` (resolved `#0000ff`).
- No `:focus` ring is declared anywhere — the design relies on the browser default.

### Neutral Scale
- **Display Charcoal** (`#424242`): masthead stripe + site title.
- **Body Ink** (`#333333`): paragraphs, prose, footer background, `.site-nav .page-link`.
- **Table Ink** (`#616161`): table cell text — softer than body to let table chrome breathe.
- **Muted Slate** (`#828282`): `blockquote`, `.post-meta`, `.footer-col-wrapper`, SVG icon fill.
- **Hairline Strong** (`#c9c9c9`): table-header bottom border — stronger divider where the header meets data.
- **Hairline Mid** (`#dedede`): table-header side border.
- **Hairline Soft** (`#e8e8e8`): every other border on the page (`.site-header`, `.site-footer`, `pre`, `code`, `table`, `table td`, mobile `.site-nav`).
- **Stripe Bg** (`#f7f7f7`): `table tr:nth-child(even)` zebra stripe.
- **Header Bg** (`#f0f0f0`): `table th` background.

### Surface & Borders
- **Surface White** (`#ffffff`): `body`, `.page-content`, `ul.post-list li`. The canvas.
- **Code Surface** (`#eef0ff`): `pre, code` background. A blue-tinted near-white that reads as "code zone" without the saturation of a brand colour.
- **Code Surface (Rouge)** (`#f5f5f5`): `.highlighter-rouge .highlight` background — a neutral whitesmoke fallback for Rouge-rendered blocks.
- **Subtle Top Rule** (`#3c3c3c`): `ul.post-list li { border-top }` — a thin warm divider between post-list rows.

### Shadow Colors
The surface intentionally has no UI shadows. The only shadow declared is `drop-shadow(8px 8px 10px #373831)` on `img.pic` — that warm-slate hue is reserved for screenshot framing and **must not** be reused on cards, buttons, or callouts.

### Code Highlight Palette (Pygments)
The densest chromatic zone. These are NOT part of the UI palette — they appear inside `pre.highlight` blocks only.
- String (`#dd1144`), Number (`#009999`), Comment (`#999988`), Function (`#990000`), Type (`#445588`), Symbol (`#990073`), Regex/Success (`#009926`), Variable (teal), Tag (navy), Error (`#a61717` on `#e3d2d2`), Diff-add (`#000` on `#ddffdd`), Diff-del (`#000` on `#ffdddd`).

### Color Philosophy
The palette is **mono-with-two-accents**. The indigo wordmark `#2d54f4` is the brand. The lime `#a7c51f` is the editorial. Everything else is a charcoal ramp from `#424242` to `#828282` to `#e8e8e8`. The `#2390ff` link colour is intentionally lighter than the wordmark so a reader's eye lands on the K9s logo first and on inline links second. Saturation is held below 60% on every UI hue (only the Pygments syntax token reds reach higher) — this is what fingerprint scoring labelled `color_saturation: very-low`.

## 3. Typography Rules

### Font Family
The entire surface uses one stack: **`"Helvetica Neue", Helvetica, Arial, sans-serif`**. There is no `@font-face` declaration — the system relies on the OS-installed Helvetica Neue (macOS, iOS) or its Helvetica/Arial fallback (Linux, Windows). For monospace, `pre`/`code` inherit the browser default (Menlo on macOS, Consolas on Windows). The only OpenType feature is `font-feature-settings: "kern" 1` inherited from `body`.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| display-hero | Helvetica Neue | 5em (~80px) | 900 (bolder) | 1 | -0.02em | — | `span.logo-text`, `div.logo` |
| display-large | Helvetica Neue | 42px (36px ≤800px) | 400 | 1 | -1px | — | `h1.post-title` (color `#a7c51f`) |
| section-heading | Helvetica Neue | 32px (28px ≤800px) | 400 | 1.5 | 0 | — | `.page-heading`, `.post-content h2` |
| subheading-large | Helvetica Neue | 28px | 400 | 1.5 | 0 | — | `.post-list-heading` |
| subheading | Helvetica Neue | 26px (22px ≤800px) | 300 | 54px (header) / 1.5 (body) | -1px | — | `.site-title`, `.post-content h3` |
| body-large | Helvetica Neue | 18px | 400 | 1.5 | -1px (blockquote only) | — | `blockquote`, `.footer-heading`, h4 mobile |
| body | Helvetica Neue | 16px | 400 | 1.5 | 0 | kern | `body` baseline |
| body-small | Helvetica Neue | 15px | 400 | 1.5 | 0 | — | `.footer-col-wrapper`, `pre`, `code` |
| link | Helvetica Neue | 16px (inherits) | 400 | 1.5 | 0 | — | `a { color: #2390ff }` |
| caption | Helvetica Neue | 14px | 400 | 1.5 | 0 | — | `figcaption`, `.post-meta` |
| code-body | Menlo / monospace | 15px | 400 | 1.5 | 0 | — | `pre`, with `padding: 8px 12px` |
| code-inline | Menlo / monospace | 15px | 400 | 1.5 | 0 | — | `code`, with `padding: 1px 5px` |
| cite | Helvetica Neue | 2em | 400 | 1.5 | 0 | — | `.cite` italic |
| site-title-link | Helvetica Neue | 2.5em | 400 | 1.5 | -1px | — | `a.site-title` (white in footer) |
| post-link | Helvetica Neue | 1.2em | 400 | 1.5 | 0 | — | `.post-link` |

### Principles
- Default **all six heading levels to weight 400** (`h1,h2,h3,h4,h5,h6 { font-weight: 400 }`) — K9s never uses 600 or 700 for content headings; weight rises to 900 only on the display logotype.
- The **`.site-title` is the only weight-300 element** — light-weight reserved for chrome, not for content.
- Tracking is **negative on display sizes** (`-1px` on `.post-title`, `.site-title`, `blockquote`) and **zero on body sizes** — there is no positive letter-spacing anywhere.
- Italic appears in two places only: `blockquote` and `.note` callout. Italic is editorial, not stylistic.
- Line-height collapses to `1` on `.post-title` (display) and stays at `1.5` everywhere else, including code blocks.
- Mobile downscales h1-h4 by ~6px (`42→36`, `32→28`, `26→22`, `20→18`) — a single global step, not a fluid clamp.

## 4. Components

This is a content-focused documentation surface. The CSS declares **no `<button>`, no `<input>`, no `.badge` selectors**. Interaction is carried by raw anchor tags. The "container" repertoire is `pre`, `code`, `table`, `blockquote`, and a single `div.note` callout.

### Buttons

The source has **no button selector**. The atoms below are SYNTHESIZED for downstream tooling — they are not extracted. If you ship a button on this brand, follow the link colour system, the 5px radius from the mobile nav, and the 8px 12px padding from `pre`.

**Primary (synthesized)** (`button-primary`)
- Background: `#2d54f4` (K9s Indigo — wordmark colour)
- Text: `#ffffff`
- Border: `#2d54f4`
- Padding: 8px 12px
- Radius: 5px
- Font: 16px Helvetica Neue weight 400
- Hover: `#4c49ff` (link-hover blue)
- Use: a single dominant CTA per page if needed; this is NOT a native K9s pattern.

**Secondary (synthesized)** (`button-secondary`)
- Background: `transparent`
- Text: `#333333`
- Border: `1px solid #e8e8e8` (the universal hairline)
- Padding: 8px 12px
- Radius: 5px
- Font: 16px Helvetica Neue weight 400
- Hover: `#f7f7f7` background (the table-stripe tone)
- Use: defer to anchor tags. Only synthesize a button if there is no semantic alternative.

### Cards & Containers

The source has **no `.card` class**. The closest container atom is the `pre` block — a 3px-radius hairline rectangle on the `#eef0ff` blue-tint surface.

**Card (synthesized)** (`card`)
- Background: `#ffffff`
- Border: `1px solid #e8e8e8`
- Radius: 3px (matches `pre, code`)
- Shadow: `none` (the system is shadow-free)
- Padding: 8px 12px
- Use: derive any "card" treatment from the `pre`/`code` primitive, not from a button-shadow stack.

**Code Block** (`code-block`)
- Background: `#eef0ff` (the iconic blue-tinted code surface)
- Text: `#20b2aa` (lightseagreen — the inline `code` text colour override)
- Border: `1px solid #e8e8e8`
- Radius: 3px
- Padding: 8px 12px
- Font: 15px Menlo / Consolas / monospace
- Overflow: scroll-x

**Code Inline** (`code-inline`)
- Background: `#eef0ff` (with `whitesmoke` Rouge fallback)
- Text: `#20b2aa` (lightseagreen)
- Border: `1px solid #e8e8e8`
- Radius: 3px
- Padding: 1px 5px (tight horizontal, near-zero vertical)

**Blockquote** (`blockquote`)
- Background: transparent
- Text: `#828282` (muted slate)
- Border-left: 4px solid `#e8e8e8`
- Padding-left: 15px
- Font: 18px Helvetica Neue italic, letter-spacing -1px
- Use: pull-quotes and editorial asides only.

### Tables

Tables are the dominant data container.

**Table Default** (`table-default`) — body text `#616161`, surrounding border `1px solid #e8e8e8`, full-width, left-aligned, `padding: 10px 15px` per cell.

**Table Header** (`table-header`) — background `#f0f0f0`, side border `#dedede`, bottom border `#c9c9c9` (stronger to separate header from body), text `#616161`.

**Table Row Stripe** (`table-row-stripe`) — `tr:nth-child(even)` background `#f7f7f7`, otherwise inherits white.

### Inputs & Forms

The source declares **no `<input>`, `<textarea>`, `<select>`, or `<form>` selectors**. This is a marketing/docs surface, not an application. If your context requires a form on this brand, derive: hairline `#e8e8e8`, radius `5px` (mobile-nav radius), padding `8px 12px` (pre block), focus border `#2390ff` (link colour), text `#333333`, background `#ffffff`. Do not invent a brand-specific input style that contradicts the flat-with-border archetype.

### Badges / Tags / Pills

The source defines **no badges, tags, or pills**. The flat-with-border archetype rejects pill-shaped UI. If you need a badge, use a `code-inline` treatment — `#eef0ff` background, 3px radius, 1px 5px padding, monospace.

### Navigation

**Site Header / Top Nav** (`nav-header`)
- Background: `#ffffff`
- Border-top: `5px solid #424242` (the architectural charcoal stripe)
- Border-bottom: `1px solid #e8e8e8`
- Min-height: 55.95px
- Site title: 26px weight 300, color `#424242`, line-height 54px, letter-spacing -1px, float-left.
- Page links: `color: #333`, `line-height: 1.5`, `margin-right: 20px` between siblings, float-right.

**Mobile Nav (≤600px)** — collapses into a hamburger `<label>`. Trigger 36×36px, opens absolutely positioned panel with `border: 1px solid #e8e8e8`, `border-radius: 5px`, right-aligned text. Each link becomes a stacked `padding: 5px 10px` row.

### Site Footer

- Background: `#333333` (the only inverted band on the page)
- Text: white via `a.site-title { color: white }` and inherited.
- Padding: 30px 0
- Three columns at desktop (35% / 20% / 45%), collapsing to 50/50 (≤800px) then full-width (≤600px).
- Centred `text-align` overrides the column floats.

### Decorative Elements

**Note Callout** (`div.note`)
- Border: `1px dashed orange` (`#ffa500`)
- Color: `orange`
- Text-align: center
- Padding: 5px 0
- Margin: 1px 1px 3px 1px
- Font-style: italic
- Use: warning / heads-up boxes inside docs. The orange dashed treatment is the **only** non-charcoal UI border on the entire page — it is unmistakably a callout signal, not a styling choice.

**Image Frame** (`img.pic`)
- Radius: 10px
- Filter: `drop-shadow(8px 8px 10px #373831)` — the only shadow on the surface, used to lift screenshots off the page.

**Logo Wordmark** (`span.logo-text`, `div.logo`)
- Size: 5em (display-hero)
- Weight: 900 (`bolder`)
- Color: `#2d54f4` (K9s Indigo) on `span.logo-text`, `#333333` on `div.logo`
- Use sparingly — once per page maximum.

## 5. Layout Principles

### Spacing System
Base unit is approximately 5px. Observed scale: `5, 10, 15, 20, 30`. Page-level vertical rhythm is `15px` for paragraph-bottom and `30px` for section-bottom (`.post-content`, `.post-header`, `.post-list > li`).

- 5px — `.site-nav .page-link` vertical padding (mobile)
- 10px — `.language-shell { margin-left }`, between table-cell padding axes
- 15px — mobile gutter, paragraph-bottom (h1-h6, p, blockquote, pre, ul, ol, dl, figure, .highlight), `.footer-heading` margin-bottom
- 20px — `.site-nav .page-link` margin-right, `.logo` margin-top, `.contact-list li` margin-top
- 30px — desktop gutter (`.wrapper { padding: 0 30px }`), section bottom margin (`.post-list > li`, `.post-content`, `.post-header`, `table`), list left-indent (`ul, ol { margin-left: 30px }`), `.page-content` vertical padding

Padding compounds: `.site-nav .page-link` is `5px 10px`, table cells are `10px 15px`, `pre` is `8px 12px`, `code` is `1px 5px`, `.note` is `5px 0`.

### Grid & Container
- **Max content width: 900px** with 30px horizontal gutters (`max-width: calc(900px - (30px * 2))`).
- Mobile (≤800px) compresses to `calc(900px - (30px))` with 15px gutters.
- The footer uses a 35% / 20% / 45% three-column float at desktop, 50% / 50% / 100% at ≤800px, single column at ≤600px.
- No CSS Grid. Layout is **floats + flexbox on `body`** (`display: flex; min-height: 100vh; flex-direction: column`).

### Whitespace Philosophy
The fingerprint scored `spacing_density: very-roomy`. K9s leans on **vertical whitespace as breathing room** — every block-level element ships with `margin-bottom: 15px`, every list-item with `margin-bottom: 30px`. There is no attempt to pack content density. The 900px max-width is unusually narrow for a 2025 site (most marketing pages are 1200-1280px); K9s holds the line at 900px because the content is line-prose docs, and 900px gives a comfortable 65-75 character measure at 16px Helvetica.

The footer `padding: 30px 0` and the `.page-content { padding: 30px 0 }` create a consistent 30px gutter between architectural bands. The `.site-header` inverts this — it has zero internal padding (`padding: 0px 0px`) and relies on the `5px` charcoal stripe + `min-height: 55.95px` to size itself.

### Border Radius Scale
- `0px` — default (most surfaces, tables, headers, footer, body)
- `3px` — `pre`, `code` (the iconic code-block radius)
- `5px` — mobile `.site-nav` panel
- `10px` — `img.pic` (screenshot framing only)

There is no `9999px` or `full` radius in the source — the brand has no pill shapes. The `full` slot in the YAML is emitted as a required convenience (`9999px`) but is unused.

## 6. Depth & Elevation

The K9s surface is deliberately flat. The fingerprint scored `shadow_intensity: none, surface_treatment: flat-with-border`. Depth is communicated through **border + alternating background**, not z-axis stacking.

| Level | Treatment | Use |
| --- | --- | --- |
| Flat | `box-shadow: none`, `background: #ffffff`, no border | The page canvas |
| Hairline (Soft) | `1px solid #e8e8e8` | The universal divider — `.site-header` bottom, `.site-footer` top, `pre`, `code`, `table`, `td`, mobile `.site-nav` |
| Hairline (Mid) | `1px solid #dedede` | Table-header side borders |
| Hairline (Strong) | `1px solid #c9c9c9` | Table-header bottom (only place a stronger hairline appears on the page) |
| Architectural Stripe | `5px solid #424242` (top), `1px #3c3c3c` (post-list rows) | The 5px charcoal bar above `.site-header` is the single boldest divider; `ul.post-list li { border-top: 1px #3c3c3c solid }` is the soft warm rule between posts |
| Inverted Band | `background: #333333` | The footer is the only inverted surface |
| Screenshot Lift | `drop-shadow(8px 8px 10px #373831)` on `img.pic` only | Reserved for product screenshots — NOT a UI elevation |
| Ring (focus) | (browser default) | The CSS declares no custom `:focus` ring — focus state is whatever the user agent provides |

### Shadow Philosophy
**The system is intentionally low-elevation. Depth is communicated via border + surface contrast, not shadow.** The only shadow on the entire page is a warm-slate `drop-shadow` reserved for product screenshots — and that hue (`#373831`) is **off-brand for UI use**. Don't reuse it on cards or buttons. K9s' visual hierarchy is built from a 3-step border ramp (`#e8e8e8` → `#dedede` → `#c9c9c9`) plus the alternating row stripe `#f7f7f7`. That is the entire elevation system.

## 7. Do's and Don'ts

### Do's
- ✅ Use Helvetica Neue weight 400 for every heading level — K9s never goes to 600 or 700 for content
- ✅ Use weight 900 (`bolder`) only for the K9s wordmark at 5em — that is the brand's loudest typographic moment
- ✅ Apply -1px letter-spacing to display sizes (`h1.post-title`, `.site-title`, `blockquote`); leave body at 0
- ✅ Use `#2d54f4` indigo ONLY for the wordmark and the `a.site-logo:hover` state
- ✅ Use `#2390ff` (lighter blue) for body links — the lighter shade keeps the wordmark heaviest
- ✅ Reserve lime `#a7c51f` for `h1.post-title` exclusively — that is its only sanctioned role
- ✅ Use `#eef0ff` blue-tinted background for ALL code blocks — both `pre` and inline `code`
- ✅ Use the `1px solid #e8e8e8` hairline as the universal divider for headers, footers, code, tables
- ✅ Cap content width at 900px with 30px gutters — the brand's reading measure is intentionally narrow
- ✅ Use the orange-dashed `div.note` callout for warnings — it is the only non-charcoal UI border allowed
- ✅ Invert to `#333333` background only in the footer band

### Don'ts
- ❌ Don't use weight 600 or 700 on Helvetica Neue headings — K9s defaults all six heading levels to weight 400
- ❌ Don't apply `box-shadow` to cards, buttons, or callouts — the system is `box-shadow: none` everywhere except `img.pic`
- ❌ Don't reuse the `#373831` warm-slate drop-shadow hue for UI elevation — that hex is reserved for screenshot framing
- ❌ Don't use `#2d54f4` for body links — that's the wordmark colour; body links use `#2390ff` so the logo stays the heaviest blue
- ❌ Don't introduce a third blue — the page already runs `#2d54f4` (logo), `#2390ff` (link), `#4c49ff` (link-hover). A fourth is over-saturation
- ❌ Don't apply lime `#a7c51f` to anything except `h1.post-title` — it is a single-use editorial accent
- ❌ Don't use border-radius greater than 10px on any UI surface — the brand's max-radius is 10px (screenshot frame); UI sits at 3-5px
- ❌ Don't introduce backdrop-blur, glassmorphism, or any frosted-surface effect — the visual language is solid hairline-bordered rectangles
- ❌ Don't use positive letter-spacing at any size — every tracked element on the page is at -1px or 0
- ❌ Don't introduce pill-shaped buttons or badges — the flat-with-border archetype rejects `border-radius: 9999px` on UI
- ❌ Don't widen the content column past 900px — the 65-75 character reading measure is part of the brand voice
- ❌ Don't replace Helvetica Neue with a bespoke typeface — the brand has no `@font-face`; OS fallback IS the brand voice
- ❌ Don't add a hover background to anchor tags — `a:hover` on K9s changes `color` only, never `background`
- ❌ Don't use the orange-dashed border treatment for anything except the `div.note` callout — it is a warning signal, not a decorative frame

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
| --- | --- | --- |
| Mobile | ≤600px | `.site-nav` collapses to absolute-positioned 36×36 hamburger; nav links stack vertically with `padding: 5px 10px`; `.footer-col` becomes 100% (no float) |
| Tablet | ≤800px | Wrapper gutter compresses from 30px → 15px; h1.post-title 42px → 36px; h2 32px → 28px; h3 26px → 22px; h4 20px → 18px; footer cols become 50/50 (col-1, col-2) and 100% (col-3) |
| Desktop | >800px | Default — 900px wrapper, 30px gutters, three-column footer (35/20/45) |

### Touch Targets
- Mobile menu trigger: 36×36px (`.site-nav label[for="nav-trigger"]`)
- Mobile nav links: `padding: 5px 10px` per link, stacked block-level — the click area depends on text length
- The page declares no minimum touch target — desktop conventions inherited

### Collapsing Strategy
Three things happen between desktop and mobile:
1. **Typography downscales by ~6px on h1-h4** at the 800px breakpoint (a single global step, not fluid).
2. **Wrapper gutter halves** from 30px to 15px at 800px.
3. **Navigation collapses** to a hamburger label-input pattern at 600px (no JavaScript — pure CSS `:checked` toggle).

The footer collapses in two steps: 35/20/45 → 50/50/100 at 800px → 100/100/100 at 600px.

### Image Behavior
- `img { max-width: 100%; vertical-align: middle }` — every image scales down with its container.
- `figure > img { display: block }` ensures captions sit beneath, not beside.
- `img.pic` keeps its 10px radius and `drop-shadow(8px 8px 10px #373831)` filter on all viewports — the screenshot frame survives the breakpoint.
- `img.head` is fixed at `height: 128px; width: auto` — the masthead logo image keeps a hard pixel size.
- `img.section` is fixed at `height: 32px; width: auto` — section-divider icons.

## 9. Agent Prompt Guide

### Quick Color Reference
- Brand wordmark: K9s Indigo (`#2d54f4`)
- Body link: Link Blue (`#2390ff`)
- Link hover: Hover Blue (`#4c49ff`)
- Visited link: Link Blue (`#2390ff`) — no dimming
- Hero post-title: K9s Lime (`#a7c51f`)
- Heading + body text: Body Ink (`#333333`)
- Site title chrome: Charcoal (`#424242`)
- Muted / blockquote / meta text: Slate (`#828282`)
- Hairline border (universal): Soft Hairline (`#e8e8e8`)
- Architectural stripe: Charcoal (`#424242`) at 5px height
- Page surface: White (`#ffffff`)
- Code-block surface: Code Mist (`#eef0ff`)
- Code text: Lightseagreen (`#20b2aa`)
- Footer band: Footer Black (`#333333`)
- Note-callout border + text: Orange (`#ffa500`) dashed
- Email link: Cyan (`#00afdc`)

### Example Component Prompts

> **Hero / Masthead.** Build a top band 56px min-height with `border-top: 5px solid #424242` and `border-bottom: 1px solid #e8e8e8` on a white background. Place the wordmark "K9s" left-aligned at 26px Helvetica Neue weight 300, color `#424242`, letter-spacing -1px, line-height 54px. Right-align nav links at 16px weight 400, color `#333333`, with 20px right-margin between siblings.

> **Post Title.** Render an h1 at 42px Helvetica Neue weight 400, line-height 1, letter-spacing -1px, color `#a7c51f` (K9s Lime). On viewports ≤800px, drop the size to 36px. No underline, no background. This is the only place lime appears on the page.

> **Code Block.** Build a `<pre>` at `padding: 8px 12px`, `border: 1px solid #e8e8e8`, `border-radius: 3px`, `background: #eef0ff`, `font: 15px Menlo, Consolas, monospace`, color `#20b2aa` (lightseagreen). Allow horizontal overflow scroll. Inline `<code>` uses the same colours but `padding: 1px 5px`.

> **Data Table.** Build a full-width table with `color: #616161`, `border: 1px solid #e8e8e8`, `border-collapse: collapse`. Each `th` gets `background: #f0f0f0`, side border `1px solid #dedede`, bottom border `1px solid #c9c9c9`. Each `td` gets `border: 1px solid #e8e8e8`. Even rows get `background: #f7f7f7`. All cells `padding: 10px 15px`, text-align left.

> **Note Callout.** Wrap the warning text in `<div class="note">` styled `color: #ffa500`, `border: 1px dashed #ffa500`, `text-align: center`, `padding: 5px 0`, `margin: 1px 1px 3px 1px`, `font-style: italic`. This is the ONLY orange element on the page — it signals warning, not decoration.

> **Inverted Footer.** Build a centered footer band on `background: #333333`, `color: #ffffff`, `padding: 30px 0`, `text-align: center`. Title "K9s" links at 2.5em Helvetica Neue, color white, with 10px top-margin. No border. Footer is the single inverted band on the surface.

> **Body Link.** Render `<a>` with `color: #2390ff`, no underline, `text-decoration: none`. Hover shifts `color` to `#4c49ff` and adds `text-decoration: underline`. Visited stays `#2390ff` — no dimming. Email links (`a.email`) use `#00afdc` instead.

> **Blockquote.** Build a left-rule callout: `border-left: 4px solid #e8e8e8`, `padding-left: 15px`, `font: italic 18px Helvetica Neue weight 400`, `letter-spacing: -1px`, `color: #828282`. No background, no other borders.

> **Synthesized CTA Button (use sparingly — not native).** Build a button on `background: #2d54f4`, color `#ffffff`, `padding: 8px 12px`, `border-radius: 5px`, `font: 16px Helvetica Neue weight 400`, no shadow. Hover background `#4c49ff`. This is a SYNTHESIZED atom — the K9s site has no native buttons, so use only when the context absolutely requires one.

### Iteration Guide
1. **Pick weight 400 every time you reach for a heading.** K9s defaults all six heading levels to weight 400. Resist the urge to bump h1 to 700 — it will read off-brand instantly.
2. **Lime `#a7c51f` is reserved for `h1.post-title` only.** If you find yourself using it on a button, an icon, or a badge, you are off the system. Drop it.
3. **The blue ladder is fixed: `#2d54f4` (logo) → `#2390ff` (link) → `#4c49ff` (hover).** Do not introduce a fourth shade. Do not use `#2d54f4` on links — the wordmark must stay the heaviest blue.
4. **Every divider on the page is `1px solid #e8e8e8` unless it is a table-header bottom (`#c9c9c9`) or the architectural top stripe (`5px #424242`).** When in doubt, reach for `#e8e8e8` first.
5. **The radius scale is 0 / 3 / 5 / 10.** 0 for tables and architectural bands; 3 for code; 5 for the mobile nav; 10 for screenshots. Never round above 10px.
6. **Shadows are forbidden on UI.** The only shadow on the page is on `img.pic` (screenshot framing) and uses `#373831` — a colour that has no other role. Don't reuse it.
7. **Code surface is `#eef0ff`, code text is `#20b2aa` (lightseagreen).** Both `pre` and inline `code` share the same surface — the only difference is padding (`8px 12px` vs `1px 5px`).
8. **The page caps at 900px.** Do not widen the content column. The narrow reading measure IS the brand.
9. **Footer is the only inverted band.** `background: #333333`, white text, centred. Do not invert mid-page sections.
10. **No buttons, no inputs, no badges in the source.** If you need to ship one, follow the synthesized atoms above and document the deviation — don't pretend the brand has a button system.

---
<!-- migrated from apps/design/src/data/designs/k9scli/DESIGN.md -->