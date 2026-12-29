// Checks every built page without a browser: node qa/links.js
// Finds broken links and pictures, repeated ids, missing titles and pages that nothing links to.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const skip = new Set(['src', 'art', 'qa', 'node_modules', '.playwright-cli', 'options', '_version-2', '_version-3']);
const walk = dir => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => e.isDirectory() ? (skip.has(e.name) ? [] : walk(path.join(dir, e.name))) : e.name.endsWith('.html') ? [path.join(dir, e.name)] : []);
const pages = walk(root);
const { base, origin } = require('../src/site');
const listed = [...fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
const problems = [];
const titles = new Map();
const linked = new Set();
const idsOf = html => [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
const cache = new Map(pages.map(f => [f, fs.readFileSync(f, 'utf8')]));
let links = 0;
for (const [file, html] of cache) {
  const name = path.relative(root, file);
  const bad = m => problems.push(`${name}: ${m}`);
  const ids = idsOf(html);
  ids.filter((v, i) => ids.indexOf(v) !== i).forEach(v => bad(`id "${v}" is used twice`));
  const title = html.match(/<title>(.*?)<\/title>/)[1];
  if (titles.has(title)) bad(`same title as ${titles.get(title)}`);
  titles.set(title, name);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) bad('should have exactly one h1');
  if (/Huzaifa khan|undefined|\[object|NaN|\{\{/.test(html)) bad('contains a template mistake');
  const addresses = [...html.matchAll(/(?:href|src)="([^"]*)"/g)].map(m => m[1]);
  for (const [, set] of html.matchAll(/srcset="([^"]*)"/g)) addresses.push(...set.split(',').map(x => x.trim().split(' ')[0]));
  for (const raw of addresses) {
    if (raw.startsWith('/') && !raw.startsWith(base)) bad(`address leaves the site's folder: ${raw}`);
    links++;
    if (/^(https?:|mailto:)/.test(raw)) continue;
    const [target, hash] = raw.split('#');
    if (/\.html$|(^|\/)index$/.test(target)) bad(`link shows .html or index: ${raw}`);
    const found = !target ? file : target.startsWith(base) ? path.join(root, target.slice(base.length)) : path.resolve(path.dirname(file), target);
    // Links have no ".html": a folder means its index page, a name without an ending means a page
    const to = target && /(^|\/)\.{0,2}\/?$/.test(target) ? path.join(found, 'index.html') : path.extname(found) ? found : found + '.html';
    if (!fs.existsSync(to) || !fs.statSync(to).isFile()) { bad(`broken link ${raw}`); continue; }
    if (to !== file) linked.add(to);
    if (hash && to.endsWith('.html') && !idsOf(cache.get(to)).includes(hash)) bad(`no "${hash}" on ${raw}`);
  }
}
for (const f of pages) if (!linked.has(f) && !/404\.html$/.test(f)) problems.push(`${path.relative(root, f)}: nothing links to this page`);
// Search: every page has its own address, a preview and a place in the sitemap; the 404 page has none
const own = [];
for (const [f, html] of cache) {
  const name = path.relative(root, f).split(path.sep).join('/');
  const address = html.match(/<link rel="canonical" href="([^"]*)">/)?.[1];
  if (name === '404.html') { if (address || !html.includes('noindex')) problems.push('404.html: should stay out of search'); continue; }
  own.push(address);
  if (address !== origin + base + name.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '')) problems.push(`${name}: wrong public address ${address}`);
  for (const tag of ['og:title', 'og:description', 'og:image']) if (!new RegExp(`property="${tag}" content="[^"]+"`).test(html)) problems.push(`${name}: no ${tag}`);
}
if (own.length !== listed.length || own.some(a => !listed.includes(a))) problems.push(`sitemap.xml lists ${listed.length} pages, the site has ${own.length}`);
if (!fs.existsSync(path.join(root, 'images', 'preview.jpg'))) problems.push('images/preview.jpg is missing');
console.log(`${pages.length} pages, ${links} links and files checked, ${problems.length} problems`);
problems.forEach(p => console.log('  ' + p));
process.exitCode = problems.length ? 1 : 0;
