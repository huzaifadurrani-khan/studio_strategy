// Settings shared by every page: contact address, menu and footer.
const services = [
  ['Websites', '/services/web.html', 'Marketing sites, shops and web apps that answer a visitor’s question before they lose patience.'],
  ['Apps', '/services/apps.html', 'One useful job, done well, on the phones people really own.'],
  ['Branding', '/services/brand.html', 'A name, a mark and a few rules short enough to be followed.'],
  ['Interface motion', '/services/motion.html', 'Small movements that show what just happened.'],
  ['Writing', '/services/words.html', 'Headlines, buttons and error messages nobody has to read twice.'],
  ['Strategy', '/services/strategy.html', 'Decide what to build, and what to leave out, while changing your mind is still cheap.'],
  ['User research', '/services/insight.html', 'Five people, a notebook and an honest list of what to fix.'],
  ['Care plans', '/services/care.html', 'Updates, backups and checks, so the site is still healthy next year.']
];
const who = [['Founders', '/who/founders.html'], ['Small businesses', '/who/small-businesses.html'], ['Agencies', '/who/agencies.html'], ['Creators and teachers', '/who/creators.html'], ['Charities and clubs', '/who/charities.html']];
const workshops = [['Website basics', '/workshops/website-basics.html'], ['Accessibility basics', '/workshops/accessibility-basics.html'], ['Motion basics', '/workshops/motion-basics.html'], ['Page speed basics', '/workshops/page-speed-basics.html']];
const links = list => list.map(([t, h]) => [t, h]);

module.exports = {
  // The forms are addressed to it.
  email: 'huzaifakhandurrani@yahoo.com',
  // Where the site is published. With a domain of its own, change both: origin to the domain, base to '/'.
  origin: 'https://huzaifadurrani-khan.github.io',
  base: '/studio_strategy/',
  previewAlt: 'Huzaifa Khan: We make things people actually use',
  themeColor: '#0b0a0d',
  headingFont: 'big-shoulders-display.woff2',
  services,
  nav: [
    { title: 'Services', items: links(services) },
    { title: 'Who we help', items: who },
    { title: 'Projects', href: '/resources/case-studies/index.html', section: '/resources/case-studies/' },
    { title: 'Learn', items: [['Guides', '/resources/guides/index.html'], ['Blog', '/resources/blog/index.html'], ...workshops] },
    { title: 'Studio', items: [['About the studio', '/about/studio.html'], ['How we work', '/about/life.html'], ['For developers', '/about/developers.html'], ['Newsletter', '/about/newsletter.html'], ['Press kit', '/about/press-kit.html']] }
  ],
  footer: [
    { title: 'Services', items: links(services) },
    { title: 'Learn', items: [['Guides', '/resources/guides/index.html'], ['Blog', '/resources/blog/index.html'], ...workshops] },
    { title: 'Studio', items: [['About the studio', '/about/studio.html'], ['How we work', '/about/life.html'], ['Projects', '/resources/case-studies/index.html'], ['For developers', '/about/developers.html'], ['Newsletter', '/about/newsletter.html'], ['Contact', '/about/contact.html']] },
    { title: 'The small print', items: [['Our standards', '/legal/standards.html'], ['Privacy overview', '/legal/privacy-hub.html'], ['Privacy policy', '/legal/privacy-policy.html'], ['Cookies', '/legal/cookies.html'], ['Terms of use', '/legal/terms.html']] }
  ]
};
