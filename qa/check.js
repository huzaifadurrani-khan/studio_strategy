// Behaviour checks for the site. See README, "Check it".
async page => {
  const out = [];
  const ok = (name, pass, info = '') => out.push(`${pass ? 'PASS' : 'FAIL'}  ${name}${info !== '' ? '  [' + info + ']' : ''}`);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => r.status() >= 400 && errors.push(r.status() + ' ' + r.url()));
  const open = async (width, height, motion = 'no-preference', url = '') => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: motion });
    await page.goto('http://127.0.0.1:8940/' + url);
    await page.evaluate(() => document.fonts.ready);
  };
  const seen = l => l.evaluate(e => getComputedStyle(e).visibility === 'visible' && getComputedStyle(e).display !== 'none');

  // Desktop menu
  await open(1440, 800);
  const first = page.locator('.nav-top').first(), list = page.locator('.main-nav ul ul').first();
  ok('menu: closed at start', !(await seen(list)));
  await first.click(); await page.waitForTimeout(250);
  ok('menu: opens on click', await seen(list));
  await page.locator('.nav-top').nth(1).click(); await page.waitForTimeout(250);
  ok('menu: only one list is open', !(await seen(list)) && await page.locator('.main-nav .open').count() === 1);
  await page.keyboard.press('Escape'); await page.waitForTimeout(250);
  ok('menu: Escape closes it', await page.locator('.main-nav .open').count() === 0);
  await first.focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(250);
  ok('menu: opens with Enter', await seen(list));
  await page.mouse.click(700, 700); await page.waitForTimeout(250);
  ok('menu: a click outside closes it', !(await seen(list)));
  await page.locator('.nav-top').last().click(); await page.waitForTimeout(250);
  ok('menu: the last list stays on the screen', await page.locator('.main-nav ul ul').last().evaluate(e => e.getBoundingClientRect().right <= innerWidth));

  // Entrances and photos after a full scroll
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 400) { await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(80); }
  await page.waitForTimeout(700);
  ok('entrances: nothing left hidden', await page.locator('[data-reveal]:not(.in)').count() === 0);
  ok('photos: all loaded', await page.evaluate(() => [...document.images].every(i => i.naturalWidth > 0)));
  ok('header: stays in view', await page.locator('.header').evaluate(e => Math.round(e.getBoundingClientRect().top)) === 0);

  // Home page movement
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  const reel = await page.evaluate(() => { const r = document.querySelector('.reel'); return { top: r.offsetTop, run: r.offsetHeight - innerHeight }; });
  const jump = async y => { await page.evaluate(v => scrollTo({ top: v, behavior: 'instant' }), y); await page.waitForTimeout(200); };
  await jump(reel.top + reel.run);
  ok('projects: the last one is in view at the end', await page.locator('.shot').last().evaluate(e => { const b = e.getBoundingClientRect(); return b.left >= 0 && b.right <= innerWidth + 1 && b.bottom <= innerHeight; }));
  await jump(0);
  await page.locator('.shot').nth(3).focus(); await page.keyboard.press('Tab'); await page.waitForTimeout(900);
  ok('projects: Tab brings a project into view', await page.evaluate(() => { const b = document.activeElement.getBoundingClientRect(); return document.activeElement.matches('.shot') && b.left > -b.width / 2 && b.right < innerWidth + b.width / 2; }));
  await page.locator('.work li a').nth(2).hover(); await page.waitForTimeout(450);
  ok('services: the photo follows the pointer', await page.locator('.peek img').nth(2).evaluate(e => getComputedStyle(e).opacity) === '1');
  ok('header: solid after scrolling', await page.locator('.header').evaluate(e => getComputedStyle(e).backgroundColor !== 'rgba(0, 0, 0, 0)'));

  // Phone menu
  await open(390, 844);
  await page.locator('.nav-toggle').click(); await page.waitForTimeout(300);
  ok('phone menu: opens and fills the screen', await page.locator('.main-nav').evaluate(e => Math.abs(e.getBoundingClientRect().bottom - innerHeight) < 2));
  await page.locator('button.nav-top').nth(2).click();
  ok('phone menu: section unfolds', await page.locator('.main-nav a[href*="motion-basics"]').isVisible());
  await page.keyboard.press('Escape'); await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  ok('phone menu: Escape closes it', !(await page.locator('.main-nav').isVisible()));

  // Contact form: refuses an empty message, then hands a complete one to the email app
  await open(1440, 800, 'no-preference', 'about/contact.html');
  ok('contact: the address is shown and can be clicked', await page.locator('main a[href^="mailto:"]').evaluate(e => e.getAttribute('href') === 'mailto:' + e.textContent && e.textContent === document.body.dataset.email));
  await page.locator('form .btn').click();
  ok('contact: empty form is refused', await page.locator('#first').evaluate(e => !e.validity.valid && e === document.activeElement));
  await page.fill('#first', 'Test'); await page.fill('#last', 'Visitor & Co'); await page.selectOption('#topic', 'An app'); await page.fill('#message', 'Hello?\nSecond line');
  // The page cannot leave for the email app during a test, so read the address from the request instead
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Page.enable');
  const mail = new Promise(r => { cdp.on('Page.frameRequestedNavigation', e => r(e.url)); setTimeout(() => r(''), 2000); });
  await page.locator('form .btn').click();
  const url = await mail;
  ok('contact: email is filled in', url.startsWith('mailto:') && decodeURIComponent(url).includes('Hello?\nSecond line') && decodeURIComponent(url).includes('Visitor & Co') && url.includes('%26'), url.slice(0, 40));

  // Blog topics
  await open(1440, 800, 'no-preference', 'resources/blog/index.html');
  await page.locator('.filters button', { hasText: 'Motion' }).click();
  ok('blog: topic shows only its posts', await page.locator('.posts .card:visible').count() === 1);
  await page.locator('.filters button', { hasText: 'All' }).click();
  ok('blog: “All” brings them back', await page.locator('.posts .card:visible').count() === 10);

  // Reduced motion
  await open(1440, 800, 'reduce');
  ok('less motion: content is visible at once', await page.evaluate(() => [...document.querySelectorAll('[data-reveal]')].every(e => getComputedStyle(e).opacity === '1')));
  await page.emulateMedia({ reducedMotion: null });

  ok('no script errors or missing files', errors.length === 0, errors.join(' ; '));
  const failed = out.filter(l => l.startsWith('FAIL')).length;
  return `${out.length - failed} passed, ${failed} failed\n` + out.join('\n');
}
