#!/usr/bin/env node
// seed-brand-projects.mjs
//
// Create one OD project per design system under `design-systems/<slug>/`.
// The Projects panel then surfaces every brand as a ready-to-open card,
// preconfigured with its DESIGN.md + tokens.css and a starter prompt.
//
// Usage:
//   pnpm tools-dev status                                 # daemon must be up
//   node scripts/seed-brand-projects.mjs                  # dry-run
//   node scripts/seed-brand-projects.mjs --apply          # write to daemon
//   node scripts/seed-brand-projects.mjs --apply --clear  # remove brand-* first
//   node scripts/seed-brand-projects.mjs --apply --only=aiox,redpine,anthropic
//   node scripts/seed-brand-projects.mjs --apply --daemon=http://127.0.0.1:7456
//   node scripts/seed-brand-projects.mjs --apply --skill=web-prototype
//
// Project ids are stable: `brand-<slug>`. Re-running is idempotent — the
// daemon's POST /api/projects rejects duplicate ids, so seeded brands are
// skipped silently on the second run. Use --clear to wipe and re-seed.

import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const dsRoot = path.resolve(repoRoot, 'design-systems');

// --- args ---
const args = process.argv.slice(2);
const APPLY = args.includes('--apply');
const CLEAR = args.includes('--clear');
const ONLY = (args.find((a) => a.startsWith('--only='))?.split('=')[1] || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const DAEMON =
  args.find((a) => a.startsWith('--daemon='))?.split('=')[1] ||
  process.env.OD_DAEMON_URL ||
  'http://127.0.0.1:7456';
const FORCED_SKILL =
  args.find((a) => a.startsWith('--skill='))?.split('=')[1] || null;

// --- helpers ---

function readH1AndCategory(filePath) {
  let title = null;
  let category = null;
  try {
    const raw = readFileSync(filePath, 'utf8');
    const m = /^#\s+(.+?)\s*$/m.exec(raw);
    if (m) title = m[1].trim();
    const c = /^>\s*Category:\s*(.+?)\s*$/m.exec(raw);
    if (c) category = c[1].trim();
  } catch {
    /* keep nulls */
  }
  return { title, category };
}

// Parse the brand's tokens.css OR fall back to scraping hex codes from
// the DESIGN.md prose. Returns the four signature swatches the Projects
// panel needs to render a brand-faithful thumb (primary, background,
// foreground, accent). Nulls are honest — never substitute a universal
// fallback per `.claude/rules/extraction-no-fallbacks.md`.
function readBrandSwatches(slug) {
  const out = {
    primary: null,
    background: null,
    foreground: null,
    accent: null,
  };

  // Path 1: tokens.css sidecar (post-migration brands)
  const cssPath = path.join(dsRoot, slug, 'tokens.css');
  if (existsSync(cssPath)) {
    let css = '';
    try {
      css = readFileSync(cssPath, 'utf8');
    } catch {
      /* leave empty, fall through to prose path */
    }
    if (css) {
      const grab = (...names) => {
        for (const name of names) {
          const re = new RegExp(`--${name}\\s*:\\s*([^;]+);`);
          const m = re.exec(css);
          if (!m) continue;
          const value = m[1].trim();
          if (/^#[0-9a-fA-F]{3,8}$/.test(value)) return value;
          if (/^(rgb|rgba|hsl|hsla|oklch)\(/i.test(value)) return value;
        }
        return null;
      };
      out.primary = grab('color-primary');
      out.background = grab('color-background', 'color-surface', 'color-canvas');
      out.foreground = grab('color-foreground', 'color-text', 'color-ink');
      out.accent = grab('color-accent', 'color-tertiary', 'color-secondary');
      if (out.primary && out.background) return out;
    }
  }

  // Path 2: scrape hex codes from DESIGN.md prose. Covers the OD-native
  // brands curated as prose (e.g. "**Accent:** `#2F6FEB`").
  const mdPath = path.join(dsRoot, slug, 'DESIGN.md');
  if (!existsSync(mdPath)) return out;
  let raw = '';
  try {
    raw = readFileSync(mdPath, 'utf8');
  } catch {
    return out;
  }

  // Match patterns like `- **Background:** \`#FAFAFA\`` and
  // `**Anthropic Near Black** (\`#141413\`)` and `Accent: #2F6FEB`.
  const named = {};
  const namedRe =
    /\*\*([^*]{1,60})\*\*\s*[:(]\s*[`"']?(#[0-9a-fA-F]{3,8})[`"']?\b/g;
  let m;
  while ((m = namedRe.exec(raw)) !== null) {
    const key = m[1].trim().toLowerCase();
    if (!named[key]) named[key] = m[2];
  }
  // Positional list of hex codes in document order — safety net when
  // named patterns don't cover the slot.
  const positional = [];
  const hexRe = /#[0-9a-fA-F]{6,8}\b/g;
  let h;
  while ((h = hexRe.exec(raw)) !== null && positional.length < 30) {
    positional.push(h[0]);
  }

  const pick = (...keywords) => {
    for (const k of keywords) {
      for (const key of Object.keys(named)) {
        if (key.includes(k)) return named[key];
      }
    }
    return null;
  };

  out.primary =
    out.primary ||
    pick('primary', 'brand', 'signature', 'cta', 'accent') ||
    positional[0] ||
    null;
  out.background =
    out.background ||
    pick('background', 'canvas', 'surface', 'paper', 'page', 'parchment') ||
    // Bias background toward the lightest extracted color in prose.
    positional.find((c) => /^#(f|e|d)/i.test(c)) ||
    null;
  out.foreground =
    out.foreground ||
    pick('foreground', 'text', 'ink', 'heading', 'near black', 'black') ||
    positional.find((c) => /^#(0|1|2|3)/.test(c)) ||
    null;
  out.accent =
    out.accent ||
    pick('accent', 'secondary', 'tertiary', 'highlight') ||
    out.primary ||
    null;

  return out;
}

function brandsFromDisk() {
  return readdirSync(dsRoot, { withFileTypes: true })
    .filter((e) => e.isDirectory() && !e.name.startsWith('_'))
    .map((e) => e.name)
    .filter((slug) => existsSync(path.join(dsRoot, slug, 'DESIGN.md')))
    .sort();
}

function buildProjectPayload(slug, title, category) {
  let displayName = (title || slug).trim();
  // OD-native systems prefix titles with "Design System Inspired by X" —
  // strip so we end up with a clean brand name in the Projects card.
  displayName = displayName.replace(/^Design System Inspired by\s+/i, '').trim();
  // Some titles already end with "Brand" / "Design System" — don't double up.
  const alreadyBranded = /\b(brand|design system|brandbook|guide)\b/i.test(displayName);
  const projectName = alreadyBranded ? displayName : `${displayName} Brand`;
  const cleanSlug = slug.replace(/[^A-Za-z0-9._-]/g, '-');
  return {
    id: `brand-${cleanSlug}`,
    name: projectName,
    skillId: FORCED_SKILL,
    designSystemId: slug,
    pendingPrompt: [
      `Renderize uma landing page de produto na linguagem visual ${displayName}.`,
      'Use as cores e tipografia do design system selecionado.',
      'Inclua: hero, 3 features, prova social, pricing simples, CTA final, footer.',
    ].join(' '),
    metadata: {
      kind: 'brand-template',
      seeded: true,
      source: 'seed-brand-projects.mjs',
      brand: {
        slug,
        title: displayName,
        category: category || 'Uncategorized',
        // Inject the brand's signature colors so the Projects panel can
        // render a brand-faithful gradient instead of the hash-derived
        // pastel default in DesignsTab.tsx::projectCover().
        swatches: readBrandSwatches(slug),
      },
    },
  };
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

async function listExistingBrandProjects() {
  const { ok, body } = await api('GET', '/api/projects');
  if (!ok || !body?.projects) return [];
  return body.projects.filter((p) =>
    typeof p.id === 'string' && p.id.startsWith('brand-'),
  );
}

// --- main ---

const all = brandsFromDisk();
const selected = ONLY.length ? all.filter((b) => ONLY.includes(b)) : all;

if (ONLY.length) {
  const missing = ONLY.filter((b) => !all.includes(b));
  if (missing.length) {
    console.warn(`[seed] --only requested but missing: ${missing.join(', ')}`);
  }
}

console.log('───────────────────────────────────────────────');
console.log(' seed-brand-projects');
console.log('───────────────────────────────────────────────');
console.log(` daemon : ${DAEMON}`);
console.log(` dsRoot : ${dsRoot}`);
console.log(
  ` mode   : ${APPLY ? 'APPLY' : 'DRY-RUN'}${CLEAR ? ' (with --clear)' : ''}`,
);
console.log(` brands : ${selected.length}${ONLY.length ? ` (filtered from ${all.length})` : ''}`);
console.log(` skill  : ${FORCED_SKILL ?? '(null — user picks per project)'}`);
console.log('───────────────────────────────────────────────');
console.log('');

// Health check first — fail fast if daemon isn't up
try {
  const health = await api('GET', '/api/health');
  if (!health.ok) {
    console.error(`[seed] daemon not reachable at ${DAEMON} (${health.status})`);
    process.exit(3);
  }
} catch (e) {
  console.error(`[seed] daemon not reachable at ${DAEMON} — ${e.message}`);
  console.error('       start it with: pnpm tools-dev run web --daemon-port 7456 --web-port 7457');
  process.exit(3);
}

const stats = {
  created: 0,
  skipped_exists: 0,
  cleared: 0,
  errors: 0,
};

if (CLEAR) {
  const existing = await listExistingBrandProjects();
  console.log(`[clear] ${existing.length} existing brand-* projects`);
  for (const p of existing) {
    if (!APPLY) {
      console.log(`  WOULD-DELETE ${p.id}`);
      continue;
    }
    const r = await api('DELETE', `/api/projects/${p.id}`);
    if (r.ok) {
      stats.cleared++;
      console.log(`  DELETED ${p.id}`);
    } else {
      stats.errors++;
      console.error(`  ERROR  ${p.id}: ${r.status} ${JSON.stringify(r.body)}`);
    }
  }
  console.log('');
}

// Lookup existing ids in one go so we can label skips
const existingIds = new Set(
  (await listExistingBrandProjects()).map((p) => p.id),
);

for (const slug of selected) {
  const designPath = path.join(dsRoot, slug, 'DESIGN.md');
  const { title, category } = readH1AndCategory(designPath);
  const payload = buildProjectPayload(slug, title, category);

  if (existingIds.has(payload.id) && !CLEAR) {
    console.log(`  SKIP      ${payload.id.padEnd(40)} (already seeded)`);
    stats.skipped_exists++;
    continue;
  }

  if (!APPLY) {
    console.log(`  WOULD-CREATE ${payload.id.padEnd(40)} → ${payload.name} [${payload.metadata.brand.category}]`);
    stats.created++;
    continue;
  }

  const r = await api('POST', '/api/projects', payload);
  if (r.ok) {
    stats.created++;
    console.log(`  CREATED   ${payload.id.padEnd(40)} → ${payload.name} [${payload.metadata.brand.category}]`);
  } else if (r.status === 409 || (typeof r.body === 'object' && /already/i.test(r.body?.error ?? ''))) {
    stats.skipped_exists++;
    console.log(`  SKIP      ${payload.id.padEnd(40)} (conflict: already exists)`);
  } else {
    stats.errors++;
    console.error(`  ERROR     ${payload.id.padEnd(40)} → ${r.status} ${JSON.stringify(r.body)}`);
  }
}

console.log('');
console.log('───────────────────────────────────────────────');
console.log(' Summary');
console.log('───────────────────────────────────────────────');
console.log(`  created          : ${stats.created}`);
console.log(`  skipped (exists) : ${stats.skipped_exists}`);
console.log(`  cleared          : ${stats.cleared}`);
console.log(`  errors           : ${stats.errors}`);
console.log('───────────────────────────────────────────────');
if (!APPLY) {
  console.log('');
  console.log(' DRY-RUN — no API calls beyond /api/health and /api/projects (GET).');
  console.log(' Re-run with --apply to seed the daemon.');
}
process.exit(stats.errors > 0 ? 1 : 0);
