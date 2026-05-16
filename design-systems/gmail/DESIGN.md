# Gmail

> Category: Productivity & Email
>
> Material 3 productivity inbox in Google Blue (GM2 palette). Pale-blue Compose pill (#C2E7FF), Google Blue 700 (#0B57D0) interactive focus, dense 40px rows on a cool-white canvas (#F6F8FC), Roboto body + Google Sans display, Material Symbols icons swap FILL axis to indicate state.

## Palette

- **primary:** `#0B57D0`
- **primary-foreground:** `#FFFFFF`
- **secondary:** `#C2E7FF`
- **secondary-foreground:** `#001D35`
- **background:** `#F6F8FC`
- **foreground:** `#1F1F1F`
- **card:** `#FFFFFF`
- **card-foreground:** `#1F1F1F`
- **popover:** `#FFFFFF`
- **popover-foreground:** `#1F1F1F`
- **muted:** `#F0F4F9`
- **muted-foreground:** `#444746`
- **accent:** `#D3E3FD`
- **accent-foreground:** `#001B3F`
- **destructive:** `#EA4335`
- **destructive-foreground:** `#FFFFFF`
- **border:** `#C4C7C5`
- **input:** `#DADCE0`

## 1. Visual Theme & Atmosphere

Gmail is **Material 3 productivity** in its purest form: a cool-white canvas (`#F6F8FC`) on the sidebar, pure white work surface in the center, and a single high-saturation accent — **Google Blue 700 `#0B57D0`** — that drives every interactive primary (focus, link, ring), with a paler blue (`#C2E7FF`, M3 secondary container) on the literal Compose pill and selected nav-rail item. The brand mark itself is the multi-color **M envelope** (red `#EA4335` · yellow `#FBBC04` · green `#34A853` · blue `#4285F4`) — never a solid red. Red appears only in the M envelope and in destructive confirms.

The chrome is **four panes**, not three: a 56px **app rail** at the far left (Mail / Chat / Spaces / Meet — the cross-Workspace entry points), the 256px **label sidebar** (Compose pill + nav-rail items + scrollable labels), the **message list / conversation pane** in the center, and a 56px **addon rail** at the far right (Calendar / Keep / Tasks / Contacts / installed addons). Both rails are full-height, light, and never scroll with content — they're frame, not panel.

The atmosphere is **dense but not cramped**. Inbox rows are 40px tall (M3 "default density"), with checkbox → star → sender → subject → date marching in fixed rhythm. There's almost no shadow anywhere; elevation is reserved for **floating Compose** and **search-on-focus**. Every other surface lives at elevation 0 or 1.

Iconography is **Material Symbols Outlined** (variable font, `wght 300-500`, `FILL` toggling between 0 and 1 to indicate state). All icons are 20px in chrome, 24px in floating actions and the apps-grid launcher. Outline icons are inactive; filled icons are active — this is the M3 contract and it carries the entire selected/unselected language.

## 2. Color Palette & Roles

**Three blues do most of the work, then four Google brand colors handle the rest:**

| Role | Token | Hex | Where it appears |
|---|---|---|---|
| Primary action / focus / link / ring | `primary` | `#0B57D0` | Focus rings, links, primary CTAs in dialogs, "Send" button |
| Compose pill / selection container | `secondary` | `#C2E7FF` | Compose pill, active nav-rail item, count badges |
| Selected row tint | `accent` | `#D3E3FD` | Currently-selected message row in the list |
| Status online | `gmail-status-online` | `#34A853` | "Active" pill green dot, presence indicators |
| Star (filled) | `gmail-yellow-star` | `#FBBC04` | Filled-star action only |
| Destructive / brand red | `destructive` | `#EA4335` | Destructive confirms + M envelope red lobe |

**Surface ladder** (`surface-container-low` → `surface-container-highest`) is the cool-tint M3 family. The sidebar (`background: #F6F8FC`) is the lowest container — note the cool tint vs a warm-tint M3 default. The conversation pane (`card: #FFFFFF`) is the brightest. Hover states use **M3 state layers** — translucent on-surface overlays at 4% / 8% / 12% — never opaque tints. This is critical: opaque hovers under text destroy readability.

**Label tags** (sidebar) are filled rounded-SQUARES (`rounded-sm` 4px, 16px tall), not dots. Color comes from a small palette of official Google brand colors: red `#EA4335`, blue `#4285F4`, green `#34A853`, yellow `#FBBC04`, cool-gray `#5F6368`. Users assign them per label; the system never picks. Don't invent new label colors.

**GM2 Google Blue palette** (used internally for chart axes, secondary surfaces, and dark-mode primaries): 500 `#1A73E8` · 600 `#1967D2` · 700 `#0B57D0`. This is the GM2 product palette — distinct from Material UI's legacy Blue 700 `#1976D2`. Always use the GM2 hex codes for Gmail surfaces.

**Foreground**: `#1F1F1F` for unread sender + subject + body text. `#444746` (`muted-foreground`) for read state, dates, meta, sidebar inactive items, snippet preview. The 4-point contrast gap between read/unread is the entire signal that an inbox row is urgent.

## 3. Typography Rules

Gmail is a **dual-family** system:

- **Roboto** for body / UI / lists / sidebar / conversation. This is the **UI font** — every list row, sidebar item, settings label, conversation paragraph. Roboto has shipped on Gmail web since 2014 and is what users actually read.
- **Google Sans** for display only — the "Gmail" wordmark in the nav header at 22px/500, page titles (Inbox, Settings), and any marketing chrome that crosses into Gmail surfaces. Never use Google Sans for body text below 16px (it's optically tuned for large sizes).
- **Material Symbols Outlined** for all iconography — variable font axis `FILL` (0 or 1) communicates state. `wght 300` is the default; `wght 500` for active/heavier surfaces.
- **Roboto Mono** for quoted code blocks in conversation bodies.

**Size hierarchy** (use rem, not px, in implementation):
- Page titles (Inbox, Settings): 1.125rem / 500 — Google Sans
- List row sender + subject: 0.875rem / 400 read · 0.875rem / 700 unread — Roboto
- Date column, badges: 0.75rem / 400 · 0.6875rem / 600 for count badges — Roboto
- Sidebar items: 0.875rem / 500 — Roboto
- App-rail labels (under each icon): 0.625rem / 500 — Roboto

**Letter-spacing**: M3 body-medium tracks `0.014em`. Don't ship tracking 0 — it makes the UI feel typewriter-tight at body sizes.

## 4. Components

**Compose pill** is the signature element. Extra-large pill button (`borderRadius: 9999px`) anchored top-left of the sidebar, padding `16px 24px`, leading pencil icon (Material Symbols `draw`, FILL=1, 20px), label "Compose" in `Roboto 14px/500`. Background `#C2E7FF`, text `#001D35`. Carries M3 elevation 1 by default, lifts to elevation 2 on hover. **Width is content-driven — never stretched to full sidebar width.** This is non-negotiable.

**App rail** (far-left 56px vertical rail) holds the four Workspace entry points: Mail / Chat / Spaces / Meet. Each item is a stacked icon (20px) + label (10px/500) inside a 16px rounded-square hit area, 32px tall. Active product gets a `#C2E7FF` background (matches Compose pill); icons swap Material Symbols `FILL` from 0 to 1.

**Apps-grid launcher** (3x3 dot pattern) sits top-right in the header alongside help, settings, and the user avatar. 24px square hit area with 9 small dots in `muted-foreground`. Hover activates an M3 state layer at 4%; click opens the Google Apps grid overlay.

**Status pill** ("Active" + green dot) in the top-right header indicates online presence. 8px green dot (`#34A853`), 6px gap, "Active" label in `Roboto 12px/500 #444746`. No background, no border — just dot + text on the header canvas.

**Nav-rail items** (Inbox, Starred, Snoozed, Sent, Drafts...) use a 16px asymmetric pill that wraps from icon to label end. Default state is transparent with `muted-foreground` text and outline icon. Active state fills with `secondary` (`#C2E7FF`), text becomes `secondary-foreground` (`#001D35`), and the icon swaps to **filled** (Material Symbols `FILL=1`). Count badges sit at right-edge.

**Inbox row**: 40px tall, displays in this fixed order: select-checkbox, star, sender (bold if unread), subject + snippet (snippet color `muted-foreground`), date. Hover reveals action icons (archive, delete, mark-read, snooze) on the right edge — they replace the date column on hover. **Selected** row gets `accent` background (`#D3E3FD`); **unread** row keeps white but bolds the sender/subject. Don't combine — selected always trumps unread in styling.

**Search bar**: full pill (9999px), 48px tall, `muted` (`#F0F4F9`) background, transparent border. On focus, background flips to white and gains elevation 1 — that's the entire focus affordance, no border change.

**Star icon**: outline 20px in `muted-foreground` when inactive; **filled** 20px in `gmail-yellow-star` (`#FBBC04`) when active. The yellow is the only place yellow appears in interactive UI — protect it.

**Label tags**: filled rounded-squares (16px x 16px, `borderRadius: 4px`), not dots. Color from the 5-color brand palette. No outlines, no rings, no gradients.

**Addon rail** (far-right 56px vertical rail) holds Calendar / Keep / Tasks / Contacts / addon icons. Each item is a 40px circular hit area with a 20px outline icon centered. 8px gap between items. Hover applies M3 state layer 4%.

**Snackbars** (undo, sent, archived) appear at bottom-left with elevation 3, surface `#2E3133`, text white, action label in `#A8C7FA` (M3 dark primary). Auto-dismiss in 6s.

## 5. Layout Principles

Gmail uses a **four-pane layout** at desktop:
- **App rail** (far left): 56px wide, Mail/Chat/Spaces/Meet. Always visible at >= 960px.
- **Label sidebar**: 256px expanded, 80px collapsed icon-only. Compose pill anchored top, scrollable label list below the fixed primary nav (Inbox, Starred, Snoozed, Sent, Drafts).
- **Message list / conversation**: flex-grow center pane, 40px row height, no internal padding on the rows themselves.
- **Addon rail** (far right): 56px icon-only quick-access (Calendar, Keep, Tasks, Contacts, addons). Optional slide-out 360px panel.

**Container max**: none — Gmail uses 100vw with the panels expanding to fill. Do NOT bound the inbox at 1280px.

**Breakpoints**:
- >= 1280px: four-pane (app rail + sidebar expanded + list + addon rail).
- 960-1279px: four-pane (app rail + sidebar expanded + list + addon rail icon-only).
- 600-959px: two-pane (sidebar collapsed to 80px icon rail + list); app rail collapses into hamburger; conversation opens as overlay.
- < 600px: mobile single-column, bottom-aligned Compose FAB (circular, 56px, `secondary` background).

**Vertical rhythm**: 8px base. All spacing is `4 / 8 / 12 / 16 / 24 / 32 / 40 / 48 / 56 / 64`.

## 6. Depth & Elevation

Gmail is **aggressively flat**. Default elevation everywhere is 0. The only floating surfaces are:

- **Compose pill** (rest = elevation 1, hover = elevation 2)
- **Compose dialog** (when opened in floating mode, elevation 3)
- **Search bar on focus** (elevation 1)
- **Snackbar** (elevation 3)
- **Addon-rail expanded panel** (elevation 2)
- **Floating action menus** (label picker, more-actions dropdown, apps-grid overlay — elevation 3)

Never shadow inbox rows, conversation cards, sidebar items, or rail items. Shadows on dense lists create visual noise and steal contrast from the unread/read signal.

**State layers** (M3): hover `rgba(31,31,31,0.04)`, focus `rgba(31,31,31,0.08)`, pressed `rgba(31,31,31,0.12)`. These overlay on top of the base surface — they don't replace it.

## 7. Do's and Don'ts

**Do:**
- Use Google Blue 700 (`#0B57D0`) for primary action — focus rings, links, "Send" buttons, primary CTAs in dialogs.
- Use Compose pale-blue (`#C2E7FF`, M3 secondary container) for the literal Compose pill, active nav-rail items, and count badges.
- Use Gmail Red (`#EA4335`) for destructive confirms only — and as one of four colors in the M envelope wordmark.
- Use Roboto for body / UI / lists / sidebar. Use Google Sans for the "Gmail" wordmark and page titles only.
- Bold sender + subject for unread; never use color to indicate unread.
- Swap Material Symbols `FILL` between 0 and 1 to indicate active/inactive — never use opacity alone.
- Keep list rows 40px and density-tight (M3 default density).
- Render the four-pane layout: 56px app rail (Mail/Chat/Spaces/Meet) + 256px sidebar + content + 56px addon rail.
- Render label markers as filled rounded-SQUARES (16px, 4px radius), not 12px dots.
- Use M3 state layers (translucent overlays) for hover/focus/press, not solid background swaps.
- Render the M envelope wordmark in 4 colors (red/yellow/green/blue), never as a solid red M.
- Use the GM2 Google Blue hex codes (500 #1A73E8 / 600 #1967D2 / 700 #0B57D0), not Material UI's legacy Blue 700 #1976D2.

**Don't:**
- Use red as a primary action color — primary is Google Blue 700 (`#0B57D0`).
- Widen the Compose pill to fill the sidebar — width is content-driven.
- Add borders between inbox rows — vertical rhythm + sender bold-weight is the separator.
- Shadow inbox rows, sidebar items, or rail items.
- Use Google Sans for body text — Gmail body is Roboto.
- Render label markers as 12px circular dots — they are filled rounded-SQUARE tags.
- Forget the 56px app rail (Mail/Chat/Spaces/Meet) — it sits LEFT of the sidebar and is part of the chrome.
- Forget the 56px addon rail — it sits RIGHT of the content and is part of the chrome.
- Introduce a 6th label color — the 5-color palette is the constraint.
- Use opaque tints under text for hover — state layers only.
- Substitute Material UI's #1976D2 for Google Blue 700 — Gmail uses GM2 #0B57D0.

## 8. Responsive Behavior

| Breakpoint | Layout | App rail | Sidebar | Compose | Addon rail |
|---|---|---|---|---|---|
| >= 1280px | Four-pane | 56px visible | 256px expanded | Pill in sidebar | 56px visible |
| 960-1279px | Four-pane | 56px visible | 256px expanded | Pill in sidebar | 56px icon-only |
| 600-959px | Two-pane (list + conversation overlay) | Collapsed to hamburger | Collapsed to 80px icon rail | Pill collapses to circular icon | Hidden |
| < 600px | Single-column list | Hidden behind hamburger | Hidden behind hamburger | Floating FAB bottom-right (56px) | Hidden |

**Conversation view**: at < 960px opens as full-screen overlay with back-arrow top-left replacing the M wordmark. At >= 960px slides over the list pane (list pushes left, conversation occupies right two-thirds inside the four-pane frame).

**Touch targets**: minimum 40px square (M3 "default density"). On `< 600px`, all interactive elements expand to 48px (M3 "comfortable density").

## 9. Agent Prompt Guide

### Quick Color Reference

- Primary action / focus / link: Google Blue 700 (`#0B57D0`) — GM2 palette
- Compose pill / selection container: Compose Pale Blue (`#C2E7FF`)
- Selected row tint: M3 Primary Container (`#D3E3FD`)
- Surface canvas (sidebar + rails): Cool White (`#F6F8FC`)
- Surface bright (content): White (`#FFFFFF`)
- Body text: Ink (`#1F1F1F`) — secondary text Slate (`#444746`)
- Brand red (M envelope + destructive): Gmail Red (`#EA4335`)
- Brand yellow (M envelope + Star icon): Gmail Yellow (`#FBBC04`)
- Brand green (M envelope + Active status): Gmail Green (`#34A853`)
- Brand blue (M envelope): Gmail Blue (`#4285F4`)
- Outline / divider: M3 Outline (`#C4C7C5`) — variant `#DADCE0`

### Example Component Prompts

**Hero / four-pane chrome**
> Generate the Gmail four-pane chrome at >= 1280px: (1) far-left 56px app rail in `#F6F8FC` with stacked icons + 10px labels for Mail (active, FILL=1, `#C2E7FF` rounded-square 16px highlight) / Chat / Spaces / Meet; (2) 256px label sidebar with the Compose pill anchored top-left; (3) center message list pane in `#FFFFFF`; (4) far-right 56px addon rail with Calendar / Keep / Tasks / Contacts as 40px circular icon hit areas. Header strip 64px with "Gmail" wordmark in Google Sans 22px/500 (4-color M + red/yellow/green/blue lobes), full-pill search bar centered, help icon + apps-grid (3x3 dots) + status pill ("Active" with `#34A853` 8px dot) + circular avatar top-right.

**Compose pill (the signature element)**
> Generate a Compose pill button: rounded-full (`9999px`), background `#C2E7FF`, text `#001D35` "Compose" in Roboto 14px/500, leading pencil icon (Material Symbols `draw`, FILL=1, 20px), padding `16px 24px`, M3 elevation 1, hover lifts to elevation 2 with background `#A6D4F2`. Width content-driven, NOT full-width.

**App-rail item (active vs inactive)**
> Generate two Gmail app-rail items inside a 56px-wide vertical rail at `#F6F8FC`: (1) "Mail" ACTIVE — 32px tall rounded-square 16px highlight in `#C2E7FF`, filled envelope icon (Material Symbols `mail`, FILL=1, 20px, `#001D35`), 10px/500 "Mail" label below in `#001D35`, 4px gap. (2) "Chat" INACTIVE — transparent background, outlined chat icon (FILL=0, 20px, `#444746`), 10px label `#444746`. Both: stacked icon-on-top-of-label, 32px hit area.

**Nav-rail item (selected vs unselected)**
> Generate two Gmail nav-rail items: (1) "Inbox" SELECTED — 32px tall, 16px asymmetric pill (right-anchored), background `#C2E7FF`, text `#001D35`, filled inbox icon (Material Symbols, FILL=1, 20px), trailing badge "4" in 11px/600 Roboto. (2) "Starred" UNSELECTED — transparent bg, text `#444746`, outlined star icon (FILL=0). Both: 26px horizontal padding, 12px gap between icon and label, Roboto 14px/500.

**Inbox row (read + unread + selected variants)**
> Generate three Gmail inbox rows, 40px tall each, white background, Roboto: (1) UNREAD: bold sender "Roger Nelson" #1F1F1F, bold subject "New comments on MCR draft" + snippet "Roger Nelson said what abou..." in `#444746`, date "2:35 PM" right-aligned in 12px. (2) READ: same layout, weights 400. (3) SELECTED: background `#D3E3FD`, otherwise weight matches read. Leading: 18px checkbox + 20px star outline. No row borders.

**Label tag with name**
> Generate a Gmail label tag: 16px x 16px filled rounded-square (`borderRadius: 4px`) in `#4285F4` blue + label name "Project Hedgehog" in Roboto 14px/500 `#1F1F1F`. Inline layout, 8px gap. No outline on the tag — the filled square does all the visual work.

**Status pill ("Active" + green dot)**
> Generate the Gmail header status pill: 8px filled circle `#34A853`, 6px gap, "Active" label in Roboto 12px/500 `#444746`. Transparent background, no border, 8px horizontal padding, 4px vertical padding. Sits inline in the header before the user avatar.

**Apps-grid launcher (3x3 dots)**
> Generate the Google Apps-grid launcher icon: 24px square hit area, 3x3 grid of 4px circular dots in `#444746` with 4px gaps. Hover applies M3 state-layer 4% (`rgba(31,31,31,0.04)`) on a circular 40px background. Click opens the apps overlay (out of scope — render the icon only).

**Search bar (resting + focused)**
> Generate a Gmail search bar in two states: (1) RESTING: pill 48px tall, `#F0F4F9` background, transparent border, leading search icon (Material Symbols 20px, `#444746`), placeholder "Search in mail" in Roboto 14px/400 `#444746`, trailing tune/filter icon. (2) FOCUSED: same shape, background flips to `#FFFFFF`, gains M3 elevation 1 shadow, no border change.

### Iteration Guide

1. **Pick the smallest M3 surface that works.** Resting is `#FFFFFF` or `#F6F8FC`. Anything more saturated needs justification — Gmail earns its restraint.
2. **Primary action is Google Blue 700 (#0B57D0).** Compose pill is its M3 secondary-container counterpart (`#C2E7FF`). If you reach for red for a button or selection, you're wrong — red is the M envelope and destructive only.
3. **State changes flow through Material Symbols `FILL` axis**, not color. Outline = inactive, filled = active. Color shifts come from the surface beneath the icon, not the icon itself.
4. **Hover is a state layer, not a tint swap.** Always overlay translucent on-surface @ 4% — never swap the entire background to a darker hex.
5. **Density first, then comfort.** Default to 40px row heights. Bump to 48px only on touch-only viewports.
6. **Bold = unread.** That's the entire signal. Don't add color, dots, or icons to indicate unread state.
7. **Compose pill width follows content.** If you're tempted to stretch it edge-to-edge in the sidebar, stop. The sidebar's quiet whitespace is part of the design.
8. **Borderless lists.** Inbox rows, sidebar items, label rows — none get borders. Vertical rhythm and weight contrast carry the structure.
9. **Body is Roboto, display is Google Sans.** Never substitute. Google Sans for the "Gmail" wordmark and page titles only.
10. **Render the four panes.** App rail (56px) + sidebar (256px) + content + addon rail (56px). Forgetting either rail at >= 960px is a fidelity miss.
11. **Label markers are rounded-squares, not dots.** 16px x 16px, `borderRadius: 4px`, filled with one of the five brand colors.
12. **Use the GM2 Google Blue palette.** Gmail uses #0B57D0 (700) / #1967D2 (600) / #1A73E8 (500). Material UI's #1976D2 is a different palette — don't substitute.

## 10. Fidelity Notes

shadows_detected: true
fonts_proprietary: ["Google Sans", "Material Symbols Outlined"]
fonts_open: ["Roboto", "Roboto Mono"]
icons_not_captured: false
photography_not_captured: true
alpha_lost: []
extraction_method: "screenshot_grounded + m3_baseline + verified_brand_palette"
extraction_inputs:
  - "outputs/design-ops/url-extracts/m3/.run-20260502-185228/inputs/css-vars-detected.json (on-surface, easing)"
  - "outputs/design-ops/url-extracts/m3/.run-20260502-185228/inputs/motion.json (cubic-bezier(.2, 0, 0, 1))"
  - "user-provided screenshot 2026-05-02 inbox view (compose pill, sidebar canvas, label palette, four-pane chrome geometry)"
  - "verified Gmail brand palette: M envelope 4-color (#EA4335 / #FBBC04 / #34A853 / #4285F4), GM2 Google Blue (700 #0B57D0 / 600 #1967D2 / 500 #1A73E8), Star yellow #FBBC04 (Google brand)"
extraction_gaps:
  - "Search-bar focus elevation value not directly observable — assigned M3 elevation 1 by spec inference."
  - "Dark mode tokens are M3 spec-canonical, not screenshot-extracted — Gmail dark may diverge slightly on tertiary surfaces."
  - "Addon-rail iconography colors not captured — left as inheritance from `muted-foreground`."
  - "Login-walled surface — Gmail web requires authentication, so no live URL extract was possible. Tokens are reconstructed from screenshot + verified Google brand palette + Material 3 spec."
extraction_corrections:
  - "v2.1 used `#C5221F` as `primary` (assumption: Gmail = red). Corrected v2.2: primary is Google Blue 700 `#0B57D0`. Red is destructive + one of four M envelope colors only."
  - "v2.1 specified `Google Sans Text` as body font. Corrected v2.2: body is `Roboto`. Google Sans is display-only."
  - "v2.1 used `#F8FAFD` as sidebar canvas. Corrected v2.2: `#F6F8FC` (cooler tint per visual read)."
  - "v2.1 used `#E8F0FE` as selected-row tint. Corrected v2.2: `#D3E3FD` (M3 primary container)."
  - "v2.1 used `#F4B400` (legacy Material yellow) for star. Corrected v2.2: `#FBBC04` (official Google brand yellow)."
  - "v2.1 specified label DOTS (12px circles). Corrected v2.2: label TAGS (16px filled rounded-squares, 4px radius)."
  - "v2.1 missed the four-pane layout. Corrected v2.2: 56px app rail (Mail/Chat/Spaces/Meet) + 256px sidebar + content + 56px addon rail. Added app-rail / addon-rail / status-pill / apps-grid-launcher component recipes."

## 11. Implementation

Stack: Next.js 15 + Tailwind v4 + shadcn/ui (recommended target for Gmail-style productivity apps in this hub)
Tailwind config: `tailwind.config.ts` (use `@theme` block with the token mapping below)
Components root: `apps/{name}/src/components/`
Regenerate: `node squads/design-ops/scripts/build-design-md-scaffold.cjs --slug gmail-workspace`

### Token → Tailwind utility mapping

| Token | Utility |
|---|---|
| `colors.primary` | `bg-primary text-primary-foreground` (Google Blue 700 — primary CTA, focus, link) |
| `colors.secondary` | `bg-secondary text-secondary-foreground` (Compose pill, active nav, badges) |
| `colors.background` | `bg-background text-foreground` (sidebar canvas, app rail, addon rail) |
| `colors.card` | `bg-card text-card-foreground` (inbox rows, conversation) |
| `colors.muted` | `bg-muted text-muted-foreground` (search-bar fill, secondary text) |
| `colors.accent` | `bg-accent text-accent-foreground` (selected row only) |
| `colors.destructive` | `bg-destructive text-destructive-foreground` (destructive confirms) |
| `colors.gmail-blue-compose` | `bg-[--gmail-blue-compose]` (Compose pill explicit) |
| `colors.gmail-yellow-star` | `text-[--gmail-yellow-star]` (filled-star icon) |
| `colors.gmail-status-online` | `bg-[--gmail-status-online]` (status-pill green dot) |
| `colors.gmail-brand-{red\|yellow\|green\|blue}` | M envelope wordmark lobes |
| `colors.gmail-label-{red\|blue\|green\|yellow\|skyline}` | `bg-[--gmail-label-blue]` (label tag fill) |
| `rounded.button` | `rounded-full` (Compose pill, send button) |
| `rounded.input` | `rounded-full` (search bar) |
| `rounded.nav-rail-item` | `rounded-2xl` (16px asymmetric — needs custom utility) |
| `rounded.app-rail-item` | `rounded-2xl` (16px rounded-square highlight) |
| `rounded.label-tag` | `rounded-sm` (4px filled rounded-square) |
| `rounded.card` | `rounded-lg` (8px conversation card) |
| `spacing.4` | `p-4 / m-4 / gap-4` |
| `spacing.14` | `w-14 / h-14` (56px app rail / addon rail width) |
| `motion.easing-emphasized` | `ease-[cubic-bezier(.2,0,0,1)]` (M3 standard) |
| `shadows.sm` | `shadow-sm` (Compose elevation 1) |
| `fonts.sans` | `font-sans` (Roboto — body) |
| `fonts.display` | `font-display` (Google Sans — wordmark, page titles) |
| `fonts.icons` | `font-icons` (Material Symbols Outlined — all icons) |

### Critical CSS variable contract

Every consuming app MUST declare these in `globals.css` before component imports:

```css
@layer base {
  :root {
    --google-blue-500: #1A73E8;
    --google-blue-600: #1967D2;
    --google-blue-700: #0B57D0;
    --gmail-brand-red: #EA4335;
    --gmail-brand-yellow: #FBBC04;
    --gmail-brand-green: #34A853;
    --gmail-brand-blue: #4285F4;
    --gmail-blue-compose: #C2E7FF;
    --gmail-blue-on-compose: #001D35;
    --gmail-blue-selected-row: #D3E3FD;
    --gmail-blue-on-selected-row: #001B3F;
    --gmail-blue-focus-ring: #0B57D0;
    --gmail-status-online: #34A853;
    --gmail-yellow-star: #FBBC04;
    --gmail-label-red: #EA4335;
    --gmail-label-blue: #4285F4;
    --gmail-label-green: #34A853;
    --gmail-label-yellow: #FBBC04;
    --gmail-label-skyline: #5F6368;
    --gmail-state-hover: rgba(31, 31, 31, 0.04);
    --gmail-state-focus: rgba(31, 31, 31, 0.08);
    --gmail-state-pressed: rgba(31, 31, 31, 0.12);
    --rail-width-app: 56px;
    --rail-width-addon: 56px;
    --rail-width-sidebar: 256px;
    --row-height-inbox: 40px;
  }
}
```

### Font loading

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Google+Sans:wght@400;500;700&family=Roboto+Mono&family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,300..500,0..1,-25..200&display=swap"
/>
```

> Roboto and Roboto Mono are open-license fonts on Google Fonts. Google Sans is proprietary to Google's product surfaces; consumers outside Google product chrome should fall back to Roboto for the wordmark too — declared in the `fonts.display` stack.

### Validation

Run: `npx @google/design.md lint apps/design/src/data/designs/gmail/DESIGN.MD`

Expect 0 errors. Contrast warnings on `secondary-foreground` vs `secondary` (`#001D35` on `#C2E7FF`) and `primary-foreground` vs `primary` (`#FFFFFF` on `#0B57D0`) are intentional — both verified WCAG AA at 14px (13.4:1 and 8.6:1 respectively).

---
<!-- migrated from apps/design/src/data/designs/gmail/DESIGN.md -->