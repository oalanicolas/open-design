#!/usr/bin/env node
// render-brand-previews.mjs
//
// For every brand-* project seeded by `seed-brand-projects.mjs`, generate
// a self-contained `preview.html` that uses the brand's tokens.css and a
// minimal showcase composition (eyebrow · brand name · palette swatches ·
// CTA). The Projects panel iframes this file as the card thumbnail, so
// each card reads as the brand instead of a generic colored gradient.
//
// Flow per brand:
//   1. Read   apps/open-design/design-systems/<slug>/tokens.css
//   2. Read   apps/open-design/design-systems/<slug>/DESIGN.md (title/cat)
//   3. Try    apps/design/src/data/designs/<slug>/meta.json (richer source)
//   4. Render preview.html (tokens inlined + brand showcase)
//   5. POST   /api/projects/brand-<slug>/files { name: 'preview.html', content }
//   6. PATCH  /api/projects/brand-<slug> { metadata: { ..., entryFile: 'preview.html' } }
//
// Usage:
//   node scripts/render-brand-previews.mjs                    # dry-run
//   node scripts/render-brand-previews.mjs --apply
//   node scripts/render-brand-previews.mjs --apply --only=aiox,redpine
//   node scripts/render-brand-previews.mjs --apply --daemon=http://127.0.0.1:7456
//
// Idempotent: re-running overwrites preview.html and re-patches metadata.

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const dsRoot = path.resolve(repoRoot, 'design-systems');
const appsDesignRoot = path.resolve(repoRoot, '../design/src/data/designs');

