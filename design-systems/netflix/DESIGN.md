# Netflix

> Category: Media
>
> Cinematic Streaming · Red-on-Black Conversion. Watch Netflix movies & TV shows online or stream right to your smart TV, game console, PC, Mac, mobile, tablet and more.

## Palette

- **primary:** `#e00000`
- **secondary:** `#161d52`
- **tertiary:** `#482566`
- **neutral:** `#a9a9a9`
- **surface:** `#000000`
- **text:** `#ffffff`
- **text-muted:** `#a9a9a9`
- **border:** `#461518`
- **error:** `#e00000`
- **success:** `#2bb871`

## 1. Visual Theme & Atmosphere

Netflix's design language is rooted in cinema and streaming intimacy. The visual system employs a predominantly dark, cinematic backdrop—pure black with carefully controlled red accents—to create an immersive, distraction-free environment for content discovery. This is not minimalism for its own sake; it's a deliberate choice to position video content as the hero, with the interface receding to support that focus.

The typography strategy mirrors this philosophy. Netflix Sans, Netflix's proprietary typeface, is engineered for clarity at small sizes on screens and for visual authority at display scales. The variable weight system (100 through 900) enables precise tonal control: light weights for captions and secondary information, bold weights for primary CTAs and section headers. There is no italic style—Netflix's typography relies on weight and spacing for emphasis.

Color saturation is deliberately very low. Rather than a full palette, Netflix uses black, white, and a single, iconic red (`#e00000`). This red is not decorative; it's the brand's primary signal—appearing on the logo, hero sections, and primary CTAs. Secondary elements use carefully calibrated grays and dark accents to maintain visual hierarchy without competing for attention.

Shadows are present but not whimsical. Depth is communicated through layered opacity and elevation—modals and alerts use a distinctive shadow signature (`0 0.25rem 0.5rem 0 rgba(0,0,0,0.8)`) that signals an interruption in the linear content flow. Borders are minimal; focus is maintained through outline rings and color shift on hover.

**Key Characteristics:**
- **Cinematic clarity:** Pure black surface with selective red and white accents
- **Variable typography:** Netflix Sans at 100–900 weights, no italics
- **Immersive focus:** Interface recedes; content dominates
- **Minimal saturation:** Three-color palette (black, white, red) with gray support
- **Precise shadows:** Depth through opacity and layered elevation, not diffuse blur
- **Attention through contrast:** Focus rings and color shift replace decorative effects
- **Dark-first design:** All tokens and breakpoints assume dark mode as default
- **Brand through restraint:** Red is scarce and sacred; overuse dilutes brand impact

## 2. Color Palette & Roles

### Primary
- **Netflix Red** (`#e00000`): The brand identity color. Appears on logo, hero sections, primary CTAs ("Get Started", "Sign In"). Used sparingly across the UI to anchor brand presence. Most recognizable signal in streaming.

### Surface & Background
- **Deep Black** (`#000000`): Primary background for content immersion. Appears in hero sections, page body, and modal overlays. Chosen over `#111` or `#1a1a1a` for maximum contrast with white text.
- **Card Surface** (`#1a1a1a`): Secondary background for contained elements (cards, input fields, panels). Provides subtle visual separation from the primary black while maintaining cinematic mood.

### Text & Typography
- **Pure White** (`#ffffff`): Default text on dark surfaces. 100% opacity for headings and primary text.
- **Muted White** (`rgba(255,255,255,0.7)`): Secondary text and supporting labels. The 70% opacity is Netflix's canonical secondary text opacity.
- **Gray** (`#a9a9a9`): Tertiary text, disabled states, helper text. Used 32 times in the detected tokenset—most frequent gray token.

### Accents & Interactive
- **Dark Navy** (`#161d52`): Decorative accent in gradients and footer sections. Used to echo the navy of selected content categories.
- **Purple Accent** (`#482566`): Variant accent for hover states and alternating sections.
- **Dark Red Border** (`#461518`): Subtle border accent for form fields and dividers. Darker than primary red, maintaining visual hierarchy.

