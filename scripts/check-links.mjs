// Opens every link in the repo and writes link-report.md.
// Exit code 1 means that at least one link is dead.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const urls = new Set(parse(read('data/resources.yml')).flatMap((s) => s.links.map((l) => l.url)));
for (const f of ['README.md', 'CONTRIBUTING.md', ...fs.readdirSync(path.join(root, 'templates')).map((f) => `templates/${f}`)]) {
  for (const [, u] of read(f).matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)) urls.add(u);
}

const headers = {
  'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36',
  accept: 'text/html,*/*',
};

async function open(url) {
  try {
    const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
    const html = await res.text();
    const title = (html.match(/<title[^>]*>([^<]*)/i)?.[1] ?? '').trim();
    if (res.status === 404 || res.status === 410) return { url, state: 'dead', note: `HTTP ${res.status}` };
    // Some sites answer 200 and show a "not found" page.
    if (res.ok && /^(404\b|(page )?not found)/i.test(title)) return { url, state: 'dead', note: `page title is "${title}"` };
    if (res.ok) return { url, state: 'ok' };
    return { url, state: 'unsure', note: `HTTP ${res.status}` };
  } catch (e) {
    const code = e.cause?.code ?? e.name;
    return { url, state: code === 'ENOTFOUND' ? 'dead' : 'unsure', note: code };
  }
}

async function pool(items, size, fn) {
  const results = [];
  const queue = [...items];
  await Promise.all(Array.from({ length: size }, async () => {
    while (queue.length) results.push(await fn(queue.shift()));
  }));
  return results;
}

async function archived(url) {
  try {
    const res = await fetch(`https://archive.org/wayback/available?url=${encodeURIComponent(url)}`, { signal: AbortSignal.timeout(15000) });
    return (await res.json()).archived_snapshots?.closest?.url?.replace(/^http:/, 'https:');
  } catch {
    return undefined;
  }
}

const first = await pool(urls, 16, open);
// A single failure can be a short network problem, so ask again, more slowly.
const second = await pool(first.filter((r) => r.state !== 'ok').map((r) => r.url), 4, open);
const all = [...first.filter((r) => r.state === 'ok'), ...second];
const dead = all.filter((r) => r.state === 'dead');
const unsure = all.filter((r) => r.state === 'unsure');

const report = [`Checked ${all.length} links on ${new Date().toISOString().slice(0, 10)}: ${dead.length} dead, ${unsure.length} could not be checked.`];
if (dead.length) {
  report.push('', '## Dead', '');
  for (const r of dead) {
    const copy = await archived(r.url);
    report.push(`- [ ] ${r.url} (${r.note})${copy ? `, archived copy: ${copy}` : ', no archived copy found'}`);
  }
}
if (unsure.length) {
  report.push('', '## Could not be checked', '', 'These sites block scripts or were slow. Open them by hand.', '');
  for (const r of unsure) report.push(`- ${r.url} (${r.note})`);
}
fs.writeFileSync(path.join(root, 'link-report.md'), report.join('\n') + '\n');
console.log(report.join('\n'));
process.exit(dead.length ? 1 : 0);
