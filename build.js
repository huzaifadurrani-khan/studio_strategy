// Builds every page of the site: node build.js
// Text lives in src/pages.js and src/articles.js, sections in src/blocks.js, the home page in src/home.js.
const fs = require('fs');
const path = require('path');
const site = require('./src/site');
const { read } = require('./src/blocks');
const pages = [...require('./src/pages'), ...require('./src/articles')];

const symbols = Object.fromEntries([...read('symbols.html').matchAll(/<symbol id="([^"]+)"[\s\S]*?<\/symbol>/g)].map(m => [m[1], m[0]]));
pages.unshift(require('./src/home'));

const current = (g, url) => (g.items || []).some(i => i[1] === url) || (g.section && url.startsWith(g.section));
const link = ([t, h], url) => `<a href="${h}"${h === url ? ' aria-current="page"' : ''}>${t}</a>`;
const menu = url => site.nav.map(g => `
        <li${current(g, url) ? ' class="current"' : ''}>${g.href ? `<a class="nav-top" href="${g.href}"${g.href === url ? ' aria-current="page"' : ''}>${g.title}</a>` : `<button type="button" class="nav-top" aria-expanded="false">${g.title}</button>
          <ul>${g.items.map(i => `<li>${link(i, url)}</li>`).join('')}</ul>`}</li>`).join('');
const logo = '<a class="logo" href="/index.html">Huzaifa Khan</a>';

const footer = url => `
<footer class="footer"><div class="wrap">
  <div class="footer-in">
    <div class="f-about">${logo}<p>An independent studio for websites, apps and brands. We work online, with people in any time zone.</p><a class="btn btn-sun" href="/about/contact.html">Start a project</a></div>${site.footer.map(c => `
    <div><h2>${c.title}</h2><ul>${c.items.map(i => `<li>${link(i, url)}</li>`).join('')}</ul></div>`).join('')}
  </div>
  <p class="f-legal">© 2026 Huzaifa Khan. The projects shown are concepts, created to explain how we work. They do not describe paying clients or real businesses. The people in the photos have no connection with the studio.</p>
</div></footer>`;

// The full public address of a page, without "index.html" or ".html"
const address = p => site.origin + site.base + p.url.slice(1).replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');

// What Google and chat apps show when somebody shares a link. The 404 page stays out of search.
const sharing = p => (p.absolute ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${address(p)}">
<meta property="og:type" content="${/\/(blog|guides|case-studies)\/(?!index)/.test(p.url) ? 'article' : 'website'}">
<meta property="og:site_name" content="Huzaifa Khan">
<meta property="og:title" content="${p.title.replace(' | Huzaifa Khan', '')}">
<meta property="og:description" content="${p.desc}">
<meta property="og:url" content="${address(p)}">
<meta property="og:image" content="${site.origin}${site.base}images/preview.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${site.previewAlt}">
<meta name="twitter:card" content="summary_large_image">`);

const render = p => {
  const inner = `
<header class="header">
  <div class="wrap header-in">
    ${logo}
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="nav" aria-label="Open menu"><span></span></button>
    <nav class="main-nav" id="nav" aria-label="Main">
      <ul>${menu(p.url)}
        <li class="nav-cta"><a class="btn" href="/about/contact.html">Start a project</a></li>
      </ul>
    </nav>
  </div>
</header>

<main id="main">${p.body}</main>
${footer(p.url)}`;
  const used = [...new Set([...inner.matchAll(/<use href="#([^"]+)"/g)].map(m => m[1]))];
  const missing = used.filter(id => !symbols[id]);
  if (missing.length) throw new Error(`${p.url}: no symbol for ${missing}`);
  const depth = p.url.split('/').length - 2;
  // The 404 page can be shown at any address, so its links must be absolute
  const root = p.absolute ? site.base : '../'.repeat(depth) || './';
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${p.title}</title>
<meta name="description" content="${p.desc}">
${sharing(p)}
<meta name="theme-color" content="${site.themeColor}">
<link rel="icon" href="/images/favicon.svg" type="image/svg+xml">
<link rel="preload" href="/fonts/${site.headingFont}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/style.css">
<link rel="stylesheet" href="/css/${p.home ? 'home' : 'pages'}.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body data-email="${site.email}" data-area="${p.home ? 'home' : p.url.split('/')[1]}">
<a class="skip" href="#main">Skip to content</a>
<svg width="0" height="0" style="position:absolute" aria-hidden="true">${used.map(id => symbols[id]).join('\n')}</svg>
${inner}
<script src="/js/main.js" defer></script>
<script src="/js/${p.home ? 'home' : 'site'}.js" defer></script>
</body>
</html>
`;
  // Addresses without ".html": services/apps.html becomes services/apps, blog/index.html becomes blog/
  const clean = html.replace(/href="\/([^"#]*)\.html(#[^"]*)?"/g, (all, name, hash = '') => `href="/${name.replace(/(^|\/)index$/, '$1')}${hash}"`);
  const sized = clean.replace(/srcset="([^"]*)"/g, (all, set) => `srcset="${set.replace(/(^|, )\//g, `$1${root}`)}"`);
  return sized.replace(/(href|src)="\/(?!\/)/g, `$1="${root}`).replace(/ & /g, ' &amp; ');
};

const seen = new Set();
for (const p of pages) {
  if (seen.has(p.url)) throw new Error('Two pages share the address ' + p.url);
  seen.add(p.url);
  const file = path.join(__dirname, p.url);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, render(p));
}
const listed = pages.filter(p => !p.absolute);
fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${listed.map(p => `  <url><loc>${address(p)}</loc></url>`).join('\n')}\n</urlset>\n`);
console.log(`Built ${pages.length} pages`);
