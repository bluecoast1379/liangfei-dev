import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const DOCS_DIR = path.join(ROOT, 'content/docs');

const VALID_STATUS = new Set(['verified', 'experimental', 'deprecated']);
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

async function collectDocs(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectDocs(full)));
    } else if (entry.isFile() && /\.(mdx?|json)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

function parseSimpleFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---/);
  if (!match) return null;
  const map = {};
  for (const line of match[1].split('\n')) {
    const kv = line.match(/^([A-Za-z0-9_]+):\s*(.*)$/);
    if (!kv) continue;
    map[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '');
  }
  return map;
}

const files = await collectDocs(DOCS_DIR);
const errors = [];
const warnings = [];
const mdxFiles = new Set();

for (const file of files) {
  const rel = path.relative(DOCS_DIR, file);
  const raw = await readFile(file, 'utf8');

  if (file.endsWith('.json')) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed.pages && !Array.isArray(parsed.pages)) {
        errors.push(`${rel}: "pages" must be an array`);
      }
    } catch (err) {
      errors.push(`${rel}: invalid JSON (${err.message})`);
    }
    continue;
  }

  mdxFiles.add(rel);
  const fm = parseSimpleFrontmatter(raw);
  if (!fm) {
    errors.push(`${rel}: missing YAML frontmatter`);
    continue;
  }
  if (!fm.title) errors.push(`${rel}: missing frontmatter "title"`);
  if (!fm.description) errors.push(`${rel}: missing frontmatter "description"`);
  if (fm.status && !VALID_STATUS.has(fm.status)) {
    errors.push(`${rel}: invalid status "${fm.status}"`);
  }
  if (fm.verifiedAt && !DATE_RE.test(fm.verifiedAt)) {
    errors.push(`${rel}: verifiedAt must be YYYY-MM-DD (got "${fm.verifiedAt}")`);
  }
}

for (const rel of mdxFiles) {
  if (/\.([a-z]{2}(?:-[A-Z]{2})?)\.mdx$/.test(rel)) continue;
  const enSibling = rel.replace(/\.mdx$/, '.en.mdx');
  if (!mdxFiles.has(enSibling)) {
    warnings.push(`Missing English translation sibling: content/docs/${enSibling}`);
  }
}

if (warnings.length > 0) {
  console.warn('Content warnings:');
  for (const w of warnings) console.warn(`  - ${w}`);
}

if (errors.length > 0) {
  console.error('Content validation failed:');
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`Content validation passed (${mdxFiles.size} MDX files checked).`);
