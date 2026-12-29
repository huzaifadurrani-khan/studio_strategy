// Movement on the home page: headline photo, lighting up text, sideways projects and service photos.
(() => {
const $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)'), flat = matchMedia('(max-width: 900px), (max-height: 620px)');
$('say').innerHTML = $('say').textContent.split(' ').map(w => `<span>${w}</span>`).join(' ');
const words = [...$('say').children], reel = $('projects'), track = $('track');
const move = () => {
  document.documentElement.classList.toggle('scrolled', scrollY > 40);
  if (calm.matches) return;
  $('drift').style.transform = `translateY(${-Math.min(scrollY, 1000) * .1}px)`;
  const r = $('say').getBoundingClientRect(), p = (innerHeight * .85 - r.top) / (r.height + innerHeight * .25);
  words.forEach((w, i) => w.classList.toggle('on', i / words.length < p));
  if (flat.matches) { track.style.transform = ''; return; }
  const q = Math.min(1, Math.max(0, -reel.getBoundingClientRect().top / (reel.offsetHeight - innerHeight)));
  track.style.transform = `translateX(${-q * (track.scrollWidth - innerWidth)}px)`;
};
addEventListener('scroll', () => requestAnimationFrame(move), { passive: true }); addEventListener('resize', move); move();
// Tabbing to a project that is off to the side scrolls the page to it
[...track.children].forEach((a, i, all) => a.addEventListener('focus', () => { if (!flat.matches && !calm.matches && a.matches(':focus-visible')) scrollTo({ top: reel.offsetTop + i / (all.length - 1) * (reel.offsetHeight - innerHeight) }); }));
const rows = [...$('list').querySelectorAll('a')], pics = [...$('peek').children];
rows.forEach((a, i) => ['mouseenter', 'focus'].forEach(e => a.addEventListener(e, () => { rows.forEach((x, k) => x.classList.toggle('on', k === i)); pics.forEach((x, k) => x.classList.toggle('on', k === i)); })));
})();
