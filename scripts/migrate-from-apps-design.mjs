#!/usr/bin/env node
// migrate-from-apps-design.mjs
//
// Migrate all brand design systems from `apps/design/src/data/designs/<slug>/`
// into `apps/open-design/design-systems/<slug>/` in OD-compatible format.
//
// For each brand:
//   1. Parse the source DESIGN.md (YAML frontmatter + markdown body)
//   2. Read meta.json (name / cat / blurb) for human-readable header
//   3. Emit a new DESIGN.md with `# Title` + `> Category: ...` blockquote
//      so the OD loader (apps/daemon/src/design-systems.ts) parses it
//   4. Emit a tokens.css sidecar derived from the YAML token blocks
//   5. Back up any pre-existing DESIGN.md as DESIGN.legacy.md (first run only)
//
// Usage:
//   node scripts/migrate-from-apps-design.mjs --dry-run
//   node scripts/migrate-from-apps-design.mjs --apply
//   node scripts/migrate-from-apps-design.mjs --apply --only=stripe,vercel,aiox
//   node scripts/migrate-from-apps-design.mjs --apply --source=../design/src/data/designs
//
// Source layout (apps/design):
//   <slug>/DESIGN.md   YAML frontmatter (colors, fonts, typography, spacing,
//                      rounded, shadows, components, ...) + ## sections
//   <slug>/meta.json   { id, name, cat, blurb, hero, glyph, sourceUrl, ... }
//   <slug>/fonts.json  optional font metadata
//
// Target layout (apps/open-design):
//   design-systems/<slug>/DESIGN.md        OD-shaped (H1 + Category blockquote)
//   design-systems/<slug>/tokens.css       :root { --color-* / --font-* / ... }
//   design-systems/<slug>/DESIGN.legacy.md backup of any prior OD file (1st run)

import {
  readFileSync,
  writeFileSync,
  mkdirSync,
  readdirSync,
  existsSync,
  statSync,
  copyFileSync,
} from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const YAML = require('yaml');

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');

// --- args ---
const args = process.argv.slice(2);
const APPLY = args.includes('--apply');
const DRY = !APPLY || args.includes('--dry-run');
const ONLY = (args.find((a) => a.startsWith('--only='))?.split('=')[1] || '')
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);
const SOURCE_ARG = args.find((a) => a.startsWith('--source='))?.split('=')[1];
const sourceRoot = SOURCE_ARG
  ? path.resolve(repoRoot, SOURCE_ARG)
  : path.resolve(repoRoot, '../design/src/data/designs');
const targetRoot = path.resolve(repoRoot, 'design-systems');

// --- helpers ---

function parseDesignMd(raw) {
  if (!raw.startsWith('---\n')) return { frontmatter: {}, body: raw.trim() };
  const end = raw.indexOf('\n---', 4);
  if (end < 0) return { frontmatter: {}, body: raw.trim() };
  const yamlText = raw.slice(4, end);
  const body = raw.slice(end + 4).trim();
  let frontmatter = {};
  try {
    frontmatter = YAML.parse(yamlText) || {};
  } catch (e) {
    frontmatter = { _parseError: e.message };
  }
  return { frontmatter, body };
}

