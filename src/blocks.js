// The page sections the whole site is assembled from. Each function returns HTML.
// Links start with "/" here; build.js turns them into relative ones.
// Every section is <section class="sec"> with one .wrap inside, so spacing is set in one place.
const fs = require('fs');
const path = require('path');
const read = name => fs.readFileSync(path.join(__dirname, name), 'utf8');
const photos = JSON.parse(read('photos.json')); // file name -> description

const CONTACT = '/about/contact.html';
const paras = t => [].concat(t || []).map(x => (/^\s*<(ul|ol|h\d|p|div)/.test(x) ? x : `<p>${x}</p>`)).join('\n');
const icon = id => `<svg class="icon" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const btn = (label, href, kind = '') => (label ? `<a class="btn${kind && ` btn-${kind}`}" href="${href}">${label}</a>` : '');
const ul = (...items) => `<ul class="list">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;
const ol = (...items) => `<ol class="list">${items.map(i => `<li>${i}</li>`).join('')}</ol>`;
const ticks = (...items) => `<ul class="ticks">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

/* sizes: how wide the photo is shown, so phones can pick the small file */
const img = (name, { eager, decorative, sizes = '(max-width: 760px) 92vw, 560px' } = {}) => {
  if (!photos[name]) throw new Error(`No photo called "${name}" in src/photos.json`);
  return `<img src="/images/photos/${name}.webp" srcset="/images/photos/${name}-s.webp 480w, /images/photos/${name}.webp 960w" sizes="${sizes}" width="960" height="640" alt="${decorative ? '' : photos[name]}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
};
const CARD = '(max-width: 640px) 92vw, (max-width: 1000px) 46vw, 380px';

const section = (body, cls = '', attrs = '') => `
<section class="sec${cls && ' ' + cls}"${attrs}><div class="wrap">${body}</div></section>`;
const head = (title, text, level = 2) => (title ? `<div class="head"><h${level}>${title}</h${level}>${paras(text)}</div>` : '');

/* Openings: dark for services, light for everything else */
const opening = (tone, { title, text, img: pic, btn: label, href = CONTACT }) => `
<section class="opening ${tone}"><div class="wrap duo">
  <div class="copy"><h1>${title}</h1>${paras(text)}${btn(label, href, tone === 'dark' ? 'sun' : '')}</div>
  <div class="photo">${img(pic, { eager: true })}</div>
</div></section>`;
const darkHero = o => opening('dark', { btn: 'Start a project', ...o });
const lightHero = o => opening('light', { btn: 'Start a project', ...o });
const pageTitle = (title, text) => `
<section class="opening light plain"><div class="wrap"><div class="copy"><h1>${title}</h1>${paras(text)}</div></div></section>`;

const split = ({ title, text, img: pic, flip, btn: label, href }) => section(`<div class="duo${flip ? ' flip' : ''}">
  <div class="photo" data-reveal>${img(pic)}</div>
  <div class="copy"><h2>${title}</h2>${paras(text)}${btn(label, href, 'line')}</div></div>`);

const heading = (title, text) => section(head(title, text), 'intro');
const center = ({ title, text, btn: label, href }) => section(`<div class="note">${title ? `<h2>${title}</h2>` : ''}<div class="copy">${paras(text)}${btn(label, href, 'line')}</div></div>`);

/* One coloured statement */
const band = ({ color = 'pine', title, text, btn: label, href, quote }) => section(`<div class="band ${color}${quote ? ' quote' : ''}" data-reveal>${title ? `<h2>${title}</h2>` : ''}${paras(text)}${btn(label, href, color === 'sun' ? '' : 'sun')}</div>`);

/* Short points with a small icon */
const icons = ({ title, hideTitle, intro, items, cols = 3 }) => section(`${hideTitle ? `<h2 class="visually-hidden">${title}</h2>` : head(title, intro)}
  <ul class="grid cols-${cols} points">${items.map(i => `
    <li>${icon(i.icon)}<h3>${i.href ? `<a href="${i.href}">${i.title}</a>` : i.title}</h3>${paras(i.text)}</li>`).join('')}
  </ul>`);

