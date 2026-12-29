(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const root = document.documentElement;
  const drawer = matchMedia('(max-width: 999.98px)');

  /* Menu */
  const toggle = $('.nav-toggle');
  const tops = $$('.nav-top');
  const setItem = (btn, open) => {
    btn.parentElement.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', open);
  };
  const closeItems = except => tops.forEach(b => b !== except && setItem(b, false));
  const setDrawer = open => {
    root.classList.toggle('nav-open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  toggle.addEventListener('click', () => setDrawer(!root.classList.contains('nav-open')));
  tops.forEach(b => b.addEventListener('click', () => {
    closeItems(b);
    setItem(b, !b.parentElement.classList.contains('open'));
  }));
  document.addEventListener('click', e => {
    if (!e.target.closest('.main-nav')) closeItems();
    if (e.target.closest('.main-nav a')) { closeItems(); setDrawer(false); }
  });
  $('.main-nav').addEventListener('focusout', e => {
    if (!drawer.matches && e.relatedTarget && !e.relatedTarget.closest('.main-nav')) closeItems();
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const open = $('.main-nav .open > .nav-top');
    if (open) { setItem(open, false); open.focus(); }
    else if (root.classList.contains('nav-open')) { setDrawer(false); toggle.focus(); }
  });
  drawer.addEventListener('change', () => { closeItems(); setDrawer(false); });

  /* Photos and statements settle into place once */
  const once = new IntersectionObserver(items => items.forEach(({ isIntersecting, target }) => {
    if (!isIntersecting) return;
    once.unobserve(target);
    target.classList.add('in');
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach(el => once.observe(el));
})();