### Semantic
- **Success Green** (`#2bb871`): Positive signals (content available, download complete). Sourced from detected `rgb(43,184,113)`.
- **Error Red** (`#e00000`): Same as primary—Netflix uses brand red for both brand presence and error/alert states. Context and messaging distinguish intent.

### Color Philosophy
Netflix's palette is a masterclass in constraint. By limiting the active palette to black, white, and red, every use of color becomes a statement. This is not economical design; it's focused design. The red is Netflix. When a viewer sees that red, they think Netflix before they think "action required" or "warning."

The secondary accent palette (navy, purple, green) is deployed strategically—in gradient overlays, section transitions, and category badging—but never competes with red for cognitive load. Grays are ranged across opacity rather than multiple hex values, reducing the token surface while maintaining tonal depth.

The dark-first approach is non-negotiable. Netflix's UI assumes the user is in a darkened room with a glowing screen. High contrast (white on black) ensures legibility under poor ambient light. Opacity-based grays provide the range needed for hierarchy without adding new hues.

## 3. Typography Rules

### Font Family
**Primary typeface:** Netflix Sans Variable (100–900 weights, normal style only). Variable OpenType capabilities allow single-file optimization across all weights and widths. No italic; emphasis achieved through weight shift and letterspacing adjustment.

**Script support:** Localized variants (`Netflix Sans JA`, `GraphikTH`, `NKufi`) are loaded for Japanese, Thai, and Arabic respectively, preserving script-appropriate metrics and glyph design.

**Fallback chain:** `Netflix Sans Variable, Helvetica Neue, Segoe UI, Roboto, Ubuntu, sans-serif`

**Monospace:** `monospace` (unspecified serif/sans). Used only in code blocks and data tables; Netflix's UI text is universally sans-serif.

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Features | Notes |
|------|------|------|--------|-------------|---|---|---|
| display-hero | Netflix Sans Variable | 2.5rem (40px) | 700 | 1.15 | -0.02em | — | Hero headlines, first impression |
| display-large | Netflix Sans Variable | 2rem (32px) | 400 | 1.2 | 0em | — | Section transitions, page introductions |
| section-heading | Netflix Sans Variable | 1.75rem (28px) | 600 | 1.25 | -0.01em | — | Major section headers |
| subheading-large | Netflix Sans Variable | 1.375rem (22px) | 500 | 1.3 | 0em | — | Subsection headers, card titles |
| subheading | Netflix Sans Variable | 1.125rem (18px) | 500 | 1.35 | 0em | — | Medium-weight subheadings |
| body-large | Netflix Sans Variable | 1.0625rem (17px) | 400 | 1.5 | 0.01em | — | Lead paragraphs, introduction text |
| body | Netflix Sans Variable | 1rem (16px) | 400 | 1.5 | 0.01em | — | Default body text, primary reading flow |
| body-small | Netflix Sans Variable | 0.875rem (14px) | 400 | 1.4 | 0.01em | — | Secondary body, descriptions |
| button | Netflix Sans Variable | 1rem (16px) | 600 | 1.2 | 0.01em | — | Button text, primary CTAs |
| button-small | Netflix Sans Variable | 0.875rem (14px) | 600 | 1.2 | 0.01em | — | Small button text, secondary CTAs |
| link | Netflix Sans Variable | 1rem (16px) | 500 | 1.5 | 0.01em | — | Inline links, footer navigation |
| caption | Netflix Sans Variable | 0.8125rem (13px) | 400 | 1.35 | 0.01em | — | Captions, metadata, timestamps |
| caption-small | Netflix Sans Variable | 0.75rem (12px) | 400 | 1.3 | 0.01em | — | Micro captions, helper text |

