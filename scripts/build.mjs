// Builds the link lists in README.md from data/resources.yml.
// With --check it writes nothing and fails if the README is out of date.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');
const START = '<!-- LINKS:START (made by npm run build, edit data/resources.yml instead) -->';
const END = '<!-- LINKS:END -->';
const MAX_LINKS = 7;
const MAX_WHY = 140;
const SIZES = ['Any', 'Small', 'Growing', 'Large'];
const COSTS = ['Free', 'Free online', 'Free, limited views', 'Free preview, paid', 'Free and paid', 'Paid', 'See site'];
const TIMES = ['short', 'reference', 'book'];

const errors = [];
const sections = parse(read('data/resources.yml'));
const seen = new Set();

for (const s of sections) {
  if (!s.id || !s.name || !s.intro) errors.push(`${s.id ?? '?'}: id, name and intro are required`);
  if (s.links.length > MAX_LINKS) errors.push(`${s.id}: ${s.links.length} links, the limit is ${MAX_LINKS}`);
  if (s.links.filter((l) => l.start).length !== 1) errors.push(`${s.id}: exactly one link needs "start: true"`);
  for (const l of s.links) {
    const at = `${s.id} / ${l.title}`;
    for (const k of ['title', 'url', 'author', 'time', 'cost', 'size', 'why']) if (!l[k]) errors.push(`${at}: ${k} is missing`);
    if (seen.has(l.url)) errors.push(`${at}: this URL is already in the list`);
    seen.add(l.url);
    if (!/^https:\/\//.test(l.url)) errors.push(`${at}: use an https URL`);
    if (!SIZES.includes(l.size)) errors.push(`${at}: size must be one of ${SIZES.join(', ')}`);
    if (!COSTS.includes(l.cost)) errors.push(`${at}: cost must be one of ${COSTS.join(', ')}`);
    if (typeof l.time !== 'number' && !TIMES.includes(l.time)) errors.push(`${at}: time must be minutes or ${TIMES.join(', ')}`);
    if (String(l.why).length > MAX_WHY) errors.push(`${at}: "why" has ${l.why.length} characters, the limit is ${MAX_WHY}`);
  }
}

// The same rule GitHub uses to turn a heading into an anchor.
const slug = (h) => h.trim().toLowerCase().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-');
// Year, minutes and price, leaving out what is unknown or free.
const details = (l) => {
  const parts = [l.year, typeof l.time === 'number' ? `${l.time} min` : '', l.cost === 'Free' ? '' : l.cost === 'Free, limited views' ? 'account after a few articles' : l.cost === 'See site' ? 'price on site' : l.cost.toLowerCase()].filter(Boolean);
  return parts.length ? ` (${parts.join(', ')})` : '';
};

const out = [START, '', '## All topics', ''];
for (const s of sections) out.push(`- [${s.name}](#${slug(s.name)}): ${s.intro}`);
for (const s of sections) {
  out.push('', `## ${s.name}`, '', s.intro, '');
  const links = [...s.links].sort((a, b) => Number(!!b.start) - Number(!!a.start));
  for (const l of links) {
    const by = l.author === l.title ? '' : ` by ${l.author}`;
    out.push(`- ${l.start ? '⭐ ' : ''}[${l.title}](${l.url})${by}${details(l)}: ${l.why}`);
  }
}
out.push('', END);

const old = read('README.md');
const a = old.indexOf(START);
const b = old.indexOf(END);
if (a < 0 || b < 0) errors.push('README.md: the LINKS markers are missing');
const next = old.slice(0, a) + out.join('\n') + old.slice(b + END.length);

// Every link between files, and every #anchor, has to exist.
const files = ['README.md', 'CONTRIBUTING.md', ...fs.readdirSync(path.join(root, 'templates')).map((f) => `templates/${f}`)];
const text = (f) => (f === 'README.md' ? next : read(f));
const anchors = (f) => [...text(f).matchAll(/^#{1,6} (.+)$/gm)].map((m) => slug(m[1]));
for (const f of files) {
  for (const [, target] of text(f).matchAll(/\]\((?!https?:|mailto:)([^)\s]+)\)/g)) {
    const [p, hash] = target.split('#');
    const file = p ? path.posix.join(path.posix.dirname(f), p) : f;
    if (!fs.existsSync(path.join(root, file))) errors.push(`${f}: ${target} does not exist`);
    else if (hash && !anchors(file).includes(hash)) errors.push(`${f}: no heading for ${target}`);
  }
}

const check = process.argv.includes('--check');
if (check && next !== old) errors.push('README.md is out of date. Run: npm run build');
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
if (!check) fs.writeFileSync(path.join(root, 'README.md'), next);
console.log(`${seen.size} links in ${sections.length} sections. ${check ? 'README is up to date.' : 'README written.'}`);