function buildDesignMd(slug, frontmatter, meta, body) {
  const name =
    meta.name ||
    frontmatter.name ||
    slug.replace(/[-_]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const category = meta.cat || frontmatter.category || 'Uncategorized';
  const blurb =
    meta.blurb || frontmatter.description || frontmatter.summary || '';

  const out = [];
  out.push(`# ${name}`);
  out.push('');
  out.push(`> Category: ${category}`);
  if (blurb) {
    out.push(`>`);
    out.push(`> ${blurb}`);
  }
  out.push('');

  // Quick-reference token summary so the OD loader can scrape swatches
  // and the agent has high-signal palette up front before the long body.
  const colors = frontmatter.colors;
  if (colors && typeof colors === 'object') {
    out.push('## Palette');
    out.push('');
    const named = Object.entries(colors)
      .filter(
        ([, v]) =>
          typeof v === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(v.trim()),
      )
      .slice(0, 18);
    for (const [key, value] of named) {
      out.push(`- **${key}:** \`${value}\``);
    }
    out.push('');
  }

  // Append the existing markdown body verbatim — apps/design files
  // already ship rich ## 1–10 narrative sections we want to preserve.
  if (body) {
    out.push(body);
    out.push('');
  }

  // Fallback: if no narrative body, derive sections from YAML
  if (!body) {
    out.push(...buildSectionsFromYaml(frontmatter));
  }

  // Provenance footer so the next round-trip is unambiguous.
  out.push('');
  out.push('---');
  out.push(
    `<!-- migrated from apps/design/src/data/designs/${slug}/DESIGN.md -->`,
  );

  return out.join('\n').replace(/\n{3,}/g, '\n\n');
}

function flatten(obj, prefix, depth = 0) {
  const out = [];
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return out;
  if (depth > 3) return out;
  for (const [rawKey, value] of Object.entries(obj)) {
    if (value === null || value === undefined) continue;
    const key = String(rawKey)
      .replace(/[^a-zA-Z0-9-]/g, '-')
      .replace(/-+/g, '-')
      .toLowerCase();
    const slug = `${prefix}-${key}`;
    if (typeof value === 'object' && !Array.isArray(value)) {
      out.push(...flatten(value, slug, depth + 1));
    } else if (typeof value === 'string' || typeof value === 'number') {
      out.push([slug, String(value)]);
    }
  }
  return out;
}

function emitBlock(lines, header, pairs) {
  if (!pairs.length) return;
  lines.push(`  /* ${header} */`);
  for (const [k, v] of pairs) {
    lines.push(`  --${k}: ${v};`);
  }
  lines.push('');
}

function buildTokensCss(slug, frontmatter) {
  const lines = [];
  lines.push('/**');
  lines.push(` * ${slug} — Design Tokens`);
  lines.push(
    ` * Auto-generated from apps/design/src/data/designs/${slug}/DESIGN.md`,
  );
  lines.push(
    ' * Source of truth: upstream YAML frontmatter. Do not edit by hand.',
  );
  lines.push(
    ' * Regenerate via `node scripts/migrate-from-apps-design.mjs --apply`.',
  );
  lines.push(' */');
  lines.push('');
  lines.push(':root {');

  emitBlock(lines, 'Colors', flatten(frontmatter.colors, 'color'));
  emitBlock(lines, 'Dark colors', flatten(frontmatter.dark, 'color-dark'));
  emitBlock(lines, 'Fonts', flatten(frontmatter.fonts, 'font'));
  emitBlock(lines, 'Typography', flatten(frontmatter.typography, 'type'));
  emitBlock(lines, 'Spacing', flatten(frontmatter.spacing, 'space'));
  emitBlock(lines, 'Radius', flatten(frontmatter.rounded, 'radius'));
  emitBlock(lines, 'Shadows', flatten(frontmatter.shadows, 'shadow'));
  emitBlock(
    lines,
    'Shadows inset',
    flatten(frontmatter.shadows_inset, 'shadow-inset'),
  );
  emitBlock(lines, 'Motion', flatten(frontmatter.motion, 'motion'));
  emitBlock(lines, 'Elevation', flatten(frontmatter.elevation, 'elev'));

  // Drop trailing empty line before the closing brace
  while (lines.length && lines[lines.length - 1] === '') lines.pop();
  lines.push('}');
  lines.push('');
  return lines.join('\n');
}

function buildSectionsFromYaml(fm) {
  const out = [];
  if (fm.colors && typeof fm.colors === 'object') {
    out.push('## Color Palette & Roles');
    out.push('');
    for (const [key, value] of Object.entries(fm.colors)) {
      if (typeof value === 'string') {
        out.push(`- **${key}:** \`${value}\``);
      }
    }
    out.push('');
  }
  if (fm.fonts && typeof fm.fonts === 'object') {
    out.push('## Typography');
    out.push('');
    for (const [key, value] of Object.entries(fm.fonts)) {
      const v = typeof value === 'string' ? value : value?.stack;
      if (v) out.push(`- **${key}:** \`${v}\``);
    }
    out.push('');
  }
  return out;
}

// --- discover brands ---

function discoverBrands(root) {
  let entries = [];
  try {
    entries = readdirSync(root, { withFileTypes: true });
  } catch (e) {
    console.error(`[migrate] cannot read source root ${root}: ${e.message}`);
    process.exit(3);
  }
  return entries
    .filter((e) => e.isDirectory())
    .map((e) => e.name)
    .filter((n) => !n.startsWith('_'))
    .filter((n) =>
      existsSync(path.join(root, n, 'DESIGN.md')),
    )
    .sort();
}

// --- main ---

if (!existsSync(sourceRoot)) {
  console.error(`[migrate] source root not found: ${sourceRoot}`);
  process.exit(3);
}
if (!existsSync(targetRoot)) {
  console.error(`[migrate] target root not found: ${targetRoot}`);
  process.exit(3);
}

const allBrands = discoverBrands(sourceRoot);
const selected = ONLY.length
  ? allBrands.filter((b) => ONLY.includes(b))
  : allBrands;

if (ONLY.length) {
  const missing = ONLY.filter((b) => !allBrands.includes(b));
  if (missing.length) {
    console.warn(`[migrate] --only requested but missing: ${missing.join(', ')}`);
  }
}

console.log('───────────────────────────────────────────────');
console.log(' migrate-from-apps-design');
console.log('───────────────────────────────────────────────');
console.log(` source : ${sourceRoot}`);
console.log(` target : ${targetRoot}`);
console.log(` mode   : ${APPLY ? 'APPLY' : 'DRY-RUN'}`);
console.log(` brands : ${selected.length}${ONLY.length ? ` (filtered from ${allBrands.length})` : ''}`);
console.log('───────────────────────────────────────────────');
console.log('');

const stats = {
  created: 0,
  overwritten: 0,
  backed_up: 0,
  tokens_generated: 0,
  errors: 0,
  parse_warnings: 0,
};

for (const slug of selected) {
  const srcDir = path.join(sourceRoot, slug);
  const tgtDir = path.join(targetRoot, slug);
  const designMdSrc = path.join(srcDir, 'DESIGN.md');
  const metaJsonSrc = path.join(srcDir, 'meta.json');

  try {
    const raw = readFileSync(designMdSrc, 'utf8');
    const meta = existsSync(metaJsonSrc)
      ? JSON.parse(readFileSync(metaJsonSrc, 'utf8'))
      : {};
    const { frontmatter, body } = parseDesignMd(raw);

    if (frontmatter._parseError) {
      console.warn(`  ! ${slug}: YAML parse warning — ${frontmatter._parseError}`);
      stats.parse_warnings++;
    }

    const newDesignMd = buildDesignMd(slug, frontmatter, meta, body);
    const tokensCss = buildTokensCss(slug, frontmatter);

    const tgtDesignMd = path.join(tgtDir, 'DESIGN.md');
    const tgtTokensCss = path.join(tgtDir, 'tokens.css');
    const legacyPath = path.join(tgtDir, 'DESIGN.legacy.md');

    const targetExists = existsSync(tgtDesignMd);
    const legacyExists = existsSync(legacyPath);

    const verb = targetExists ? 'OVERWRITE' : 'CREATE';
    const backupNote =
      targetExists && !legacyExists ? ' (+legacy backup)' : '';
    console.log(`  ${verb.padEnd(10)} ${slug}${backupNote}`);

    if (APPLY) {
      mkdirSync(tgtDir, { recursive: true });
      if (targetExists && !legacyExists) {
        copyFileSync(tgtDesignMd, legacyPath);
        stats.backed_up++;
      }
      writeFileSync(tgtDesignMd, newDesignMd);
      writeFileSync(tgtTokensCss, tokensCss);
      if (targetExists) stats.overwritten++;
      else stats.created++;
      stats.tokens_generated++;
    } else {
      if (targetExists) stats.overwritten++;
      else stats.created++;
    }
  } catch (e) {
    console.error(`  ERROR      ${slug}: ${e.message}`);
    stats.errors++;
  }
}

console.log('');
console.log('───────────────────────────────────────────────');
console.log(' Summary');
console.log('───────────────────────────────────────────────');
console.log(`  created           : ${stats.created}`);
console.log(`  overwritten       : ${stats.overwritten}`);
console.log(`  legacy backups    : ${stats.backed_up}`);
console.log(`  tokens.css        : ${stats.tokens_generated}`);
console.log(`  parse warnings    : ${stats.parse_warnings}`);
console.log(`  errors            : ${stats.errors}`);
console.log('───────────────────────────────────────────────');
if (DRY) {
  console.log('');
  console.log(' DRY-RUN — no files written. Re-run with --apply to commit.');
}
process.exit(stats.errors > 0 ? 1 : 0);
