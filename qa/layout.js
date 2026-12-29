// Opens every page at ten widths and looks for layout mistakes. See README, "Check it".
async page => {
  const site = 'http://127.0.0.1:8940/';
  const out = [], sizes = {}; let views = 0;
  // Follow the links from the home page to find every page
  await page.goto(site + 'index.html');
  const list = await page.evaluate(async site => {
    const found = ['index.html', '404.html'];
    for (const u of found) {
      const doc = new DOMParser().parseFromString(await (await fetch(site + u)).text(), 'text/html');
      for (const a of doc.querySelectorAll('a[href]')) {
        const to = new URL(a.getAttribute('href'), site + u);
        const path = to.pathname.slice(1);
        const name = path === '' || path.endsWith('/') ? path + 'index.html' : /\.\w+$/.test(path) ? path : path + '.html';
        if (to.href.startsWith(site) && name.endsWith('.html') && !found.includes(name)) found.push(name);
      }
    }
    return found;
  }, site);
  page.on('pageerror', e => out.push('ERROR ' + e.message));
  page.on('response', r => r.status() >= 400 && out.push(r.status() + ' ' + r.url()));
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const u of list) {
    await page.setViewportSize({ width: 320, height: 850 });
    await page.goto(site + u);
    await page.evaluate(async () => { document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; }); await document.fonts.ready; });
    for (const w of [320, 360, 390, 640, 768, 999, 1000, 1280, 1440, 1920]) {
      await page.setViewportSize({ width: w, height: 850 }); await page.waitForTimeout(30); views++;
      const r = await page.evaluate(() => {
        const bad = [], shown = e => { const b = e.getBoundingClientRect(); return b.width > 1 && b.height > 1 && !e.closest('.main-nav,.skip,.visually-hidden,.track,.run,.hero > img'); };
        const name = e => e.tagName + ':' + (e.textContent || e.getAttribute('src') || '').trim().slice(0, 24);
        if (document.documentElement.scrollWidth > innerWidth) bad.push('page is wider than the screen');
        for (const e of document.querySelectorAll('h1,h2,h3,p,li,a,button,img,input,select,textarea,summary')) if (shown(e)) {
          const b = e.getBoundingClientRect();
          if (b.right > innerWidth + 1 || b.left < -1) bad.push('off screen ' + name(e));
          if (e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== 'inline' && !/IMG|INPUT|SELECT|TEXTAREA/.test(e.tagName)) bad.push('text spills ' + name(e));
        }
        // Every section starts at the same left edge
        const edges = new Set([...document.querySelectorAll('.header .wrap, main .sec > .wrap, .footer .wrap')].map(e => Math.round(e.getBoundingClientRect().left)));
        if (edges.size > 1) bad.push('sections start at different edges ' + [...edges]);
        // Cards in one row have the same height
        for (const g of document.querySelectorAll('.grid')) { const rows = {}; for (const c of g.children) { const b = c.getBoundingClientRect(); if (b.width) (rows[Math.round(b.top)] ??= []).push(Math.round(b.height)); } for (const k in rows) if (Math.max(...rows[k]) - Math.min(...rows[k]) > 1) bad.push('uneven row in ' + g.className); }
        // Tap targets, except links inside a sentence
        if (innerWidth < 760) for (const e of document.querySelectorAll('.btn,.nav-toggle,.filters button,summary,.footer li a,input,select')) if (shown(e) && e.getBoundingClientRect().height < 44) bad.push('small target ' + name(e));
        const s = new Set(); for (const e of document.querySelectorAll('main *, footer *')) if ([...e.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && shown(e)) s.add(Math.round(parseFloat(getComputedStyle(e).fontSize) * 10) / 10);
        return { bad: [...new Set(bad)].slice(0, 4), s: [...s] };
      });
      r.bad.forEach(b => out.push(`${u} @${w} ${b}`));
      if (w === 1440 || w === 390) (sizes[w] ??= new Set()), r.s.forEach(x => sizes[w].add(x));
      if (w === 1440) {
        await page.waitForFunction(() => [...document.images].every(i => i.complete));
        const missing = await page.evaluate(() => [...document.images].filter(i => !i.naturalWidth).map(i => i.currentSrc));
        if (missing.length) out.push(`${u} photo missing ${missing}`);
      }
    }
  }
  return `${list.length} pages, ${views} views, ${out.length} problems. Text sizes in px: phone ${[...(sizes[390] || [])].sort((a, b) => a - b)} | desktop ${[...(sizes[1440] || [])].sort((a, b) => a - b)}\n` + out.join('\n');
}
