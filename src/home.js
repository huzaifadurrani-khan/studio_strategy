// The home page.
const B = require('./blocks');
const site = require('./site');

const opening = `
<section class="opening light home"><div class="wrap duo">
  <div class="copy">
    <h1>Websites and apps that earn their keep</h1>
    <p>Huzaifa Khan is an independent studio. We plan, design, write and build digital products for people with a real job to do, and we are still around after launch day.</p>
    <div class="actions">${B.btn('Start a project', '/about/contact.html')}${B.btn('See how we think', '/resources/case-studies/index.html', 'line')}</div>
  </div>
  <div class="collage">${B.img('sketchbook', { eager: true, sizes: '(max-width: 760px) 80vw, 480px' })}${B.img('research', { eager: true, sizes: '(max-width: 760px) 52vw, 320px' })}</div>
</div></section>`;

const services = B.section(`${B.head('What you can hand to us', 'Take one piece or the whole thing. The same small team does all of it, so nothing gets lost between departments.')}
  <div class="service-list">${site.services.map(([t, h, x]) => `<a href="${h}"><h3>${t}</h3><p>${x}</p><svg aria-hidden="true"><use href="#arrow"/></svg></a>`).join('')}</div>`, '', ' id="services"');

module.exports = {
  url: '/index.html', title: 'Huzaifa Khan | Websites, apps and brands', desc: 'Huzaifa Khan is an independent studio that plans, designs, writes and builds websites, apps and brands.',
  body: [
    opening,
    B.split({ img: 'question', title: 'Projects rarely go wrong in the code', text: ['They go wrong in the first week, when five people nod in the same meeting and picture five different websites.', 'So we start with paper. One page that says who it is for, what it must do on day one and what can wait. It feels slow for about three days. After that, everything is faster, because nobody is guessing.', 'The page is yours, whoever ends up building it.'], btn: 'Read our guide to the one-page brief', href: '/resources/guides/brief.html' }),
    services,
    B.steps('How a project runs', 'No mystery and no big reveal. You see the work while it is still easy to change.', [
      ['Listen', 'We talk to you, and to a few of the people who will use the thing. Then we write down what we heard and ask you to correct it.', 'a one-page brief and a clear price'],
      ['Sketch', 'Rough drafts you can click through on your own phone. Ugly on purpose, so everyone comments on the idea and not on the colours.', 'a draft that has survived real people'],
      ['Build', 'Design, words and code grow together. You follow along on a private link, not in a slideshow.', 'a working product, tested on real devices'],
      ['Look after', 'We hand over the keys and the instructions. Then we watch how it is used, and fix what turns out to be wrong.', 'your own accounts, files and a plain guide']
    ]),
    B.cards({ title: 'Six small problems, thought through', intro: 'These are concept projects. We invented them to show how we get from a question to a design, without borrowing anybody’s name.', items: [
      { img: 'beach', tag: 'Concept app', title: 'Tidepool', text: '“Is anyone swimming today?” One screen that replaces a swimming club’s five group chats.', href: '/resources/case-studies/tidepool.html' },
      { img: 'bookshop', tag: 'Concept shop', title: 'Lantern', text: 'A bookshop online that is arranged by the people who recommend the books.', href: '/resources/case-studies/lantern.html' },
      { img: 'bus', tag: 'Concept website', title: 'Harbour Lane', text: 'A bus timetable that answers the only question anybody has at a bus stop.', href: '/resources/case-studies/harbour-lane.html' }] })
      .replace('</div></section>', `<p class="more">${B.btn('See all six projects', '/resources/case-studies/index.html', 'line')}</p></div></section>`),
    B.band({ color: 'sun', title: 'If a tool you can rent for a few dollars a month does the job, we will tell you to rent it', text: 'Custom work should solve a problem that nothing on the shelf solves. Telling you that early costs us a project now and then. We can live with that.' }),
    B.cards({ title: 'Who we help', items: [
      { img: 'stickies', title: 'Founders', text: 'You need a first version that people can use, not a prototype that impresses a meeting.', href: '/who/founders.html' },
      { img: 'van', title: 'Small businesses', text: 'You need customers to find the price, the opening hours and the phone number without calling to ask.', href: '/who/small-businesses.html' },
      { img: 'reading', title: 'Charities and clubs', text: 'You need a site that a volunteer can look after next year, when the person who set it up has moved on.', href: '/who/charities.html' }] })
      .replace('</div></section>', '<p class="more">We also work with <a href="/who/agencies.html">agencies</a> and with <a href="/who/creators.html">creators and teachers</a>.</p></div></section>'),
    B.faq('Questions we would ask too', [
      ['What will it cost?', ['That depends on the list, which is why we write the list first. Once the one-page brief is agreed, you get a price for each part of it, and you can see what happens to the total when something is left out.']],
      ['Do we need to have our texts and photos ready?', 'No. Most people don’t. We write with you, starting from the way you already explain your work to customers, and we tell you early which photos are worth taking.'],
      ['Who owns everything at the end?', 'You do. The domain, the hosting, the store accounts and the code are in your name from the first day, not handed over at the last minute.'],
      ['We already have a site. Do we have to start again?', 'Usually not. We look at what you have and tell you honestly whether it is worth repairing. Often three or four changes solve most of the trouble.'],
      ['Can we update it ourselves?', 'Yes. We set up only the parts you need to change, show you how, and leave a short written guide for whoever comes after you.']
    ]),
    B.cards({ title: 'Take something useful with you', intro: 'Free guides. No form, no email address, no catch.', items: [
      { img: 'notebook', title: 'From idea to brief', text: 'Turn a loose idea into one page that a designer can price and argue with.', href: '/resources/guides/brief.html' },
      { img: 'trails', title: 'Light work', text: 'Find out what is really slowing your pages down, in about half an hour.', href: '/resources/guides/speed.html' },
      { img: 'keys-pen', title: 'Open to everyone', text: 'Put the mouse away and find the barriers that shut people out of your site.', href: '/resources/guides/access.html' }] }),
    B.cta({ title: 'What are you trying to do?' })
  ].join('\n')
};