// --- args ---
const args = process.argv.slice(2);
const APPLY = args.includes('--apply');
const ONLY = (args.find((a) => a.startsWith('--only='))?.split('=')[1] || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const DAEMON =
  args.find((a) => a.startsWith('--daemon='))?.split('=')[1] ||
  process.env.OD_DAEMON_URL ||
  'http://127.0.0.1:7456';

// --- helpers ---

function readDesignHeader(slug) {
  const filePath = path.join(dsRoot, slug, 'DESIGN.md');
  let title = null;
  let category = null;
  let blurb = null;
  if (!existsSync(filePath)) return { title, category, blurb };
  try {
    const raw = readFileSync(filePath, 'utf8');
    const m = /^#\s+(.+?)\s*$/m.exec(raw);
    if (m) title = m[1].trim();
    const c = /^>\s*Category:\s*(.+?)\s*$/m.exec(raw);
    if (c) category = c[1].trim();
    // The second blockquote line under the H1+Category is the blurb.
    const b = /^>\s*Category:[^\n]*\n>\s*\n>\s*(.+?)\s*$/m.exec(raw);
    if (b) blurb = b[1].trim();
  } catch {
    /* keep nulls */
  }
  return { title, category, blurb };
}

function readMeta(slug) {
  const candidate = path.join(appsDesignRoot, slug, 'meta.json');
  if (!existsSync(candidate)) return null;
  try {
    return JSON.parse(readFileSync(candidate, 'utf8'));
  } catch {
    return null;
  }
}

function readTokensCss(slug) {
  const filePath = path.join(dsRoot, slug, 'tokens.css');
  if (!existsSync(filePath)) return null;
  try {
    return readFileSync(filePath, 'utf8');
  } catch {
    return null;
  }
}

// Fallback for OD-native brands that ship only prose DESIGN.md (no
// tokens.css sidecar). We scan the markdown body for `- **<name>:** `#hex``
// patterns and build a synthetic :root block so the preview iframe still
// resolves --color-primary / --color-background / etc.
function deriveTokensFromMarkdown(slug) {
  const filePath = path.join(dsRoot, slug, 'DESIGN.md');
  if (!existsSync(filePath)) return null;
  let raw;
  try {
    raw = readFileSync(filePath, 'utf8');
  } catch {
    return null;
  }
  // Matches lines like:
  //   - **Background:** `#FAFAFA`
  //   - **Anthropic Near Black** (`#141413`): primary text color
  //   - **Brand:** #533afd
  const named = {};
  const lineRe =
    /\*\*([^*]{1,60})\*\*\s*[:(]\s*[`"']?(#[0-9a-fA-F]{3,8})[`"']?\b/g;
  let m;
  while ((m = lineRe.exec(raw)) !== null) {
    const key = m[1].trim().toLowerCase();
    const hex = m[2];
    if (!named[key]) named[key] = hex;
  }
  // Pull a flat list of hex codes in document order as a safety net.
  const allHex = [];
  const hexRe = /#[0-9a-fA-F]{6,8}\b/g;
  let h;
  while ((h = hexRe.exec(raw)) !== null) {
    allHex.push(h[0]);
    if (allHex.length > 30) break;
  }
  if (Object.keys(named).length === 0 && allHex.length === 0) return null;

  // Pick a value for a semantic slot by matching named keys, then fall
  // back to positional hex codes (first = primary-ish, last = bg-ish).
  const pick = (...keywords) => {
    for (const k of keywords) {
      for (const namedKey of Object.keys(named)) {
        if (namedKey.includes(k)) return named[namedKey];
      }
    }
    return null;
  };

  const primary = pick('primary', 'brand', 'accent', 'signature', 'cta');
  const background = pick('background', 'canvas', 'surface', 'paper', 'page', 'parchment');
  const foreground = pick('foreground', 'text', 'ink', 'heading', 'black', 'near black');
  const accent = pick('accent', 'secondary', 'tertiary', 'highlight');
  const muted = pick('muted', 'subtle', 'border', 'divider');

  // Fall back to positional defaults if a slot has no named match.
  const fallbackPrimary = primary || allHex[0];
  const fallbackBg = background || allHex.find((h) => /^#(f|e)/i.test(h)) || '#ffffff';
  const fallbackFg = foreground || allHex.find((h) => /^#(0|1|2|3)/.test(h)) || '#111111';
  const fallbackAccent = accent || fallbackPrimary;

  const declarations = [];
  if (fallbackPrimary) declarations.push(`  --color-primary: ${fallbackPrimary};`);
  if (fallbackBg) declarations.push(`  --color-background: ${fallbackBg};`);
  if (fallbackFg) declarations.push(`  --color-foreground: ${fallbackFg};`);
  if (fallbackAccent) declarations.push(`  --color-accent: ${fallbackAccent};`);
  if (muted) declarations.push(`  --color-muted-foreground: ${muted};`);

  if (declarations.length === 0) return null;
  return `/* Derived from DESIGN.md prose — no tokens.css sidecar. */\n:root {\n${declarations.join('\n')}\n}\n`;
}

function deriveGlyph(name, slug) {
  const first = (name || slug || '?').trim();
  if (!first) return '?';
  // Multi-word: take initials of first two words
  const parts = first.split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return first[0].toUpperCase();
}

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildPreviewHtml({ slug, name, category, blurb, glyph, tokensCss }) {
  const safeName = escapeHtml(name);
  const safeSlug = escapeHtml(slug);
  const safeCategory = escapeHtml(category || '');
  const safeBlurb = escapeHtml(blurb || '');
  const safeGlyph = escapeHtml(glyph || safeName[0] || '?');

  // We intentionally inline tokens.css here so the preview is fully
  // self-contained — the daemon serves project files independently of
  // the design-systems dir, and we don't want the iframe to depend on
  // a sibling stylesheet that may not be reachable.
  const inlineTokens = tokensCss || ':root {}';

  // Design notes for v2 (after thumb dimension audit):
  //   - Card thumb in DesignsTab is ~400x180 visible; iframe is `width: 250%;
  //     height: 250%; transform: scale(0.4)` (index.css:8463), so the page
  //     inside renders at ~1000x450 viewport. Body must be responsive (vw/vh)
  //     to avoid being clipped or leaving empty bands.
  //   - The visible top ~280px of the body is what carries the brand
  //     signature in the card. Primary color MUST appear here — relegating
  //     it to swatches/CTA at the bottom (v1) reads as monochrome.
  //   - Split layout: 60% left = brand statement on bg/fg; 40% right = solid
  //     primary panel with the brand glyph. Both signature color and brand
  //     name visible regardless of crop.
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${safeName} — preview</title>
<style>
${inlineTokens}

* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; overflow: hidden; width: 100%; height: 100%; }
body {
  background: var(--color-background, var(--color-surface, #fafafa));
  color: var(--color-foreground, var(--color-text, #111));
  font-family: var(--font-body, var(--font-display, system-ui, -apple-system, sans-serif));
  display: grid;
  grid-template-columns: 1fr 36%;
  width: 100vw;
  height: 100vh;
  position: relative;
}
.left {
  padding: 6% 5% 5% 6%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 4%;
  min-width: 0;
  overflow: hidden;
}
.eyebrow {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: clamp(12px, 1.6vw, 18px);
  text-transform: uppercase;
  letter-spacing: 0.22em;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, monospace);
  color: var(--color-primary, var(--color-foreground, currentColor));
  font-weight: 600;
}
.eyebrow .dot {
  width: 0.8em;
  height: 0.8em;
  background: var(--color-primary, var(--color-foreground, currentColor));
  border-radius: var(--radius-sm, 2px);
}
h1 {
  font-family: var(--font-display, var(--font-body, system-ui, sans-serif));
  font-weight: var(--type-display-weight, 700);
  font-size: clamp(56px, 11vw, 144px);
  line-height: 0.92;
  letter-spacing: -0.03em;
  margin: 0;
  word-break: break-word;
  hyphens: auto;
}
.sub {
  font-size: clamp(14px, 1.8vw, 22px);
  line-height: 1.35;
  max-width: 92%;
  opacity: 0.7;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.swatches {
  display: flex;
  gap: 8px;
  align-items: center;
}
.sw {
  width: clamp(20px, 2.6vw, 40px);
  height: clamp(20px, 2.6vw, 40px);
  border-radius: var(--radius-sm, 4px);
  border: 1px solid color-mix(in srgb, var(--color-foreground, #000) 10%, transparent);
}
.right {
  background: var(--color-primary, var(--color-foreground, #111));
  color: var(--color-primary-foreground, var(--color-background, #fff));
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}
.glyph {
  font-family: var(--font-display, var(--font-body, system-ui, sans-serif));
  font-weight: 700;
  font-size: clamp(80px, 18vw, 240px);
  line-height: 1;
  letter-spacing: -0.04em;
}
.accent-bar {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: clamp(6px, 1.2vw, 14px);
  background: var(--color-accent, var(--color-tertiary, var(--color-foreground, currentColor)));
  opacity: 0.85;
}
</style>
</head>
<body>
  <div class="left">
    <div class="eyebrow">
      <span class="dot"></span>
      <span>${safeSlug}${safeCategory ? ' · ' + safeCategory : ''}</span>
    </div>
    <h1>${safeName}</h1>
    ${safeBlurb ? `<div class="sub">${safeBlurb}</div>` : ''}
    <div class="swatches">
      <div class="sw" style="background:var(--color-primary)"></div>
      <div class="sw" style="background:var(--color-accent, var(--color-tertiary, var(--color-secondary, var(--color-foreground))))"></div>
      <div class="sw" style="background:var(--color-foreground, var(--color-text))"></div>
      <div class="sw" style="background:var(--color-background, var(--color-surface)); border-color: color-mix(in srgb, var(--color-foreground, #000) 22%, transparent);"></div>
    </div>
  </div>
  <div class="right">
    <div class="glyph">${safeGlyph}</div>
    <div class="accent-bar"></div>
  </div>
</body>
</html>
`;
}

async function api(method, pathPart, body) {
  const url = `${DAEMON}${pathPart}`;
  const init = {
    method,
    headers: { 'content-type': 'application/json' },
  };
  if (body !== undefined) init.body = JSON.stringify(body);
  const res = await fetch(url, init);
  const txt = await res.text();
  let json = null;
  try {
    json = txt ? JSON.parse(txt) : null;
  } catch {
    /* leave as text */
  }
  return { status: res.status, ok: res.ok, body: json ?? txt };
}

async function listBrandProjects() {
  const { ok, body } = await api('GET', '/api/projects');
  if (!ok || !body?.projects) return [];
  return body.projects.filter((p) => p.id.startsWith('brand-'));
}

// --- main ---

console.log('───────────────────────────────────────────────');
console.log(' render-brand-previews');
console.log('───────────────────────────────────────────────');
console.log(` daemon : ${DAEMON}`);
console.log(` dsRoot : ${dsRoot}`);
console.log(` mode   : ${APPLY ? 'APPLY' : 'DRY-RUN'}`);
console.log('───────────────────────────────────────────────');
console.log('');

// Health check
try {
  const health = await api('GET', '/api/health');
  if (!health.ok) {
    console.error(`[preview] daemon not reachable at ${DAEMON} (${health.status})`);
    process.exit(3);
  }
} catch (e) {
  console.error(`[preview] daemon not reachable at ${DAEMON} — ${e.message}`);
  process.exit(3);
}

const allBrandProjects = await listBrandProjects();
const selected = ONLY.length
  ? allBrandProjects.filter((p) => ONLY.includes(p.id.replace(/^brand-/, '')))
  : allBrandProjects;

console.log(`[preview] ${selected.length} brand projects to process${ONLY.length ? ` (filtered from ${allBrandProjects.length})` : ''}`);
console.log('');

const stats = {
  rendered: 0,
  uploaded: 0,
  patched: 0,
  no_tokens: 0,
  errors: 0,
};

for (const project of selected) {
  const slug = project.id.replace(/^brand-/, '');
  // The project id was created with cleanSlug = slug.replace(/[^A-Za-z0-9._-]/g, '-')
  // so we need both the project-id-slug and the original ds-folder-slug.
  // Try original first, fall back to the project-id derivation.
  const dsSlug = existsSync(path.join(dsRoot, slug))
    ? slug
    : readdirSync(dsRoot, { withFileTypes: true })
        .find((e) =>
          e.isDirectory()
          && e.name.replace(/[^A-Za-z0-9._-]/g, '-') === slug,
        )?.name || slug;

  let tokensCss = readTokensCss(dsSlug);
  let tokensSource = 'tokens.css';
  if (!tokensCss) {
    // Fallback: derive a minimal :root block from the markdown prose
    // (named "**Background:** `#fff`" + positional hex codes) so the
    // 79 OD-native brands without sidecar still render branded.
    tokensCss = deriveTokensFromMarkdown(dsSlug);
    tokensSource = 'derived-from-prose';
  }
  if (!tokensCss) {
    console.log(`  SKIP    ${project.id.padEnd(40)} (no tokens.css and no derivable hex codes in DESIGN.md)`);
    stats.no_tokens++;
    continue;
  }
  const { title, category, blurb } = readDesignHeader(dsSlug);
  const meta = readMeta(dsSlug);

  const name =
    project.metadata?.brand?.title ||
    title ||
    meta?.name ||
    dsSlug;
  const cat = category || meta?.cat || project.metadata?.brand?.category || '';
  const blurbText = blurb || meta?.blurb || '';
  const glyph = meta?.glyph || deriveGlyph(name, dsSlug);

  const html = buildPreviewHtml({
    slug: dsSlug,
    name,
    category: cat,
    blurb: blurbText,
    glyph,
    tokensCss,
  });

  if (!APPLY) {
    console.log(`  WOULD   ${project.id.padEnd(40)} → preview.html (${html.length} bytes) glyph="${glyph}"`);
    stats.rendered++;
    continue;
  }

  // Upload file
  const upload = await api('POST', `/api/projects/${project.id}/files`, {
    name: 'preview.html',
    content: html,
    encoding: 'utf8',
  });
  if (!upload.ok) {
    console.error(`  ERROR   ${project.id.padEnd(40)} upload failed: ${upload.status} ${JSON.stringify(upload.body)}`);
    stats.errors++;
    continue;
  }
  stats.uploaded++;

  // Patch metadata with entryFile so projectCover() returns kind="html"
  const newMeta = {
    ...(project.metadata || {}),
    entryFile: 'preview.html',
    kind: project.metadata?.kind || 'brand-template',
  };
  const patch = await api('PATCH', `/api/projects/${project.id}`, {
    metadata: newMeta,
  });
  if (!patch.ok) {
    console.error(`  WARN    ${project.id.padEnd(40)} patch failed: ${patch.status} ${JSON.stringify(patch.body)}`);
    stats.errors++;
    continue;
  }
  stats.patched++;
  stats.rendered++;
  console.log(`  OK      ${project.id.padEnd(40)} → preview.html · glyph="${glyph}" · ${tokensSource}`);
}

console.log('');
console.log('───────────────────────────────────────────────');
console.log(' Summary');
console.log('───────────────────────────────────────────────');
console.log(`  rendered          : ${stats.rendered}`);
console.log(`  uploaded          : ${stats.uploaded}`);
console.log(`  patched           : ${stats.patched}`);
console.log(`  skipped (no css)  : ${stats.no_tokens}`);
console.log(`  errors            : ${stats.errors}`);
console.log('───────────────────────────────────────────────');
if (!APPLY) {
  console.log('');
  console.log(' DRY-RUN — re-run with --apply to upload + patch.');
}
process.exit(stats.errors > 0 ? 1 : 0);
