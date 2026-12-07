import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

const IGNORE_DIRS = new Set([
  '.git',
  'node_modules',
  'dist',
  '.output',
  '.source',
  '.tanstack',
  '.wrangler',
  '.vite',
]);

const IGNORE_FILES = new Set(['pnpm-lock.yaml']);

const SECRET_RULES = [
  { name: 'Private key block', regex: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { name: 'OpenAI/Anthropic style API key', regex: /\bsk-(?:proj-|ant-)?[A-Za-z0-9_-]{24,}\b/ },
  { name: 'GitHub PAT', regex: /\b(?:ghp|gho|ghu|ghs|ghr)_[A-Za-z0-9]{30,}\b/ },
  { name: 'AWS Access Key ID', regex: /\bAKIA[0-9A-Z]{16}\b/ },
  {
    name: 'Hardcoded Cloudflare account_id',
    regex: /"account_id"\s*:\s*"[a-f0-9]{32}"/i,
  },
  {
    name: 'Mainland China mobile number',
    regex: /(?<![A-Za-z0-9_-])1[3-9]\d[\s-]?\d{4}[\s-]?\d{4}(?![A-Za-z0-9_-])/,
  },
  {
    name: 'Local macOS user absolute path',
    regex: /\/Users\/[A-Za-z0-9._-]+\//,
  },
];

async function collectFiles(dir) {
  const results = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (IGNORE_DIRS.has(entry.name)) continue;
      results.push(...(await collectFiles(path.join(dir, entry.name))));
    } else if (entry.isFile()) {
      if (IGNORE_FILES.has(entry.name)) continue;
      results.push(path.join(dir, entry.name));
    }
  }
  return results;
}

const files = await collectFiles(ROOT);
const findings = [];

for (const file of files) {
  const rel = path.relative(ROOT, file);
  if (rel === 'scripts/check-secrets.mjs') continue;

  const content = await readFile(file, 'utf8');
  const lines = content.split('\n');
  for (let i = 0; i < lines.length; i += 1) {
    for (const rule of SECRET_RULES) {
      if (rule.regex.test(lines[i])) {
        findings.push(`${rel}:${i + 1} [${rule.name}]`);
      }
    }
  }
}

if (findings.length > 0) {
  console.error('Secret/PII scan failed:');
  for (const finding of findings) {
    console.error(`  - ${finding}`);
  }
  process.exit(1);
}

console.log(`Secret/PII scan passed (${files.length} files checked).`);
