// Behaviour used only on some inner pages: forms and blog topics.
(() => {
  const $$ = s => [...document.querySelectorAll(s)];

  /* Forms: there is no server, so they open the visitor's own email app */
  $$('form[data-mail]').forEach(form => form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, v.trim()]));
    const lines = [data.message, `Topic: ${data.topic}`, data.company && `Company: ${data.company}`, `${data.first} ${data.last}`].filter(Boolean);
    location.href = `mailto:${document.body.dataset.email}?subject=${encodeURIComponent(form.dataset.mail)}&body=${encodeURIComponent(lines.join('\n\n'))}`;
  }));

  /* Blog topics */
  const chips = $$('.filters button');
  const posts = $$('.posts .card');
  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => c.setAttribute('aria-pressed', c === chip));
    posts.forEach(p => { p.hidden = Boolean(chip.dataset.topic) && p.dataset.topic !== chip.dataset.topic; });
    document.querySelector('[data-count]').textContent = `${posts.filter(p => !p.hidden).length} posts shown`;
  }));
})();