const card = (c, level = 3) => `<article class="card">${img(c.img, { decorative: true, sizes: CARD })}<div class="card-body">${c.tag ? `<p class="tag">${c.tag}</p>` : ''}<h${level}>${c.href ? `<a href="${c.href}">${c.title}</a>` : c.title}</h${level}><p>${c.text}</p></div></article>`;
const cards = ({ title, intro, items }) => section(`${head(title, intro)}<div class="grid cols-3">${items.map(c => card(c)).join('\n')}</div>`);

/* Larger numbered cards, two in a row */
const panels = (list, title) => section(`${head(title)}<ol class="grid cols-2 panels">${list.map((p, i) => `
  <li class="panel ${p.color}">${p.img ? img(p.img) : ''}<div class="panel-body"><span class="num" aria-hidden="true">${i + 1}</span><h2>${p.title}</h2>${paras(p.text)}</div></li>`).join('')}</ol>`);

/* Three photos that show a mood, not a claim */
const gallery = (...names) => section(`<div class="gallery">${names.map(n => img(n, { sizes: CARD })).join('')}</div>`, 'tight');

const cta = ({ title, text = 'Write the way you would to a friend. A few lines are enough to begin.', btn: label = 'Start a project', href = CONTACT }) => section(`<div class="cta"><h2>${title}</h2><div class="copy">${paras(text)}${btn(label, href, 'sun')}</div></div>`);
const strip = (title, list) => section(`<div class="strip"><h2>${title}</h2><ul>${list.map(([i, t]) => `<li>${icon(i)}${t}</li>`).join('')}</ul></div>`, 'tight');
const steps = (title, intro, list) => section(`${head(title, intro)}<ol class="grid cols-4 steps">${list.map(([t, x, get]) => `<li><h3>${t}</h3><p>${x}</p>${get ? `<p class="get"><strong>You get:</strong> ${get}</p>` : ''}</li>`).join('')}</ol>`, 'tint');
const faq = (title, list) => section(`<div class="faq"><h2>${title}</h2><div>${list.map(([q, a]) => `<details><summary>${q}</summary>${paras(a)}</details>`).join('')}</div></div>`);

/* Forms open the visitor's own email app: there is no server */
const field = (id, label, extra = '', tag = 'input') => `<p class="field${/wide/.test(extra) ? ' wide' : ''}"><label for="${id}">${label}</label>${tag === 'textarea' ? `<textarea id="${id}" name="${id}" rows="6" maxlength="1500" required></textarea>` : `<input id="${id}" name="${id}" ${extra.replace('wide', '')}>`}</p>`;
const form = ({ title, intro, subject, topics, newsletter, id }) => section(`<div class="form-block">
  <div class="copy"><h2>${title}</h2>${paras(intro)}</div>
  <form data-mail="${subject}">
    ${field('first', 'First name', 'autocomplete="given-name" maxlength="60" required')}
    ${field('last', 'Last name', 'autocomplete="family-name" maxlength="60" required')}
    ${newsletter ? '' : field('company', 'Company (optional)', 'autocomplete="organization" maxlength="100" wide')}
    <p class="field wide"><label for="topic">${newsletter ? 'What would you like to read about?' : 'What is it about?'}</label><select id="topic" name="topic" required><option value="">Please select</option>${topics.map(t => `<option>${t}</option>`).join('')}</select></p>
    ${newsletter ? '' : field('message', 'What are you trying to do?', 'wide', 'textarea')}
    <p class="small wide">This opens your own email app with the message filled in. Nothing is sent until you press send there. See our <a href="/legal/privacy-policy.html">privacy policy</a>.</p>
    <button class="btn">Open in my email app</button>
  </form></div>`, '', id ? ` id="${id}"` : '');

// Short pages have no h2 above their small headings, so those become h2 to keep the outline in order
const prose = html => section(`<div class="prose">${/<h2/.test(html) ? html : html.replace(/<h3>/g, '<h2 class="minor">').replace(/<\/h3>/g, '</h2>')}</div>`);

module.exports = { read, paras, icon, btn, img, ul, ol, ticks, section, head, card, darkHero, lightHero, pageTitle, split, heading, center, band, icons, cards, panels, gallery, cta, strip, steps, faq, form, prose };