### Principles
- **Weight as personality:** Light (100–300) conveys approachability; bold (600–700) conveys action. Netflix rarely uses weight 400 for emphasis—weight shift is the signal.
- **Tight leading at display sizes:** 1.15 line height at 2.5rem creates visual impact; content below tightens line heights as sizes decrease to maintain reading rhythm.
- **Spacing adjusts with size:** Larger text uses negative letter-spacing to tighten; smaller text uses positive spacing to maintain legibility.
- **No italic fallback:** If Netflix Sans fails to load, system fonts render upright. Italicized fallback is avoided; weight shift on sans-serif replacement is clearer than pseudo-italic synthesis.
- **Monospace is rare:** Netflix's UI is typographically coherent; code and data tables are exceptions, not defaults.

## 4. Components

### Buttons

**Primary Red** (`button-primary`)
- Background: `#e00000`
- Text: `#ffffff`
- Border: `#e00000`
- Padding: 12px 32px
- Radius: 0px (square, no rounding)
- Font: 1rem Netflix Sans Variable weight 600
- Hover: Background shifts to `#b80000` (darker red)
- Use: Primary CTAs ("Get Started", "Sign In", "Watch Now")

**Primary Hover** (`button-primary-hover`)
- Background: `#b80000`
- Text: `#ffffff`
- Border: `#b80000`
- Padding: 12px 32px
- Radius: 0px
- Use: Explicit hover state when source declares one

**Secondary Outlined** (`button-secondary`)
- Background: `transparent`
- Text: `#ffffff`
- Border: `#ffffff`
- Padding: 12px 32px
- Radius: 0px
- Font: 1rem Netflix Sans Variable weight 600
- Hover: Background shifts to `rgba(255,255,255,0.1)` (white glow)
- Use: Secondary actions ("Learn More", "Cancel")

**Ghost** (`button-ghost`)
- Background: `transparent`
- Text: `#a9a9a9` (gray)
- Border: `transparent`
- Padding: 8px 16px
- Radius: 0px
- Font: 1rem Netflix Sans Variable weight 400
- Use: Tertiary actions, inline links, low-emphasis CTAs

### Cards & Containers

**Card Default** (`card`)
- Background: `#1a1a1a`
- Border: `#461518` (dark red, 1px)
- Radius: 8px
- Shadow: `0 0.25rem 0.5rem 0 rgba(0,0,0,0.8)` (cinematic shadow)
- Padding: 16px
- Use: Content cards, media tiles, modal windows

### Inputs & Forms

**Text Input** (`input-text`)
- Background: `#1a1a1a`
- Text: `#ffffff`
- Border: `#461518` (dark red, 1px)
- Radius: 4px
- Padding: 12px (horizontal) × 12px (vertical)
- Font: 1rem Netflix Sans Variable weight 400
- Focus Border: `#e00000` (primary red—brand signal on focus)
- Use: Email fields, search boxes, text entry

### Badges & Tags

**Badge Default** (`badge-default`)
- Background: `#e00000`
- Text: `#ffffff`
- Border: `#e00000`
- Padding: 4px 8px
- Radius: 4px
- Font: 0.75rem Netflix Sans Variable weight 600
- Use: Status labels, content ratings, feature flags ("New", "Top 10")

### Navigation

**Header Navigation** (`nav-header`)
- Background: `rgba(0,0,0,0.9)` (90% opaque black; allows slight transparency for backdrop blur effect when applied)
- Text: `#ffffff`
- Border Bottom: `#461518` (dark red divider)
- Height: 60px (fixed or sticky)
- Use: Top navigation bar, global header

### Decorative Elements
Netflix's UI avoids decorative borders, gradients, and motifs. The primary decorative element is the **background image** in hero sections (full-bleed, cinematic images with a dark overlay gradient to ensure text legibility). Dividers are minimal—`#461518` dark red lines separate major sections, but are not overused.

## 5. Layout Principles

### Spacing System
**Base unit:** 4px (quarter-step from typical 8px systems; Netflix uses finer granularity for micro-spacing).

