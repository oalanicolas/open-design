# Shopify

> Category: E-commerce
>
> Commerce Application · Friendly Operational. A Shopify tem a melhor velocidade de servidor do setor de comércio

## Palette

- **primary:** `#171e16`
- **secondary:** `#cdf986`
- **tertiary:** `#f0fbcc`
- **neutral:** `#afb9ae`
- **surface:** `#fffff6`
- **text:** `#171e16`
- **text-muted:** `#71717a`
- **border:** `#d4d4d8`
- **error:** `#e51c00`
- **success:** `#22c357`
- **shopify-green-50:** `#95bf47`
- **shopify-green-10:** `#e5fbba`
- **shopify-green-90:** `#374d0f`
- **hero-dark-green:** `#171e16`
- **enterprise-blog:** `#1e271d`
- **enterprise-white-50:** `#fffff6`
- **card-yellow-green:** `#f0fbcc`
- **badge-lime:** `#cdf986`

## Overview

Shopify Enterprise (BR) projeta a Shopify como plataforma de comércio para grandes marcas — voz otimista, generosamente espaçada, tipograficamente confiante. O sistema combina um preto-verde profundo (`#171e16`) usado como fundo de hero e como cor primária de CTA com um lime saturado (`#cdf986`) que aparece em badges, ícones e botões em superfícies escuras. As superfícies-base são off-whites quentes (`#fffff6`) ao invés de branco puro, reforçando o tom orgânico que a Shopify cultiva no segmento Enterprise. A linguagem visual é polaris-friendly — espaçamento amplo, sombras sutis e radius moderado — adaptada para densidade de conteúdo de marketing B2B.

## Colors

A paleta opera em dois eixos complementares: **dark/light theme inversion** (mesmo conteúdo aparece com `--color-*-light-*` em superfícies claras e `--color-*-dark-*` em superfícies escuras) e **acento de marca isolado** (lime `#cdf986` reservado para sinalização de ação ou destaque, nunca como fundo de bloco extenso).

