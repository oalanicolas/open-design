# iFood Parceiros

> Category: Design System
>
> iFood Parceiros — restaurant partner platform. Bold red brand identity with playful gradients and focused operational UI.

## Palette

- **primary:** `#eb0033`
- **secondary:** `#ffebef`
- **tertiary:** `#c01d31`
- **neutral:** `#666666`
- **surface:** `#ffffff`
- **text:** `#151515`
- **text-muted:** `#666666`
- **border:** `#ebebeb`
- **error:** `#cc0000`
- **success:** `#00753d`
- **surface-alt:** `#f5f5f5`
- **surface-strong:** `#e0e0e0`
- **hover:** `#fa5266`
- **disabled-bg:** `#ebebeb`
- **disabled-text:** `#a3a3a3`
- **attention:** `#a36d00`
- **informative:** `#0083cc`
- **critical-bg:** `#ffebeb`

## Overview

iFood Parceiros é a porta de entrada para restaurantes, mercados, farmácias e pet shops cadastrarem sua loja na plataforma iFood. O sistema visual herda integralmente o **iFood Design Language (IFDL)** — uma biblioteca de tokens prefixados `--ifdl-*` que governa cor, espaço, tipografia, motion e elevação. O resultado é uma interface marketing-gradient brasileira: vermelho icônico em CTAs pill-shaped, fundo branco generoso, fotografia colorida de comida sustentando blocos amplos de prova de proposta de valor. A linguagem é consumer-friendly, otimista e sem ruído tipográfico — projetada para converter dono de negócio em parceiro com o mínimo de fricção.

## Colors

A paleta é dominada pelo vermelho-coral `#eb0033`, registrado em `--ifdl-background-color-brand-primary`, `--ifdl-text-color-brand` e `--ifdl-outline-color-brand`. Esse é o vermelho que aparece no logotipo, no botão "Iniciar cadastro" e em todos os pontos de ação primária. O hover sobe para `#fa5266` (mais claro, mais quente) e o pressed desce para `#c01d31` (vermelho-tijolo) — uma curva clássica de feedback que mantém o pulso da marca sob interação.

A camada neutra é deliberadamente clara: superfícies primárias em `#ffffff`, secundárias em `#f5f5f5`, terciárias em `#e0e0e0`, e divisores em `#ebebeb` (`--ifdl-outline-color-default`). O texto opera em três degraus: `#151515` para primário, `#666666` para secundário e placeholder, `#a3a3a3` para desabilitado. Esse contraste alto sustenta legibilidade em hero sections com fotografia colorida sem precisar inverter a hierarquia.

A paleta semântica completa o IFDL com sucessos verdes (`#1fad68` background, `#00753d` texto, `#ebfff5` background-secondary), informativos azuis (`#47bdff` background, `#0083cc` texto/foco), atenção amarela (`#ffc347` background, `#a36d00` texto) e críticos vermelhos (`#ff4747` background, `#cc0000` texto). Cada par primary+secondary segue a convenção "background sólido vibrante + tinted background pastel" — o pastel sempre acompanha o sólido para banners e badges.

Existem ainda extensões de marca (`purple #d147ff`, `rose #ff4784`, `orange #ff9047`, `aqua #47fff2`, `clube #a037f0`) reservadas para verticais ou produtos específicos do ecossistema iFood (Clube, Mercado, etc.). Em parceiros.ifood.com.br essas extensões aparecem raramente — só quando o app marketing precisa pintar uma feature da marca-mãe.

**Sobre alpha:** os shadows de elevação usam `rgba(0,0,0,0.08)`, `rgba(0,0,0,0.16)` para profundidade, e o feedback de pressed/hover sobre superfícies neutras usa `rgba(0,0,0,0.08)` (`--ifdl-component-color-feedback-hover`) e `rgba(0,0,0,0.16)` (`--ifdl-component-color-feedback-pressed`). Esses canais alpha não cabem na frontmatter (spec aceita só hex de 6 dígitos), mas são parte essencial do sistema — qualquer port deve preservar a transparência ao reproduzir overlays e feedback states.

## Typography

A tipografia é construída sobre duas famílias proprietárias auto-hospedadas:

- **iFood RC Titulos** — sete pesos (Thin/100, Light/300, Regular/400, Medium/500, Bold/700, ExtraBold/800), reservada para títulos de marketing e blocos hero. Usa-se em h1-h4.
- **iFood RC Textos** — mesma matriz de pesos, declarada em `--ifdl-font-family-ifood-body` e `--ifdl-font-family-ifood-heading` como família "default" do design system. Sustenta body, labels, badges, botões e copy de UI.