**Scale:**
- xs: 4px
- sm: 8px
- md: 16px
- lg: 24px
- xl: 32px

Netflix applies these units consistently across padding, margins, and gaps. Larger layouts (hero sections, multi-column grids) respect visual rhythm by using multiples (48px = 12×4px, 64px = 16×4px).

### Grid & Container
**Max width:** 1280px (large desktop). Content centers on page; sidebars and secondary content reflow below 1024px breakpoint.

**Hero pattern:** Full-width, full-height (or viewport-height) image with dark overlay (gradient `rgba(0,0,0, 0.4)` to `rgba(0,0,0, 0.8)`) to ensure white text legibility. CTA button (primary red) floats at bottom-left or center.

**Multi-column patterns:** 
- Desktop (1280px+): 3–4 columns for content grids
- Tablet (768–1023px): 2 columns
- Mobile (< 768px): 1 column (full-width cards)

### Whitespace Philosophy
Netflix uses whitespace as structure, not decoration. Large breathing room (lg, xl spacing) between sections creates visual separation and invites focused attention. Within sections, tighter spacing (md, sm) maintains content density without clutter.

Vertical rhythm is carefully maintained: heading + body text + spacing + next section follows predictable pacing. This predictability is intentional—it lowers cognitive load and supports scanning.

### Border Radius Scale

| Radius | Semantic Role | Use |
|--------|---|---|
| 0px | Sharp, cinematic | Buttons, most components |
| 0.125rem (2px) | Link hover state | Focus rings, micro interactions |
| 4px | Form controls | Input fields, small containers |
| 8px | Cards | Content cards, modals, panels |
| 1rem (16px) | Large containers | Full-screen modals, sidebars |
| 9999px | Pill shape | Rarely used; reserved for toggle switches and avatar images |

Netflix's default is **square** (0px). Rounded corners appear only where interaction is central to the interface (form fields, large containers).

## 6. Depth & Elevation

| Level | Treatment | Use |
|---|---|---|
| Flat | No shadow, border only | Primary buttons, link text, inline elements |
| Ambient | `0 0.25rem 0.5rem 0 rgba(0,0,0,0.8)` | Cards, modals, floating panels |
| Ring (Focus) | Outline: `#e00000` 2px, offset 2px | Focus state on buttons, links, form inputs |
| Elevated | `0 0.5rem 1rem 0 rgba(0,0,0,0.9)` | Dropdown menus, tooltips, overlays |
| Deep | `0 1rem 2rem 0 rgba(0,0,0,1)` | Full-screen modals, expanded sidebars |

### Shadow Philosophy
Netflix's shadow system is rooted in cinema, not skeuomorphic depth. Shadows are strong and dark—`rgba(0,0,0, 0.8)` and higher—because the UI lives against black. Softer shadows would disappear. The shadow formula is minimal: a single offset shadow with strong alpha, not layered or diffuse.

Shadows signal **interruption** (modal, dropdown) or **elevation** (card above background). They are not aesthetic; they are semantic. A modal's shadow tells the user "this is modal—interact here before returning."

## 7. Do's and Don'ts

### Do's (Brand-Specific)

- **Do use weight shift for emphasis.** Netflix Sans at 600 is bold; 700 is bolder. Use weight to guide the eye, not color.
- **Do reserve red for primary actions and brand moments.** Red appears on logo, hero sections, primary CTAs, and focus rings. Overuse dilutes impact.
- **Do use Netflix Sans Variable.** System fonts are fallbacks only. If font fails to load, behavior is graceful, not required.
- **Do maintain high contrast.** White on black, black on white. Avoid gray text below 60% opacity on dark surfaces; legibility fails under poor ambient light.
- **Do use square corners by default.** Rounded corners are for form controls (4px) and large containers (8px). Buttons are sharp.
- **Do tighten line height at display sizes.** At 2.5rem, 1.15 line height is aggressive but correct; it creates visual impact. Below 1rem, loosen to 1.4+.

### Don'ts (Brand-Specific)