- **`primary` `#171e16`** — verde-preto que ancora a tipografia, o CTA primário em superfícies claras e os heroes escuros (`--color-hero-dark-green-bg`, `--color-fullwidthcard-dark-bg`). É a cor com maior peso visual do sistema.
- **`secondary` `#cdf986`** — lime de marca. Usado em fills de botão dark, badges (`--color-badge-light`), ícones (`--color-icon-dark-bg`) e backgrounds de control (`--color-control-button-bg` é uma versão diluída `#f4fddc`). Não é cor de texto longo.
- **`tertiary` `#f0fbcc`** — pistache claro, fundo de card padrão (`--color-card-base-bg` e `--color-card-yellow-green-bg` são iguais). Comunica calor e sustentabilidade — alinhado ao posicionamento Shopify.
- **`surface` `#fffff6`** — off-white quente. Preferido sobre `#ffffff` puro para reduzir glare e diferenciar dos cards (`#f0fbcc`).
- **`text` `#171e16` / `text-muted` `#71717a`** — corpo escuro vivo + texto secundário em zinc-500. Disclaimers usam `#171e16` com alpha 0.7 (`--color-disclaimer-text` é `#171e16b3` — alpha removido aqui, ver Don'ts).
- **`border` `#d4d4d8`** — hairline neutro (shade-30, 21 referências). Em superfícies escuras o sistema usa `#afb9ae` (`--color-input-dark-border`).
- **`error` `#e51c00`** — derivado de `--color-sitespeed-poor-hard`. O sistema não declara um token de erro semântico; site-speed é o proxy mais próximo.
- **`success` `#22c357`** — derivado de `--color-aloe-50`. Igualmente, não há token de sucesso global; usa-se a paleta aloe.

**Paleta estendida de marca:** `shopify-green-50` (#95bf47, verde Shopify legacy), `lime-30` (#d0f224, accent vibrante), `lavender-50` (#6052da), `currant-50` (#405edd), `mandarin-50` (#ed6c31), `dragonfruit-70` (#7c0b86) — usadas como acentos de seção em case studies e em peças editoriais. Não compor superfícies de produto com mais de duas dessas cores em paralelo.

**Alpha tokens (descartados do frontmatter, registrados em prosa):** o sistema usa overlays semitransparentes — `--color-card-light-top-border` (`#171e1626`, alpha 0.15), `--color-card-dark-top-border` (`#f9f9f926`), `--color-storefronts-section-bg` (`#e7f4c133`), `--color-disclaimer-text` (`#171e16b3`). Implementar via `rgba()` derivado das cores base + opacidade declarada — o spec DESIGN.md aceita apenas hex de 6 dígitos no frontmatter.

## Typography

A pilha tipográfica é ancorada em **Faktum** (sans-serif geométrica self-hosted, weights 300/400/500/600/700) para todo conteúdo de marca — display, headings, body. **IBMPlexMono** (300/400/500/600) cobre código e tabelas técnicas. **Inter-Variable** está disponível como fallback secundário de texto de UI denso (`--font-intervariable`).

- **`h1` 3.25rem / weight 400 / leading 3.75rem** — display oversize para hero. Letter-spacing −0.02em compensa o tamanho.
- **`h2` 2.5rem / 400** e **`h3` 2rem / 400** — headings de seção. Mantêm peso `regular` pelo conjunto inteiro — o impacto vem do tamanho, não do peso, fiel à voz polaris-friendly.
- **`h4` 1.75rem / 400** — sub-headings de bloco editorial.
- **`body-lg` 1.125rem / 300**, **`body-md` 1rem / 300**, **`body-sm` 0.875rem / 300** — corpo de texto sempre em peso `light` (300). Esta é a assinatura Shopify Enterprise: leveza em corpo largo. Não converter para 400 sem motivo.
- **`label` 0.875rem / 450** (T8) — peso intermediário 450 (não-padrão CSS) reservado para eyebrows, labels de formulário e metadata.
- **`mono` 1rem / 400** — IBMPlexMono regular para código inline.

**Pesos em uso:** `--font-weight-light` 300 (body), `--font-weight-medium` 450 (labels/T8/T7), `--font-weight-button-weight` 500 (botões), `--font-weight-bold` 550 (links em destaque), `--font-weight-semibold` 600 (eyebrows raras). O sistema **não** usa 700 em texto de marca — reservado para acessibilidade ou debug. **Tracking** segue uma curva: tamanhos ≥ 1.125rem usam `-0.02em`; corpo base usa `-0.006em`; corpo small e labels usam `0`.

**Famílias inativas detectadas no @font-face (legacy / outras superfícies Shopify):** PolySans, DrukCondSuper, DrukTextHeavy, FT88, Roslindale, Trap, FeatureDisplay, GoodSans, PathwayGothicOne, GraphikCondensed, GTSuperDisplay, GTSuperText, GTSuperTextBook, NaturalMarker, GaramondNovaProCondensedLight, GTAmericaMono, ShopifySans. Estão carregadas via CDN compartilhado para suportar campanhas Capital, BFCM, Editions etc., mas não são consumidas pela superfície `/br/enterprise`. **Não usar** PolySans ou ShopifySans neste sistema — são de outros sub-brands Shopify.

## Layout

**Spacing scale** segue `--space-*`: xs 0.25rem (4px), sm 0.5rem (8px), md 1rem (16px), lg 1.5rem (24px), xl 2rem (32px), 2xl 2.5rem (40px), 3xl 4rem (64px), 4xl 5rem (80px), 5xl 8rem (128px). A presença explícita de 3xl/4xl/5xl revela a respiração ampla da composição — heroes e seções respiratórias usam 4rem-8rem entre blocos. **Density:** `very-roomy`. Em mobile, o `--gutter` cai para 1rem; em desktop, `--margin` sobe para 1.875rem.

**Header height** é fixo em `4.5rem` (`--header-height`). Reservar essa offset em sticky elements e anchor scrolls.

**Radius philosophy** — escala moderada com seis steps (sm 4px → 3xl 24px). O token mais referenciado é `--radius-2xl` (1rem / 16px, 26 refs) — radius padrão de cards e blocos de conteúdo. Botões primários usam radius pill (`9999px` via `rounded-full`); inputs usam radius `0` (visual brutalista no formulário, contraste com cards arredondados); badges variam entre square e pill conforme contexto.

**Grid** — Tailwind v4.1 utility grid (`grid-cols-{n}`). Dev grids visíveis apenas em modo desenvolvedor (`--grid__devMode-*` mostra repeating-linear-gradients laranja transparente para depurar 4/8/12 col layouts).

## Elevation & Depth

O sistema é deliberadamente **low-elevation**. Não há tokens dedicados de `box-shadow` na hierarquia de cards e CTAs — depth é comunicada por:
1. **Contraste de superfície:** card `#f0fbcc` sobre surface `#fffff6` cria profundidade óptica sem sombra.
2. **Bordas sutis:** `--color-card-light-top-border` (`#171e1626`, alpha 15%) marca cards em vez de drop-shadow.
3. **Inversão tonal:** seções escuras (`#171e16`, `#1f281e`, `#1e271d`) intercaladas entre seções claras para criar ritmo e camada.

A única sombra recorrente é o **focus ring** dos inputs: `box-shadow: 0 0 0 2px #2fdf4a` — verde-vivo isolado para sinalizar foco em formulários (acessibilidade WCAG). Tooltips usam o stack Tailwind v4 de ring-shadows (`--tw-shadow` etc.) mas nenhum valor visível foi definido na superfície.

**Não adicionar** sombras em camadas (multi-layer drop-shadow), glows, neumorphism, ou backdrop-blur — o sistema rejeita esses idiomas. Glassmorphism é ausente: nenhum `backdrop-filter` foi declarado.

## Shapes

- **Pill (9999px)** — CTA primário e botões de hero. A forma define a chamada-para-ação visualmente principal.
- **Rounded-2xl (16px)** — cards, surfaces editoriais, blocos de feature.
- **Rounded-lg (8px)** — botões secundários compactos, badges informacionais.
- **Square (0px)** — inputs de formulário, dividers, blocos de código (IBMPlexMono).

A combinação **pill CTA + square input** é uma assinatura: o ato de comércio (clicar para começar) é arredondado e amigável; o ato de inserir dados é geométrico e preciso.

## Components

### Button

Botões existem em **dois temas** (light surface / dark surface) × **dois ranks** (primary / secondary). O CSS expõe a matriz completa: `--color-button-{light|dark}-{primary|secondary}-{bg|text|border}[-hover|-focus|-active|-disabled]`.

- **Primary on light surface:** fill `#171e16`, text `#fffff6` (inferido), border = fill, radius pill (9999px), font Faktum 1rem weight 500. Hover: fill `#454d44`. Focus: fill `#435d40`. Disabled: fill `#afb9ae`, text `#afb9ae`.
- **Primary on dark surface:** fill `#cdf986` (lime), text `#171e16`. Hover `#a9db57`. Active `#7cac2e`. Disabled fill `#454d44`, text `#737a71`. Esse é o uso canônico do lime como ação.
- **Secondary on light:** transparent fill, border + text `#171e16`, hover border `#3f3f46`, active border `#71717a`. Em dark: border + text `#f9f9f9`, active border `#7cac2e`.
- **Tertiary / link-style:** sem fill nem border, text `#171e16` (light) ou `#f9f9f9` (dark), com outline focus `#751be9` (acento púrpura usado exclusivamente para foco de teclado em links).

A tabela `component-properties.json` aponta `border-radius` empatado entre `0` (reset) e `9999px` (utility `rounded-full`). Visualmente, o CTA primário usa pill — square aparece apenas em buttons internos a controles compostos.

### Card

Card padrão usa fill `--color-card-base-bg` (`#f0fbcc`, lime-tinted) com texto `#000`. Variantes detectadas: `--color-card-yellow-green-bg` (idêntico ao base), `--color-fullwidthcard-dark-bg` (`#171e16`, full-width hero card), `--color-section-card-light-bg` (`#fffff7`, card inserido em seção light). Top borders translúcidas (`#171e1626` light / `#f9f9f926` dark) indicam separação de blocos sem sombra. Radius default 16px (rounded-2xl).

### Input

Inputs são **square** (radius 0) e **transparentes por padrão** (background `#0000` no reset; preenchimento `#fff` apenas em formas explícitas em tema escuro `--color-input-dark-bg` `#171e16`). Border `#afb9ae` em dark, `#d4d4d8` em light. Texto herda (`color: inherit`); placeholder `#71717a` em light, `#a1a1aa` em dark, `#ffffffb3` em dark com alpha. **Focus ring** `box-shadow: 0 0 0 2px #2fdf4a` — verde brilhante destacado, padrão WCAG. Disabled: `opacity: 0.7`. Font-size 1rem (--text-base). Esta superfície é majoritariamente marketing — labels, help-text e mensagens de erro de formulário não estão totalmente tokenizados aqui; seguir tipografia `label` (0.875rem / weight 450) e `body-sm` (0.875rem / weight 300) para help-text.

### Badge

Badges aparecem em duas formas: **eyebrow badges** (texto pequeno indicando categoria/seção, fill `#cdf986` ou `#fff` com texto `#000` ou `#171e16`) e **status badges** (`#cdf98640`, lime com 25% alpha, sobre superfícies escuras). Cor padrão: `--color-badge-light` `#cdf986` com texto `--color-eyebrow-light-text` `#171e16`. Eyebrows em dark surfaces invertem para texto `--color-eyebrow-dark-text` `#f0fbcc`.

### Link

Links seguem dois eixos (light/dark) com quatro estados (default/hover/active/focus). Light: `#171e16` → hover `#454d44` → active/focus `#435d40` → disabled `#afb9ae`. Dark: `#f9f9f9` → hover `#d5d8d4` → active/focus `#afb9ae` → disabled `#737a71`. Font-weight 500 (alguns links em destaque sobem para 550). **Focus outline** `#751be9` (púrpura) — reservado exclusivamente para indicar foco de teclado em links interativos, não usar em outros contextos.

### Tab

Tab inativa: bg `#f4f4f5` (shade-10), texto `#000`. Tab ativa: bg `#3f3f46` (shade-70) ou `#000`, texto `#fff`. Hover: bg `#e4e4e7` (shade-20). Sem radius-2xl — tabs usam radius `0` ou `lg` (8px) inline.

### Tooltip

Tooltip declara stack Tailwind v4 de ring-shadows (`--tw-shadow` etc.) mas nenhum valor concreto foi consolidado nesta superfície. Se for renderizar tooltips, herdar de `body-sm` para texto + `surface_bg` para fundo + border `#d4d4d8`.

### Sem tokens dedicados

Esta superfície **não** define tokens para: avatares, accordions complexos, breadcrumbs, dropdowns multi-step, toasts, modais, paginação, progress bars, sliders. Se precisar, derivar de: `radius-lg` para containers compactos, `body-md` weight 300 para conteúdo, `--color-shade-*` para neutros, `--color-shopify-green-*` para feedback positivo. Tabelas de dados densas devem migrar para Inter-Variable (--font-intervariable) ao invés de Faktum.

## Do's and Don'ts

### Do

- Use `#171e16` como cor canônica de marca em fundos hero, texto principal e CTAs primários em superfícies claras.
- Reserve `#cdf986` (lime) para ação e sinalização — botões em superfície escura, badges, ícones-fill. **Não** use lime como fundo de bloco extenso ou texto longo.
- Mantenha corpo de texto em weight 300. A leveza tipográfica é a assinatura do sistema.
- Use radius pill (9999px) para CTAs primários; rounded-2xl (16px) para cards; radius 0 para inputs.
- Compose superfícies com inversão tonal (claro → escuro → claro) ao invés de sombras para criar ritmo vertical.
- Surface base é `#fffff6` (warm off-white), não `#ffffff` puro.

### Don't

- Não adicionar sombras multi-camada, glow, neumorphism ou drop-shadow em cards. Profundidade vem de contraste de superfície + bordas alpha.
- Não adicionar `backdrop-filter` / glassmorphism. O sistema rejeita esse idioma.
- Não usar PolySans, ShopifySans, GoodSans, DrukCondSuper ou outras famílias listadas em `@font-face` que pertencem a outros sub-brands Shopify (Capital, BFCM, Editions, brochures legados). Apenas Faktum, IBMPlexMono e Inter-Variable são canônicas para esta superfície.
- Não converter weights body de 300 para 400 sem motivo de acessibilidade — quebra a voz da marca.
- Não misturar mais de duas cores da paleta estendida (lavender, currant, mandarin, dragonfruit) em paralelo na mesma seção. Elas são acentos editoriais, não componentes do tema base.
- Não usar `#fff` puro como surface — preferir `#fffff6`.
- Não usar `#751be9` (outline focus de link) para outras finalidades. É um marcador de acessibilidade isolado.
- Não inventar tokens de error/success globais. Se precisar, derive de `--color-sitespeed-poor-hard` (#e51c00) e `--color-aloe-50` (#22c357), e documente o uso.

## Implementation

- **Stack:** Static HTML/CSS servido via Cloudflare CDN. Tailwind CSS v4.1.18 (utility-first, `@theme` directive, OKLCH-native palette interna). Não usa framework JS (Next.js / React) na superfície estática deste extract.
- **CSS source:** `https://cdn.shopify.com/shopifycloud/world/brochure/production-shopify/assets/styles-CVNSswPO.css` (gerado por Tailwind v4.1).
- **Font hosting:** Self-hosted via `cdn.shopify.com/static/fonts/` e `cdn.shopify.com/shopifycloud/brochure2/production/fonts/`. Faktum em 5 weights (300/400/500/600/700) e IBMPlexMono em 4 weights (300/400/500/600) carregados como `woff2` com `font-display: swap`.
- **Design token surface:** Tokens canônicos prefixados `--color-*`, `--font-*`, `--font-size-*`, `--font-weight-*`, `--line-height-*`, `--letter-spacing-*`, `--space-*`, `--radius-*`, `--gutter`, `--header-height`, `--margin`, `--color-shade-*`. Tokens internos do Tailwind v4 (`--tw-*`) são runtime-only — não consumir diretamente em código de aplicação.
- **Component anatomy:** Sem componentes React/Vue/Svelte — todo HTML é renderizado server-side. Componentes-equivalentes (botão, card, input) são padrões de markup + utility classes. Não há `components.json` (shadcn) detectado.
- **Token → utility mapping (Tailwind v4):**
  - Surface fill `#fffff6` → `bg-[#fffff6]` ou definir `@theme { --color-surface: #fffff6 }` e usar `bg-surface`.
  - Card fill `#f0fbcc` → `bg-[var(--color-card-base-bg)]`.
  - Primary text `#171e16` → `text-[var(--color-eyebrow-light-text)]`.
  - Pill CTA → `rounded-full px-6 py-3 bg-[#171e16] text-[#fffff6] font-medium`.
  - Card → `rounded-2xl bg-[#f0fbcc] p-6`.
- **Regenerate command:** N/A — esta DESIGN.md é um snapshot estático extraído de produção. Para re-extrair a partir do mesmo URL: re-rodar `/design-md` com input `https://www.shopify.com/br/enterprise`.
- **Component source root:** Não aplicável — superfície produzida por sistema interno Shopify (brochure2). Tokens canônicos vivem em `--color-*` / `--font-*` declarados em `:root` no CSS gerado.

## Agent Implementation Contract

**Objetivo principal.** Recriar Shopify Enterprise BR como uma superfície B2B editorial de comércio: fundo off-white quente, verde profundo como texto/CTA, lime como acento energético, cards verde-amarelados e tipografia Faktum. Não tratar como Shopify roxo genérico.

**Conversão Tailwind/shadcn.** Mapear `--background` para `#fffff6`, `--foreground` para `#171e16`, `--primary` para `#171e16`, `--primary-foreground` para `#fffff6`, `--secondary` para `#cdf986`, `--accent` para `#d0f224`, `--muted` para `#f0fbcc`, `--muted-foreground` para `#71717a`, `--border` para `#d4d4d8`, `--ring` para `#cdf986` e `--radius` para `1rem`. Em shadcn, customizar CTAs pill/rounded com contraste verde-profundo em vez do padrão violeta/azul.

**Comportamento responsivo.** Em mobile, preservar ritmo editorial B2B: seções largas viram blocos empilhados, CTAs ficam fortes, cards mantêm fundo quente e os acentos lime não viram decoração excessiva.

**Usar.** Verde profundo para ação/texto, lime para destaque, off-white como canvas, Faktum, cards amplos e linguagem enterprise.

**Evitar.** Roxo Shopify padrão, botões quadrados, branco frio puro como fundo dominante, gradientes inventados, e mistura com a paleta consumer sem evidência.

**Gaps conhecidos para agentes.** Este run ainda não tem `tokens.json`, `preview.html` e `quality-score.json`. O conteúdo é útil para implementação, mas precisa de backfill de artefatos antes de entrar na galeria com segurança.

---
<!-- migrated from apps/design/src/data/designs/shopify-enterprise-br/DESIGN.md -->