Existem também duas faces auxiliares: **iFood RC Variable** (versão variable axis para builds modernos) e duas famílias de ícones (`ifdl-icons-line`, `ifdl-icons-filled`) que carregam glifos em block-display para evitar FOIT em pontos críticos de UI.

A escala de tamanhos é granular e parte de `--ifdl-font-size-scale-4xs (10px)` até `--ifdl-font-size-scale-7xl (128px)`, com line-heights pareados em `--ifdl-font-line-height-scale-xs (16px)` até `5xl (88px)`. O padrão de uso é:

- Hero h1 (40-56px) com Bold/ExtraBold + line-height generoso (48-72px) para respiração marketing
- Section h2 (32-40px) Bold para "Vantagens", "Perguntas frequentes"
- Card h3 (24px) Bold para nomes de categoria ("Restaurantes", "Multicategorias")
- Body-md (16px Regular) para parágrafos descritivos
- Body-sm/2xs (14px) é o tamanho mais frequente em botões e copy secundária — `--ifdl-font-size-scale-2xs` é o token mais referenciado de tamanho (38 usos)
- Label (14px Medium) para tags, badges, helper text

Os pesos canônicos são: Light (300), Regular (400), Medium (500), Bold (700). O `--ifdl-font-weight-extra-bold` está mapeado para 400 no token (legado), então a recomendação prática é usar `font-weight: 800` literal quando o impacto for desejado.

## Layout

**Espaçamento** segue uma escala de múltiplos de 4: `2 / 4 / 8 / 12 / 16 / 20 / 24 / 32 / 40px` (tokens `--ifdl-spacing-scale-*`). O passo de 8px é o mais utilizado de todo o sistema (119 referências) — é o tom de voz "respira" do IFDL. Existe também uma série de `--ifdl-spacing-inset-*` paralela para padding (mesma régua 4-40px), garantindo que componentes inset (chips, cards) e gap layouts compartilhem o mesmo módulo.

**Radius** desenha a personalidade do sistema: pílulas (`9999px`, token `pill`) são a forma padrão dos botões — sete em vinte e um declarações resolvem para `--ifdl-border-radius-pill`. Cards usam `8px` (`md`), inputs usam `12px` (`re`, abreviação interna para "regular"), badges usam `16px` (`lg`). O `0px` (`none`) é raro e geralmente aparece em superfícies edge-to-edge ou top-bars. Avatares usam `100%` (`circle`).

**Breakpoints** são tradicionais Next.js + Tailwind: `767px` é o ponto de quebra mobile→tablet mais frequente (54 ocorrências), `1023px` divide tablet→desktop (15), `1139px` e `1365px` definem larguras containers para o hero. O grid principal é construído em containers de até 1366px com gutters generosos — o spacing-density "very-roomy" do archetype.

**Border-width** opera no padrão 0/1px: `--ifdl-border-width-none (0)` ou `--ifdl-border-width-hairline (1px)`. Não há sistema de duplas-linhas — toda separação visual é hairline + outline-color contextual.

## Components

### Button

Pílula é o default. O sistema declara `--button-radius` como `--ifdl-border-radius-circle` (100%) na raiz do action-button (forma do FAB / botão circular flutuante) e desce para `--ifdl-border-radius-pill (9999px)` em variantes pill, com fallback para `--ifdl-border-radius-md (8px)` ou `--ifdl-border-radius-re (12px)` em variantes `_squared_` (xs/sm vão para 8, md/lg vão para 12). O CTA principal "Iniciar cadastro" / "Cadastrar agora" / "Quero ser parceiro" é uma pílula vermelha sólida com texto branco.

**Variantes implícitas (detectadas via classes scoped Next.js):**
- **Primary** — fill `#eb0033`, texto `#ffffff`, hover `#fa5266`, pressed `#c01d31`
- **Secondary / Ghost** — background transparente, texto/borda em `--ifdl-text-color-brand` ou `--ifdl-text-color-primary`
- **Neutral** — background invertido (`--ifdl-background-color-inverted-primary: #151515`), texto branco
- **Disabled** — background `#ebebeb`, texto `#a3a3a3`, cursor `not-allowed`