- **Don't use italics.** Netflix Sans has no italic; weight shift and letterspacing provide emphasis instead.
- **Don't use colors below `#e00000` saturation for brand red.** Lighter reds (`#ff4444`, `#ff6666`) are marketing colors. The core brand is `#e00000`.
- **Don't round buttons.** Netflix buttons are square (0px radius). Rounded buttons feel soft; Netflix is cinematic and direct.
- **Don't use light grays (above 70% opacity) for secondary text.** Netflix secondary text is `rgba(255,255,255,0.7)`, not 0.9. The distinction matters for visual hierarchy.
- **Don't add decorative shadows.** Shadows signal elevation and modality, not aesthetics. Avoid layered, blurred, or colored shadows.
- **Don't use multiple accent colors.** Navy and purple are detected in the palette for variant accents, but primary CTAs are always red. If you need to accent something that isn't a primary CTA, use navy or gray—not red again.
- **Don't compose gradients from multiple hues.** Netflix gradients are monochromatic (black fading to black with opacity) or hero images with overlay. Avoid rainbow gradients or multi-color blends.

## 8. Responsive Behavior

### Breakpoints

| Name | Width | Key Changes |
|------|---|---|
| Mobile | < 768px | 1 column, font sizes -15%, padding reduced to sm/md, nav collapses to hamburger |
| Tablet | 768–1023px | 2 columns, font sizes baseline, padding md/lg, nav adapts to available space |
| Desktop | 1024–1279px | 3 columns, font sizes baseline, padding lg, full nav expansion |
| Large Desktop | 1280px+ | 3–4 columns, font sizes +5%, padding xl, hero sections full-width |

### Touch Targets
Minimum touch target: 44px × 44px (buttons, links, form inputs). On mobile, padding is increased to ensure comfortable touch; on desktop, tighter spacing is acceptable.

### Collapsing Strategy

**Typography downscale:**
- Mobile: display-hero → 1.75rem (from 2.5rem)
- Mobile: body → 0.9375rem (from 1rem)
- Tablet: No change from desktop
- Desktop+: +5% scaling (2.625rem for display-hero)

**Grid collapse:**
- Mobile: 1 column, 100% width
- Tablet: 2 columns, equal width
- Desktop+: 3–4 columns, varied widths for layout emphasis

**Navigation:**
- Mobile/Tablet < 768px: Hamburger menu (collapsed, toggle on tap)
- Tablet 768–1023px: Horizontal nav with abbreviated labels
- Desktop 1024px+: Full horizontal nav, all labels visible

**Image behavior:**
- Mobile: Full-width, max-height 60vh (prevent hero from dominating)
- Tablet: Full-width, max-height 70vh
- Desktop: Full-width, height 100vh (immersive hero)

## 9. Agent Prompt Guide

### Quick Color Reference

- Primary CTA: Netflix Red (`#e00000`)
- CTA Hover: Dark Red (`#b80000`)
- Background: Pure Black (`#000000`)
- Card Surface: Dark Gray (`#1a1a1a`)
- Heading text: Pure White (`#ffffff`)
- Body text: White (`#ffffff` at 100% opacity)
- Secondary text: Muted White (`rgba(255,255,255,0.7)`)
- Border: Dark Red (`#461518`)
- Link: White (`#ffffff`) with underline on hover
- Success: Green (`#2bb871`)

### Example Component Prompts

**Hero Section with Red CTA**
> Create a full-width hero section on pure black background. Background image (cinematic, dark overlay gradient from `rgba(0,0,0,0.4)` to `rgba(0,0,0,0.8)`). Headline at 2.5rem Netflix Sans Variable weight 700, line-height 1.15, letter-spacing -0.02em, color white. Subheading at 1.0625rem weight 400, line-height 1.5, color `rgba(255,255,255,0.7)`. Primary CTA button: 12px 32px padding, background `#e00000`, text white, weight 600, 0px radius, hover to `#b80000`.

