import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXPECTED_MODULES = [
  '01-browser-interpretation.md',
  '02-http-sop-cookies-storage.md',
  '03-encoding-sanitisation-csp.md',
  '04-reflected-xss.md',
  '05-stored-second-order-xss.md',
  '06-dom-xss.md',
  '07-context-identification.md',
  '08-payload-taxonomy-filter-analysis.md',
  '09-advanced-dom-research.md',
  '10-framework-specific-xss.md',
  '11-modern-defences.md',
  '12-blind-xss.md',
  '13-bug-bounty-methodology.md',
  '14-tooling.md',
  '15-reporting-impact.md',
  '16-capstone.md',
];

async function markdownFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const nested = await Promise.all(entries.map(async (entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory() && entry.name !== 'node_modules') return markdownFiles(fullPath);
    return entry.isFile() && entry.name.endsWith('.md') ? [fullPath] : [];
  }));
  return nested.flat();
}

test('all 16 canonical modules exist and carry verification dates', async () => {
  const directory = path.join(ROOT, 'curriculum/modules');
  const files = (await readdir(directory)).filter((file) => file.endsWith('.md')).sort();
  assert.deepEqual(files, EXPECTED_MODULES);
  for (const file of files) {
    const content = await readFile(path.join(directory, file), 'utf8');
    assert.match(content, /^# Module \d+/);
    assert.match(content, /_Last verified: 2026-12-19_/);
    assert.ok(content.length > 2_000, `${file} is unexpectedly incomplete`);
  }
});

test('capstone honestly identifies the unimplemented challenge application', async () => {
  const content = await readFile(path.join(ROOT, 'curriculum/modules/16-capstone.md'), 'utf8');
  assert.match(content, /not implemented in v0\.1/);
  assert.match(content, /Do not treat this list as a claim/);
});

test('all local Markdown links resolve', async () => {
  const files = await markdownFiles(ROOT);
  for (const file of files) {
    const content = await readFile(file, 'utf8');
    const links = [...content.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)].map((match) => match[1]);
    for (const link of links) {
      if (/^(https?:|mailto:|#)/.test(link)) continue;
      const target = decodeURIComponent(link.split('#')[0]);
      if (!target) continue;
      const resolved = path.resolve(path.dirname(file), target);
      await assert.doesNotReject(access(resolved), `${path.relative(ROOT, file)} links to missing ${link}`);
    }
  }
});

test('root README stays concise and has no repository-owner placeholders', async () => {
  const content = await readFile(path.join(ROOT, 'README.md'), 'utf8');
  assert.ok(content.split('\n').length < 150);
  assert.doesNotMatch(content, /github\.com\/(OWNER|YOUR-USERNAME)\//);
  assert.doesNotMatch(content, /TODO|FIXME/);
});

test('font licences and repository artwork are present', async () => {
  for (const relative of [
    'assets/fonts/GEIST-OFL.txt',
    'assets/fonts/JETBRAINS-MONO-OFL.txt',
    'assets/social-preview.png',
  ]) {
    await assert.doesNotReject(access(path.join(ROOT, relative)));
  }
});
