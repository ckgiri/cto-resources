// Builds the website into dist/ from data/resources.yml and the template list in the README.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8').replace(/\r\n/g, '\n');
const REPO = 'https://github.com/ckgiri/cto-resources';
const SITE = 'https://ckgiri.github.io/cto-resources/';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const sections = parse(read('data/resources.yml'));
const readme = read('README.md');
const tagline = readme.match(/^\*\*(.+)\*\*$/m)[1];
const templates = [...readme.matchAll(/^- \[(.+?)\]\((templates\/.+?\.md)\): (.+)$/gm)].map(([, name, file, use]) => ({ name, file, use }));
const files = fs.readdirSync(path.join(root, 'templates')).length;
if (templates.length !== files) throw new Error(`README lists ${templates.length} templates, the folder has ${files}`);

const PRICE = { Free: '', 'Free online': 'free online', 'Free, limited views': 'free, asks for an account after a few articles', 'See site': 'price on site' };
const price = (c) => PRICE[c] ?? c.toLowerCase();

function item(l, s) {
  const min = typeof l.time === 'number' ? l.time : l.time === 'short' ? 5 : '';
  const meta = [l.author === l.title ? '' : l.author, l.year, typeof l.time === 'number' ? `${l.time} min` : l.time === 'book' ? 'book' : '', price(l.cost), l.size === 'Any' ? '' : `${l.size.toLowerCase()} company`];
  const free = l.cost.startsWith('Free') && l.cost !== 'Free preview, paid';
  return `<li data-text="${esc([l.title, l.author, l.year, l.why, s.name].filter(Boolean).join(' '))}" data-topic="${s.id}" data-size="${l.size}"${min ? ` data-min="${min}"` : ''}${free ? ' data-free' : ''}${l.start ? ' data-start' : ''}>
<a href="${esc(l.url)}">${esc(l.title)}</a>${l.start ? ' <span class="first">Read first</span>' : ''}
<div class="meta">${esc(meta.filter(Boolean).join(', '))}</div>
<p>${esc(l.why)}</p>
</li>`;
}

const templateItem = (t) => `<li data-text="${esc(`${t.name} ${t.use} template`)}" data-topic="templates" data-size="Any" data-template="1" data-free>
<a href="${REPO}/blob/main/${t.file}">${esc(t.name)}</a>
<p>Use it when ${esc(t.use)}.</p>
</li>`;

const block = (id, name, intro, list) => `<section id="${id}" aria-labelledby="${id}-h">
<h2 id="${id}-h">${esc(name)}</h2>
<p class="intro">${esc(intro)}</p>
<ul class="links">
${list.join('\n')}
</ul>
</section>`;

const topics = [{ id: 'templates', name: 'Templates' }, ...sections];
const html = `<!doctype html>
<html lang="en" class="nojs">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>CTO Resources: articles, books and templates for CTOs</title>
<meta name="description" content="${esc(tagline)}">
<link rel="canonical" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:title" content="CTO Resources">
<meta property="og:description" content="${esc(tagline)}">
<meta property="og:url" content="${SITE}">
<meta property="og:image" content="${SITE}social-preview.png">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="640">
<meta property="og:image:alt" content="CTO Resources: articles, books and templates for Chief Technology Officers">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230a5ec2'/%3E%3Cpath d='M9 10h14M9 16h14M9 22h8' stroke='white' stroke-width='3' stroke-linecap='round'/%3E%3C/svg%3E">
<link rel="stylesheet" href="style.css">
<script src="filter.js" type="module"></script>
</head>
<body>
<a class="skip" href="#list">Skip to the list</a>
<div class="wrap">
<header>
<h1>CTO Resources</h1>
<p>${esc(tagline)}</p>
<p><a href="${REPO}">View on GitHub</a></p>
</header>
<form role="search">
<div class="field search"><label for="q">Search</label><input type="search" id="q" name="q" placeholder="For example: board, hiring, postmortem" autocomplete="off"></div>
<div class="field"><label for="topic">Topic</label><select id="topic" name="topic"><option value="">All topics</option>${topics.map((t) => `<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select></div>
<div class="field"><label for="size">Engineers in your company</label><select id="size" name="size"><option value="">Any number</option><option value="Small">Up to about 20</option><option value="Growing">About 20 to 150</option><option value="Large">More than 150</option></select></div>
<div class="field"><label for="time">Reading time</label><select id="time" name="time"><option value="">Any length</option><option value="5">5 minutes or less</option><option value="15">15 minutes or less</option><option value="16">More than 15 minutes</option><option value="long">Books and reference</option></select></div>
<div class="checks"><label><input type="checkbox" name="start" value="1"> Read first only</label><label><input type="checkbox" name="free" value="1"> Free only</label><button type="reset" hidden>Clear filters</button></div>
</form>
<p id="count" role="status"></p>
<div class="layout">
<nav aria-label="Topics"><ul>
${topics.map((t) => `<li><a href="#${t.id}">${esc(t.name)}</a></li>`).join('\n')}
</ul></nav>
<main id="list" tabindex="-1">
<p id="empty" hidden>Nothing matches. Try a shorter word, or clear a filter.</p>
${block('templates', 'Templates', 'Copy them, change them, and delete what you do not need.', templates.map(templateItem))}
${sections.map((s) => block(s.id, s.name, s.intro, [...s.links].sort((a, b) => Number(!!b.start) - Number(!!a.start)).map((l) => item(l, s)))).join('\n')}
</main>
</div>
<footer>Reading times and company sizes are estimates. Text and templates: <a href="${REPO}/blob/main/LICENSE">CC BY 4.0</a>. <a href="${REPO}/blob/main/CONTRIBUTING.md">Suggest a link</a>.</footer>
</div>
</body>
</html>
`;

const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist);
fs.writeFileSync(path.join(dist, 'index.html'), html);
for (const f of ['style.css', 'filter.js', 'social-preview.png']) fs.copyFileSync(path.join(root, 'site', f), path.join(dist, f));
fs.writeFileSync(path.join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${SITE}</loc></url></urlset>\n`);
console.log(`Site written to dist/: ${sections.reduce((n, s) => n + s.links.length, 0)} links, ${templates.length} templates.`);