**Card with Title and Badge**
> Create a card on `#1a1a1a` background with `#461518` border (1px), 8px radius, 16px padding. Title: 1.125rem Netflix Sans Variable weight 500, color white. Body text: 1rem weight 400, color `rgba(255,255,255,0.7)`, line-height 1.5. Badge top-right: 0.75rem Netflix Sans weight 600, background `#e00000`, text white, 4px radius, padding 4px 8px. Card shadow: `0 0.25rem 0.5rem 0 rgba(0,0,0,0.8)`.

**Email Input with Focus State**
> Text input field: `#1a1a1a` background, `#461518` border (1px), 4px radius, 12px padding. Font: 1rem Netflix Sans Variable weight 400, color white. Placeholder text: `rgba(255,255,255,0.5)`. On focus: border color shifts to `#e00000` (primary red, 2px), outline none. Label above: 0.8125rem weight 600, color white, margin-bottom 8px.

**Secondary Button with Outline**
> Button: transparent background, `#ffffff` border (1px), 12px 32px padding, 0px radius. Text: 1rem Netflix Sans Variable weight 600, color white. Hover: background shifts to `rgba(255,255,255,0.1)`, border remains white. Focus: red outline (`#e00000`, 2px, 2px offset).

**Dark Section with Gradient Overlay**
> Full-width container on black background. Background image with dark overlay (gradient `rgba(0,0,0,0.5)` to `rgba(0,0,0,0.8)`). Content padding: lg (24px). Heading: 2rem Netflix Sans Variable weight 400, color white. Paragraph: 1rem weight 400, color `rgba(255,255,255,0.7)`. CTA link: 1rem weight 500, color `#e00000`, no underline default, underline on hover.

### Iteration Guide

1. **Always use Netflix Sans Variable.** Load weights 400, 500, 600, 700 at minimum. Variable font handles intermediate weights gracefully (e.g., 550 is computed between 500 and 600).

2. **Default button styling is square (0px radius).** Only add rounding (4px for inputs, 8px for containers) when the component is a form field or large container. Do not round buttons.

3. **Red is sacred.** Primary CTAs are `#e00000`. Hover is `#b80000` (darker). Do not use lighter reds or color variants for primary actions; it dilutes brand recognition.

4. **Contrast is non-negotiable.** White on black, black on white. If you need secondary text on black, use `rgba(255,255,255,0.7)`. Never use `#999999` on black; it fails legibility on mobile.

5. **Focus state is always red outline.** `#e00000`, 2px width, 2px offset from element edge. This applies to all interactive elements (buttons, links, inputs, checkboxes). No blue focus rings; Netflix is red.

6. **Shadow formula:** `0 0.25rem 0.5rem 0 rgba(0,0,0,0.8)` for cards and modals. Do not layer shadows; a single strong shadow is more cinematic than diffuse layers.

7. **Typography is predictable.** Display sizes use tighter line height (1.15–1.2); body and UI text use 1.4–1.5. Never use line-height < 1.15 for body text; never use > 1.5 for display. This maintains optical rhythm.

8. **Spacing is multiples of 4px.** Use xs (4px), sm (8px), md (16px), lg (24px), xl (32px). Do not invent spacing values (e.g., 10px, 13px, 15px). Multiples of 4 maintain visual harmony.

9. **Mobile-first approach:** Design for mobile (< 768px), then expand for tablet and desktop. On mobile, buttons are 44px tall (minimum touch target), padding is sm/md. Scale up for larger screens; do not compress.

10. **Dark mode is the only mode.** Every color, shadow, and transparency assumption is for dark background. Light mode is not supported; do not design for it.

---

*Design extracted from netflix.com, 2026-05-03. Style archetype: cinematic-streaming. Confidence: high. This surface is primarily marketing and signup flow; enterprise product surfaces (account management, content admin) may have distinct systems.*

---
<!-- migrated from apps/design/src/data/designs/netflix/DESIGN.md -->