Tamanho: padding mais comum é `0` (componentes confiam em altura mínima + line-height para gerar a touch area) ou `12px / 12px 16px` quando explicitamente aplicado. Font-size mais comum é `14px` (`--ifdl-font-size-scale-2xs`), Medium ou Bold em weight, transição via `--hover-color` em `--ifdl-motion-duration-promptly` com `ease-in-out`.

### Card

Surface branca (`#ffffff`), radius `8px` (`--ifdl-border-radius-md`), padding `16px` (`--ifdl-spacing-scale-16`). Os cards de categoria ("Restaurantes" / "Multicategorias") são compostos de imagem-topo + título h3 + CTA pílula vermelho — um padrão repetido em duas colunas no hero. Elevação default é `--ifdl-elevation-lower` (`0px 1px 6px 0px rgba(0,0,0,0.08)`) — sutil, mais sugestão de afastamento do que sombra dramática.

### Input

Background branco, radius `12px` (`--ifdl-border-radius-re`), texto em cinza secundário (`#666666`) para placeholder. Outline default `#ebebeb`, foco `#0083cc` (`--ifdl-outline-color-focus`), crítico `#cc0000`. Font-size mais comum é `12px` (`--ifdl-font-size-scale-3xs`) — inputs do sistema rodam denso, valor + label compacto. O auto-fill state preserva o texto via box-shadow inset com `--ifdl-browser-autofill-color`.

### Badge / Tag

Radius `16px` (`--ifdl-border-radius-lg`), background `#ffffff` ou tinted (`#ffebef`, `#ebf8ff`, `#ebfff5` conforme variante semântica), font-size `14px`, weight Medium (500). Padding controlado por `--tag-padding-default`. Categorias do showcase ("Brasileira", "Lanches", "Doces e bolos", "Supermercado", "Farmácia", etc.) são renderizadas como badges com ícone + label.

### Link

Sempre em `--ifdl-text-color-brand (#eb0033)` com font-weight Bold (700). É o caminho de ação tipográfica — sem sublinhado decorativo persistente, mas o vermelho carrega peso visual suficiente para sinalizar interação.

### Tab

Radius assimétrico `0 0 16px 16px` (apenas cantos inferiores arredondados em `--ifdl-border-radius-lg`) — sugere abas que se "encaixam" sob uma barra superior. Padding zero (delegado para wrappers internos).

### Nav / Top-bar

A barra superior usa `--top-bar-background-color` (variável de runtime, default branca). Itens de navegação ("Como funciona", "Ajuda", "Entrar no Portal") herdam `--ifdl-text-color-primary` com weight Medium e shadow inset `0 -1px 12px #00000029` para criar uma fina sombra de profundidade que separa o header do scroll abaixo.

### Modal / Tooltip / Avatar / Alert

O IFDL define tokens completos para essas superfícies (modal usa `--ifdl-elevation-higher`, tooltip usa fundos invertidos, avatar usa radius circle), mas a página parceiros.ifood.com.br não os expõe na superfície marketing — eles ativam dentro do Portal autenticado.

## Elevation & Depth

A escala de elevação é de cinco passos:
- `--ifdl-elevation-lower` — `0px 1px 6px 0px rgba(0,0,0,0.08)` (cards padrão)
- `--ifdl-elevation-low` — `0px 2px 8px 0px rgba(0,0,0,0.16)` (cards hover, dropdowns)
- `--ifdl-elevation-high` — `0px 6px 12px 0px rgba(0,0,0,0.16)` (popovers, FABs)
- `--ifdl-elevation-higher` — `0px 10px 20px 0px rgba(0,0,0,0.16)` (modais)
- `--ifdl-elevation-top` — `0px -1px 12px 0px rgba(0,0,0,0.16)` (top-bar / sticky nav, sombra invertida)

Elevações são suaves e sempre verticais — não há shadows direcionais ou coloridas. O sistema NÃO usa glassmorphism, NÃO usa `backdrop-filter`. Profundidade é comunicada via combinação de elevação sutil + outline hairline + variação de surface (primary→secondary→tertiary). Foco e seleção usam ring-shadows em brand: `0 0 0 var(--ifdl-spacing-scale-2) var(--ifdl-background-color-brand-primary)` — uma "anel vermelho" de 2px ao redor do elemento focado.

## Motion

Durações e timings vêm de `--ifdl-motion-duration-*` e `--ifdl-motion-timing-functions-*`. O par mais usado (46 referências cada) é `--ifdl-motion-duration-promptly` + `--ifdl-motion-timing-functions-ease-in-out` — toda transição de hover, color change e elevation usa essa dupla. O sistema é deliberadamente discreto em motion: sem animações decorativas, sem transitions longas. Tudo é "promptly" porque o objetivo é responsividade tátil, não espetáculo.

## Don'ts

- **Não trocar a pílula por radius retangular sem motivo semântico.** O radius pill (`9999px`) é a assinatura tátil do IFDL em CTAs — alternativas só fazem sentido em variantes `_squared_` específicas (xs/sm: 8px, md/lg: 12px).
- **Não substituir o vermelho `#eb0033` por outro tom de vermelho.** O brand color é proprietário, registrado e reconhecido. Hover sobe (`#fa5266`), pressed desce (`#c01d31`); essa é a única curva permitida.
- **Não adicionar glassmorphism / backdrop-blur.** A linguagem visual é construída sobre superfícies sólidas + elevação suave; blur quebra a leitura de fotografia colorida.
- **Não amplificar sombras.** Elevações ficam em alpha 0.08-0.16. Sombras mais densas comunicam app, não site marketing.
- **Não usar Helvetica / Arial como first-choice.** Eles são fallbacks declarados; iFood RC Textos / Titulos devem carregar primeiro com `font-display: swap`.
- **Não inventar variantes de cor fora do IFDL.** Se uma feature precisa de uma cor que não existe, escolher um par primary+secondary semântico já existente (purple, rose, orange, aqua, clube) — não criar uma nova.
- **Não usar `font-weight: 800` via token `--ifdl-font-weight-extra-bold`.** Esse token está mapeado para 400 (legado); aplicar `font-weight: 800` literal se o impacto extra-bold for necessário.
- **Não confundir `--ifdl-border-radius-re (12px)` com `--ifdl-border-radius-md (8px)`.** O `re` (regular) é específico para inputs e botões `_squared_` em md/lg; `md` é para cards. Trocar inverte a hierarquia visual.

## Coverage Notes

Esta extração captura a superfície marketing pública (parceiros.ifood.com.br landing). O IFDL completo inclui tokens para componentes que não aparecem nesta página (modal, tooltip, alert, avatar, error_text, complete form fields). Os tokens existem no CSS mas não estão exercidos pela página — qualquer port que precise desses componentes deve respeitar os primitives de radius (pill/md/re/lg), spacing (escala 4-40px), e os pares semânticos de cor (primary+secondary) já definidos. O dark theme está disponível no IFDL via `[data-theme=dark]` (text primário inverte para `#ffffff`, brand sobe para `#fa5266`), mas o site renderiza light por default — qualquer novo deploy deve manter `<meta name="theme-color" content="#ffffff">` como sinal canônico.

## Agent Implementation Contract

**Objetivo principal.** Recriar o iFood Parceiros como uma superfície IFDL operacional: branco por padrão, vermelho iFood para ação e marca, cards limpos, controles arredondados, tipografia RC Textos/Títulos e linguagem de marketplace B2B.

**Conversão Tailwind/shadcn.** Mapear `--background` para `#ffffff`, `--foreground` para `#151515`, `--primary` para `#eb0033`, `--primary-foreground` para `#ffffff`, `--secondary` para `#ffebef`, `--accent` para `#fa5266`, `--muted` para `#f5f5f5`, `--muted-foreground` para `#666666`, `--border` para `#ebebeb`, `--ring` para `#eb0033` e `--radius` para `0.5rem`. Em shadcn, substituir hover genérico por `#fa5266` e preservar botões pill quando a variante do IFDL pedir.

**Comportamento responsivo.** Em mobile, manter hierarquia B2B: blocos empilhados, CTA vermelho evidente, cards com respiro e navegação simplificada. Não ativar dark theme para esta landing sem necessidade explícita.

**Usar.** Vermelho como ação principal, superfícies brancas, pares semânticos IFDL, labels claros, e cards simples.

**Evitar.** Criar novas cores fora do IFDL, usar Helvetica como primeira fonte, transformar o sistema em app dark, exagerar sombras, ou trocar radius `re/md/lg` entre inputs, botões e cards.

**Gaps conhecidos para agentes.** A extração não cobre todos os componentes IFDL reais. Para componentes ausentes, derivar de tokens IFDL existentes e declarar a inferência no código/prompt.

---
<!-- migrated from apps/design/src/data/designs/parceiros/DESIGN.md -->