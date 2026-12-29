// Text of the audience, service, learning, about and legal pages.
const B = require('./blocks');
const { ul, ol, ticks } = B;
const { email } = require('./site');
const CONTACT = '/about/contact.html';
const page = (url, title, desc, ...parts) => ({ url, title: `${title} | Huzaifa Khan`, desc, body: parts.join('\n') });

const serviceCards = [
  { icon: 'web', title: 'Websites', text: ['Marketing sites, shops and web apps.', 'Designed in the browser early, so you can try every page on your own phone.'], href: '/services/web.html' },
  { icon: 'apps', title: 'Apps', text: ['Mobile and web apps that start small.', 'We begin with the one task people will open the app for, and grow from there.'], href: '/services/apps.html' },
  { icon: 'care', title: 'Care plans', text: ['Updates, fixes and regular checks.', 'So the site is as healthy in a year as it was on the day it launched.'], href: '/services/care.html' },
  { icon: 'brand', title: 'Branding', text: ['Name, logo, colour and type.', 'Tested at the size of an app icon and at the size of a shop sign.'], href: '/services/brand.html' },
  { icon: 'motion', title: 'Interface motion', text: ['Movement that explains.', 'Where a panel went, what a button did and what to look at next.'], href: '/services/motion.html' },
  { icon: 'words', title: 'Writing', text: ['Headlines, labels and help pages.', 'Written so that nobody has to read them twice.'], href: '/services/words.html' }
];
const topics = ['A new website', 'An app', 'A brand or logo', 'Looking after an existing site', 'A workshop', 'Something else'];

/* ---------- Who we work with ---------- */
const who = [
  page('/who/founders.html', 'For Founders', 'Design and engineering for founders who need a first version people can use.',
    B.lightHero({ title: 'A first version you can put in front of real people', text: 'You have an idea, a budget and not much time. We help you choose what to build first, design it properly and get it into the hands of the people it is for.', img: 'stickies' }),
    B.heading('One small team, from the first sketch to the first customer'),
    B.split({ title: 'Plan before pixels', text: ['Most first versions fail because they try to do too much. We begin with a short planning phase that ends in one page: who it is for, what it must do and what can wait.', 'You can take that page anywhere. If you decide to build with someone else, it is still yours.'], img: 'question' }),
    B.split({ flip: true, title: 'Built to be changed', text: ['Your first version will be wrong about something. That is normal, and it is why we keep the code simple and write down the reasons behind each decision.', 'When you learn something new from your customers, changing the product should take days, not a rebuild.'], img: 'code' }),
    B.split({ title: 'Honest about cost', text: ['You get a clear list of what each part costs and what happens if you leave it out.', 'If a tool you can buy for a few dollars a month does the job, we will tell you to buy it.', 'If we are not the right people for the work, we will say that too.'], img: 'charts' }),
    B.icons({ title: 'What we can take off your list', items: serviceCards }),
    B.gallery('making', 'keys-pen', 'phone-notes'),
    B.cta({ title: 'What would your first version do?' })),

  page('/who/small-businesses.html', 'For Small Businesses', 'Websites and branding for shops, clinics, studios and other small businesses.',
    B.darkHero({ img: 'van', title: 'A website that works as hard as you do', text: 'Your customers want to know three things: what you offer, when you are open and how to book or buy. We build sites that answer those questions fast, on any phone, and that you can update without calling us.' }),
    B.center({ title: 'You’re in control', text: ['Change your opening hours, prices and photos yourself. We set up only what you need and show you how to use it.', 'Your domain name, your accounts and your content stay in your name from the first day.'] }),
    B.strip('What every small business site from us includes', [['phone', 'Works on phones'], ['bolt', 'Loads quickly'], ['eye', 'Easy to read'], ['lock', 'Secure by default']]),
    B.split({ title: 'The one-page promise', text: ['Before we design anything, we agree on a single page that describes your site. If something is not on that page, it is not in the bill.', ul('A fixed list of pages and features', 'A fixed price for that list', 'A clear date for each step', 'A plan for what happens after launch')], img: 'cafe' }),
    B.cta({ title: 'What do your customers keep calling to ask?' })),

  page('/who/agencies.html', 'For Agencies', 'A calm, reliable design and build partner for agencies.',
    B.lightHero({ title: 'An extra pair of hands your clients will not notice', text: 'We work behind the scenes with agencies that need design, front-end or motion work done carefully and on time.', img: 'keys-pen' }),
    B.icons({ title: 'What your project manager will like about us', items: [
      { icon: 'clock', title: 'We keep dates', text: 'You hear about a risk when we see it, not on the morning of the deadline.' },
      { icon: 'chat', title: 'We fit in', text: 'Your tools, your file names, your way of working. We adapt to the team that is already there.' },
      { icon: 'check', title: 'We test', text: 'Work arrives checked on phones, with a keyboard and on slow connections.' }] }),
    B.cards({ title: 'How it works', items: [
      { img: 'writing', title: '1. Share the brief', text: 'Send what you have, even if it is rough. We reply with questions, not with a sales deck.' },
      { img: 'storyboard', title: '2. Agree the scope', text: 'We write down what is included, what is not and when each part is due.' },
      { img: 'developer', title: '3. Build and hand over', text: 'You review working pages as we go. At the end you get clean files and a short guide.' }] }),
    B.band({ color: 'ink', title: 'Your client stays your client', text: 'We do not contact your clients, put our name on your work or show it in our portfolio unless you ask us to. That is written into the agreement, not just said on a call.' }),
    B.split({ flip: true, title: 'What you can hand to us', text: ['Some partners send a whole build. Others send one stubborn animation.', ul('Turning finished designs into fast, accessible pages', 'Design systems and component libraries', 'Interface motion', 'Accessibility and speed reviews')], img: 'drawing' }),
    B.icons({ title: 'What stays the same on every job', items: [
      { icon: 'people', title: 'One contact', text: 'The person you talk to is a person who does the work.' },
      { icon: 'pencil', title: 'Design and code', text: 'Fewer handovers mean fewer things lost between them.' },
      { icon: 'lock', title: 'Discreet', text: 'Your work stays private unless you say otherwise.' }] }),
    B.form({ title: 'Tell us what is on your plate', subject: 'Agency partnership', topics: ['A full build', 'Front-end help', 'Interface motion', 'Accessibility or speed review', 'Something else'] })),

  page('/who/creators.html', 'For Creators & Educators', 'Sites, courses and small tools for people who teach, write and make.',
    B.lightHero({ title: 'Give your work a home that belongs to you', text: 'Platforms change their rules. Your own site does not. We help writers, teachers and makers collect their work in one place, sell what they make and stay in touch with the people who care about it.', img: 'radio' }),
    B.band({ title: 'Algorithms forget people. An address of your own does not' }),
    B.icons({ title: 'What we could make for you', items: [
      { icon: 'book', title: 'Courses and lessons', text: 'Clear lesson pages, progress that is remembered and video that plays on a weak connection.' },
      { icon: 'store', title: 'Small shops', text: 'Sell downloads, prints or places on a workshop with a checkout that stays out of the way.' },
      { icon: 'mail', title: 'Newsletters', text: 'A sign-up form people trust, and a list that you own and can move whenever you like.' }] }),
    B.split({ title: 'Your readers are not a product', text: ['We build creator sites without hidden trackers. You can still learn what people enjoy, using simple counts that do not follow anyone around the web.', 'It is kinder to your readers, and it usually makes the site faster too.'], img: 'open-book', btn: 'Read our guides', href: '/resources/guides/index.html' }),
    B.gallery('recording', 'headphones', 'pages'),
    B.cta({ title: 'What are you making?' })),

  page('/who/charities.html', 'For Charities & Communities', 'Clear, accessible websites for charities, clubs and community groups.',
    B.lightHero({ title: 'Clear websites for groups that do good', text: ['People come to a charity site to get help, give help or check that you are real. We design for all three, and for the volunteer who will look after the site next year.', 'Plain words, simple forms and nothing that needs a specialist to update.'], img: 'reading' }),
    B.split({ title: 'Everyone should be able to use it', text: ['Your visitors may be worried, in a hurry, using an old phone or listening to the page instead of reading it.', ticks('Text that is easy to see and easy to understand', 'Forms that can be filled in with one hand', 'Pages that load on a weak signal')], img: 'phone-bag' }),
    B.center({ title: 'What a community site should always do', text: ['Say who you are and who you help in the first sentence. Put the phone number where people can find it. Make giving and volunteering equally easy. Show where the money goes.', 'If a visitor needs help urgently, the way to get it should be on every page.'] }),
    B.cta({ title: 'Tell us about your group' }))
];

/* ---------- Services ---------- */
const services = [
  page('/services/web.html', 'Websites', 'Fast, accessible marketing sites, shops and web apps.',
    B.darkHero({ img: 'hands-laptop', title: 'Websites people can use on the first try', text: ['Most visitors give a new page a few seconds. We plan each one around the question they arrived with, then make sure the answer loads quickly and reads well on any screen.', 'You see real pages in a real browser from the early days of the project, so there are no surprises at the end.'] }),
    B.split({ title: 'Why good-looking sites still fail', text: ol('The page looks finished in a slideshow, but nobody has tried it on a small phone with one bar of signal.', 'Every department gets a box on the home page, so the visitor cannot tell what matters.', 'The site is built in a way that only its maker understands, so nobody dares to change it.'), img: 'phone-street' }),
    B.split({ flip: true, title: 'What we do instead', text: ['We start with the words and the order of things, then design, then code. Each step is tested before the next one begins.', 'You receive simple, well-organised files, a short guide and a list of what was checked.'], img: 'wireframe' }),
    B.icons({ title: 'Marketing sites', intro: 'For businesses and studios that need to explain what they do and make it easy to take the next step.', items: [
      { icon: 'words', title: 'A clear message', text: 'We agree on what the page must say in one sentence, and cut whatever does not support it.' },
      { icon: 'pencil', title: 'A design of your own', text: 'Built from your colours, type and pictures, with a small set of parts you can reuse.' },
      { icon: 'bolt', title: 'Light pages', text: 'Images are sized for the screen, and scripts are added only when they earn their place.' }] }),
    B.icons({ cols: 2, title: 'Online shops', intro: 'For sellers who want people to find the right thing and pay for it without a struggle.', items: [
      { icon: 'search', title: 'Easy to find', text: 'Search that forgives spelling mistakes, filters that make sense and photos that show the real size.' },
      { icon: 'check', title: 'Easy to pay', text: 'A short checkout with clear costs before the last step, on a payment service your customers already trust.' }] }),
    B.icons({ cols: 2, title: 'Web apps', intro: 'For teams that need a tool rather than a brochure: bookings, dashboards, members’ areas.', items: [
      { icon: 'people', title: 'The right access', text: 'Each person sees what they need and nothing they should not. We plan this first, not last.' },
      { icon: 'lock', title: 'Careful with data', text: 'We collect as little as possible, keep it safe and make it possible to delete.' }] }),
    B.split({ title: 'What you receive', text: [ol('A plan of the site on one page', 'Working pages you can try from the first weeks', 'Checks for phones, keyboard use, contrast and speed', 'A guide to updating the site yourself')], img: 'sketchbook' }),
    B.cta({ title: 'Which page would you fix first?' })),

  page('/services/apps.html', 'Apps', 'Mobile and web apps that start with one job and do it well.',
    B.darkHero({ img: 'phone', title: 'Apps that start with one job and do it well', text: ['People keep very few apps. The ones they keep solve a small problem reliably, open fast and never lose their work.', 'We help you find that one job, design it down to the last button and build it so there is room to grow.', 'And we plan for the awkward moments: no signal, an old phone, or a call in the middle of a form.'] }),
    B.split({ title: 'Why build it with us?', text: ticks('One team for design and code', 'A version you can hold early on', 'Plain answers about what is possible'), img: 'phone-bag' }),
    B.split({ flip: true, title: 'Planning that saves money', text: ['The cheapest feature is the one you find out you do not need. We test ideas with sketches and clickable drafts before anyone writes code.', '<strong>One clear task.</strong> We name the single thing the app must do on day one.', '<strong>A paper version.</strong> We walk through it with you, screen by screen, and look for the places where people could get stuck.', '<strong>A short list.</strong> Everything else goes on a list called “later”, so good ideas are not lost.'], img: 'sticky-write' }),
    B.split({ title: 'Built for real phones', text: ['Not everyone has a new phone and fast internet, so we do not design as if they did.', '<strong>Works offline where it matters.</strong> What you type is saved on the phone first and sent when there is a signal.', '<strong>Large enough to tap.</strong> Buttons are sized for thumbs, not for mouse pointers.', '<strong>Kind to the battery.</strong> Work happens in the background only when it has to.'], img: 'beach' }),
    B.split({ flip: true, title: 'After the launch', text: ['Launch day is when you begin to learn. We help you listen to the people using the app and choose what to improve.', '<strong>Crash reports.</strong> We see problems early and fix the cause.', '<strong>Small updates.</strong> Little and often is safer than one big release.', '<strong>Your accounts.</strong> The store listings and the code belong to you.'], img: 'laptop-chart' }),
    B.cta({ title: 'Have an app in mind? Let’s find its one job.' })),

  page('/services/care.html', 'Care plans', 'Updates, fixes and regular checks after your site or app is live.',
    B.darkHero({ img: 'wheat', title: 'Keep it healthy after launch', text: ['A website is more like a garden than a poster. Links break, software ages and your business changes.', 'A care plan keeps an eye on all of it, so small problems stay small.'] }),
    B.center({ title: 'Look after what matters', text: 'We agree on what must never break – the contact form, the checkout, the opening hours – and check those first, every time.' }),
    B.split({ title: 'Regular checks', text: ['We visit your site the way a customer would: on a phone, from a search, looking for something specific.', 'You get a short note in plain language that says what we looked at, what we fixed and what we suggest.'], img: 'notebook' }),
    B.split({ flip: true, title: 'Safe updates', text: ['Updates are tried on a copy of the site before they reach the real one. If something goes wrong, we can go back.', 'Nothing important is changed on a Friday afternoon.'], img: 'code-wide' }),
    B.split({ title: 'Small improvements', text: ['A new photo, a clearer sentence, a form with one question fewer. Small changes add up.', 'You can send ideas whenever they come to you. We group them, tell you which are worth doing and do them together.'], img: 'pen' }),
    B.icons({ title: 'Built for quiet days', intro: 'Good care is mostly invisible. These are the three things we do to keep it that way.', items: [
      { icon: 'eye', title: 'We watch', text: 'Simple monitoring tells us if the site is slow or cannot be reached.' },
      { icon: 'book', title: 'We write it down', text: 'Every change is recorded with its reason, so anyone can pick up the work.' },
      { icon: 'lock', title: 'We keep copies', text: 'Backups are made regularly, and we test that they can be restored.' }] }),
    B.band({ title: 'Already have a site that somebody else built?', text: 'We can look after it too. We start with a review and tell you honestly whether it is worth repairing or time to replace it.', btn: 'Ask for a review', href: CONTACT }),
    B.cta({ title: 'Make next year a quiet one' })),

  page('/services/brand.html', 'Branding', 'Names, logos, colour and type that make a small business easy to recognise.',
    B.darkHero({ img: 'paint', title: 'Be easy to recognise and hard to forget', text: ['A brand is what people remember when you are not in the room. We design the parts you can control: the name, the mark, the colours, the type and the way you speak.', 'Then we show your team how to use them without needing us.'] }),
    B.center({ title: 'Small rules, used every day', text: ['The best brand rules fit on a few pages. If they are longer than that, people stop following them.', 'So we keep them short and test them on the things you really make: an invoice, a van, a profile picture, a sign on the door.'] }),
    B.band({ title: 'What if a bookshop felt the same online as it does in person?', btn: 'Read the concept', href: '/resources/case-studies/lantern.html' }),
    B.icons({ title: 'Three tests for a good mark', items: [
      { icon: 'heart', title: 'It fits', text: 'It feels like you, not like everybody else in your field.' },
      { icon: 'bolt', title: 'It is simple', text: 'You could sketch it from memory after seeing it twice.' },
      { icon: 'check', title: 'It works small', text: 'It is still clear at the size of a fingernail, in one colour.' }] }),
    B.panels([
      { color: 'pine', icon: 'chat', title: 'Listen first', text: 'We talk to you, and if we can, to the people who buy from you. The words they use are often better than anything we could invent.' },
      { color: 'sun', icon: 'pencil', title: 'Draw a lot', text: 'Most sketches are thrown away. You see a small number of directions, each one with a reason, never a wall of forty logos.' },
      { color: 'ink', icon: 'eye', title: 'Test it in place', text: 'We put the design where it will live: on a phone, on a parcel, in bad light. What looks good on a white page can disappear on a busy street.' },
      { color: 'plain', icon: 'book', title: 'Hand it over', text: 'You receive the logo files, the colours, the fonts and their licences, and a short guide with examples of what to do and what to avoid.' }]),
    B.cta({ title: 'Ready to look like yourself?' })),

  page('/services/motion.html', 'Interface motion', 'Interface motion that explains, guides and stays out of the way.',
    B.darkHero({ img: 'trails', title: 'Movement with a reason', text: ['Good motion answers a question: where did that go, did my tap work, what should I look at now?', 'We design and build the small movements that make an interface easier to follow, and leave out the ones that only slow it down.'] }),
    B.cards({ title: 'Three ways we can help', items: [
      { img: 'bridge', title: 'Interface motion', text: 'Menus, panels, buttons and page changes that feel connected to what you did.' },
      { img: 'storyboard', title: 'Explainers', text: 'Short sequences that show how something works, one step at a time.' },
      { img: 'research', title: 'Motion reviews', text: 'We look at what already moves in your product and tell you what to keep, change or remove.' }] }),
    B.band({ color: 'ink', title: 'Not sure whether an animation helps? There are four questions you can ask it', btn: 'See the motion workshop', href: '/workshops/motion-basics.html' }),
    B.split({ flip: true, title: 'If you notice it every time, it is too much', text: ['An animation you see once can be playful. One you see fifty times a day should be almost invisible.', 'We decide how often people will meet each movement before we decide how it looks.'], img: 'street' }),
    B.panels([
      { color: 'ink', img: 'phone-street', title: 'Show what happened', text: ['A button that dips when it is pressed tells you it heard you.', ul('Feedback in a fraction of a second', 'Panels that leave the way they came', 'Changes that never jump')] },
      { color: 'pine', img: 'city', title: 'Keep it quick', text: ['Most interface movement should be over in less than a third of a second. It should start fast, so the page feels as if it answered at once.', 'If the user changes their mind halfway, the movement should follow.'] },
      { color: 'plain', img: 'water', title: 'Respect people who prefer less', text: 'Large movement can make some people feel ill. Every animation we build has a calm version that appears when a visitor’s device asks for less motion.' },
      { color: 'plain', img: 'code', title: 'Hand over real code', text: ['A video of an animation is not an animation. You receive working code with named timings, so your developers can use the same ones everywhere.'] }]),
    B.cta({ title: 'Which part of your product feels slow or confusing?' })),

  page('/services/words.html', 'Writing', 'Headlines, labels, help pages and error messages written in plain language.',
    B.darkHero({ img: 'pen', title: 'Say it so people understand it the first time', text: ['Words do most of the work on a page. They explain, they reassure and they tell you what the button does.', 'We write them at the same time as the design, so the two fit together.'] }),
    B.heading('Good writing gets out of the way', 'People skim. We put the answer first, use the words your customers use and stop when we have said enough.'),
    B.icons({ items: [
      { icon: 'star', title: 'Headlines', text: 'One clear promise at the top of the page, in words you would say out loud.' },
      { icon: 'hand', title: 'Buttons and forms', text: 'Labels that say what will happen, and questions that explain why we ask.' },
      { icon: 'chat', title: 'Help and errors', text: 'Messages that say what went wrong and what to do next, without blame.' }] }),
    B.split({ title: 'Websites', text: ['We interview you, read what your customers write to you and turn both into pages that sound like a person.', ticks('Page plans and headlines', 'Service and product descriptions', 'About pages that are really about you')], img: 'coffee' }),
    B.split({ flip: true, title: 'Apps and tools', text: ['Every label, hint and empty screen is written on purpose. We keep a word list, so the same thing always has the same name.', ticks('Button and menu labels', 'First-run guidance', 'Emails and notifications')], img: 'phone-notes' }),
    B.icons({ title: 'Make every word count', intro: 'Four habits you will notice in our writing.', cols: 4, items: [
      { icon: 'bolt', title: 'Short', text: 'If a sentence works without a word, the word goes.' },
      { icon: 'eye', title: 'Specific', text: 'Numbers, names and dates instead of “soon” and “leading”.' },
      { icon: 'heart', title: 'Kind', text: 'We never blame the reader for a mistake.' },
      { icon: 'check', title: 'True', text: 'No claim that you cannot stand behind.' }] }),
    B.cards({ title: 'Words in practice', items: [
      { img: 'notebook', title: 'Before you build', text: 'How to turn a loose idea into one page that a designer can price.', href: '/resources/guides/brief.html', btn: 'Read the guide' },
      { img: 'numpad', title: 'Better errors', text: 'What to write when something goes wrong, with examples.', href: '/resources/blog/kinder-error-messages.html', btn: 'Read the post' },
      { img: 'pages', title: 'Plain language', text: 'A short guide to writing that everybody can follow.', href: '/resources/guides/plain-words.html', btn: 'Read the guide' }] }),
    B.cta({ title: 'Which page do people keep misreading?' })),

  page('/services/strategy.html', 'Strategy', 'Decide what to build first, who it is for and how you will know it works.',
    B.darkHero({ img: 'drawing', title: 'Decide what to build before you build it', text: ['The most expensive mistakes are made in the first week. A short, focused planning phase helps you avoid them.', 'It ends with a plan on one page, a clickable sketch and a realistic list of costs.'] }),
    B.icons({ cols: 4, title: 'The four questions we answer', hideTitle: true, items: [
      { icon: 'people', title: 'Who is it for?', text: 'One person in one situation. “Everyone” is not an answer.' }, { icon: 'star', title: 'What must it do?', text: 'The one job people would miss if it were gone.' }, { icon: 'clock', title: 'What can wait?', text: 'Usually more than anybody expects.' }, { icon: 'check', title: 'How will we know?', text: 'A sign of success you can see without a spreadsheet.' }] }),
    B.band({ color: 'ink', title: 'A wish list is not a plan. A plan is one promise, small enough to test on real people next week' }),
    B.split({ flip: true, title: 'Finding the first version', text: ['We put every idea on the wall, then ask one question about each: would somebody miss it on the first day?', 'What is left is usually smaller than you expected, and a great deal easier to finish.'], img: 'stickies' }),
    B.split({ title: 'Trying it on paper', text: ['A clickable sketch takes days, not months. Put it in front of five people and you will see where they hesitate.', 'We help you watch without helping, and write down what you see.'], img: 'storyboard' }),
    B.band({ title: 'Concept: Tidepool', text: 'How a swimming club could replace five group chats with one screen that answers a single question.', btn: 'Read it here', href: '/resources/case-studies/tidepool.html' }),
    B.cta({ title: 'Want to find your first version?' })),

  page('/services/insight.html', 'User research', 'Simple research that shows how people really use your site or app.',
    B.darkHero({ img: 'research', title: 'Find out what people really do', text: ['Opinions are easy to collect. Behaviour is more useful. We show you where people get stuck, in their own words and on their own phones.'] }),
    B.center({ title: 'Small studies, clear answers and no jargon', text: 'You do not need a laboratory. You need a good question, a few of the right people and somebody who listens.' }),
    B.panels([
      { color: 'ink', img: 'phone-bag', title: 'Watch someone use it', text: ['We ask people to do a real task and stay quiet while they try.', 'The places where they pause tell you more than any survey.'] },
      { color: 'pine', img: 'charts', title: 'Count what matters', text: [ul('Did they finish the task?', 'Where did they give up?', 'What did they search for?'), 'We measure a few things that lead to a decision, and ignore the rest.'] },
      { color: 'plain', img: 'phone-notes', title: 'Read what they write', text: ['Reviews, emails and questions to your shop are free research. We sort them, look for patterns and show you what comes up most.'] },
      { color: 'plain', img: 'writing', title: 'Leave with a list', text: ['Every study ends with a short list in order of importance: fix this now, plan this next, leave this alone.'] }]),
    B.split({ title: 'Learn to do it yourself', text: ['Our website basics workshop includes a session on testing your own site with five people and a notebook.'], img: 'notebook', btn: 'See the workshop', href: '/workshops/website-basics.html' }),
    B.cta({ title: 'Ready to see your site through somebody else’s eyes?' }))
];

/* ---------- Learning ---------- */
const lesson = o => page(o.url, o.name, o.desc,
  B.lightHero({ title: o.title, text: o.intro, img: o.img, btn: 'Ask about a session', href: '#session' }),
  B.section(`<div class="note"><h2>${o.learnTitle}</h2><div class="copy">${ticks(...o.learn)}<p>${o.forWho}</p></div></div>`),
  B.split({ title: o.tryTitle, text: o.tryText, img: o.tryImg, btn: o.tryBtn, href: o.tryHref }),
  B.icons({ title: 'How a workshop works', items: [
    { icon: 'clock', title: 'Fits around work', text: 'Short parts, live or in your own time. Nobody has to give up a whole day.' },
    { icon: 'check', title: 'On your own site', text: 'You practise on the pages you are responsible for, so you leave with something fixed.' },
    { icon: 'chat', title: 'Questions afterwards', text: 'The good ones always arrive a week later. Send them, and we answer in plain language.' }] }),
  B.form({ id: 'session', title: 'Ask about a session', intro: `Tell us who would join and what you would like to get out of the ${o.name.toLowerCase()} workshop.`, subject: `${o.name} workshop`, topics: ['A workshop for my team', 'A place for one person', 'A question about the material'] }));

const learning = [
  lesson({ url: '/workshops/website-basics.html', name: 'Website basics', desc: 'A plain-language workshop about how websites work and how to look after one.',
    title: 'Understand the website you are responsible for', intro: ['You do not need to write code to make good decisions about a website. You need to know what the parts are called, what can go wrong and which questions to ask.', 'This workshop covers exactly that, in ordinary words.'], img: 'window-desk',
    learnTitle: 'From “I just inherited this” to knowing what to do next',
    learn: ['Know the difference between a domain, hosting and the site itself, and who should own each one', 'Read a quote from a developer and spot what is missing', 'Test your own site with five people and a notebook', 'Make a simple plan for updates and backups'],
    forWho: 'This workshop is designed for shop owners, managers and volunteers who look after a site that somebody else built',
    tryTitle: 'Try it now: the phone test', tryText: ['Take out your phone, turn off the Wi-Fi and open your site. Can you find the price, the address and a way to get in touch in under a minute?', 'If not, you have just found your first three jobs.'], tryImg: 'phone-street', tryBtn: 'Read our guides', tryHref: '/resources/guides/index.html' }),
  lesson({ url: '/workshops/accessibility-basics.html', name: 'Accessibility basics', desc: 'Learn to find and fix the most common accessibility barriers.',
    title: 'Build pages that work for everyone', intro: ['Some people listen to the web. Some use only a keyboard. Many simply forgot their glasses.', 'This workshop shows you how to find the barriers that stop them, and how to remove the common ones.'], img: 'numpad',
    learnTitle: 'Turn good intentions into simple habits',
    learn: ['Check contrast, text size and headings in minutes', 'Use a page with only a keyboard and see what breaks', 'Write image descriptions that help', 'Label forms so that nobody has to guess'],
    forWho: 'This workshop is designed for anybody who designs, writes or builds for the web – beginners are welcome',
    tryTitle: 'Try it now: put the mouse away', tryText: ['Open your site and use only the Tab, Enter and arrow keys. Can you see where you are? Can you open the menu and leave it again?', 'It takes two minutes, and it finds real problems.'], tryImg: 'hands-laptop', tryBtn: 'Read the guide', tryHref: '/resources/guides/access.html' }),
  lesson({ url: '/workshops/motion-basics.html', name: 'Motion basics', desc: 'Learn when an interface should move, how fast, and when to leave it still.',
    title: 'Know when to move and when to stay still', intro: ['Animation can make an interface clearer, or make it feel slow. The difference is a handful of decisions.', 'This workshop teaches those decisions with examples you can change yourself.'], img: 'bridge',
    learnTitle: 'Learn the four questions behind every good animation',
    learn: ['How often will people see it?', 'What does it explain?', 'Is it quick enough to feel like an answer?', 'What happens for people who prefer less motion?'],
    forWho: 'This workshop is designed for product designers and front-end developers who want one shared language for movement',
    tryTitle: 'Try it now: halve it', tryText: ['Find an animation in your product and make it twice as fast. Use it for a day.', 'Most of the time, nobody will want the old one back.'], tryImg: 'code-wide', tryBtn: 'Read the guide', tryHref: '/resources/guides/motion.html' }),
  lesson({ url: '/workshops/page-speed-basics.html', name: 'Page speed basics', desc: 'Learn what makes a page slow and which fixes are worth doing first.',
    title: 'Make your pages light and keep them that way', intro: ['A slow page costs you visitors you never hear from. The good news is that a few causes are behind most of the delay.', 'This workshop shows you how to find them and how to stop them coming back.'], img: 'trails',
    learnTitle: 'Find the heavy parts and fix them in the right order',
    learn: ['Read a loading report without panic', 'Choose the right size and format for images', 'Spot scripts that nobody needs any more', 'Set a limit that the whole team agrees on'],
    forWho: 'This workshop is designed for marketing teams, content editors and developers who share one website',
    tryTitle: 'Try it now: count the pictures', tryText: ['Open your busiest page and look at the size of each image. Is any one of them larger than all of the text put together?', 'It almost always is. Start there.'], tryImg: 'overhead', tryBtn: 'Read the guide', tryHref: '/resources/guides/speed.html' })
];

/* ---------- About ---------- */
const roles = [
  ['plan', 'Strategy', 'Turns a long wish list into one clear page.'], ['pencil', 'Design', 'Draws, tests and draws again.'], ['code', 'Engineering', 'Writes simple code that others can read.'],
  ['words', 'Writing', 'Finds plain words, from headline to error message.'], ['motion', 'Motion', 'Adds small movements with a clear reason.'], ['eye', 'Accessibility', 'Checks at every step, not at the end.']
];
const tile = (title, text, label, href, extra = '', preview = '', style = '') => `<article class="tile">${preview ? `<div class="preview"${style ? ` style="${style}"` : ''}>${preview}</div>` : ''}<h2>${title}</h2><p>${text}</p>${label ? `<a class="btn btn-line" href="${href}"${extra} aria-label="${label}: ${title}">${label}</a>` : ''}</article>`;
const tiles = list => B.section(`<div class="grid cols-3">${list.join('')}</div>`);
const logo = (name, w = 480) => `<img src="/images/press/logo-${name}.png" alt="Logo, ${name}" width="${w}" height="96">`;

const about = [
  page('/about/studio.html', 'About the studio', 'Huzaifa Khan is an independent studio for websites, apps and brands.',
    B.lightHero({ title: 'Small on purpose', text: 'Huzaifa Khan plans, designs, writes and builds digital products. We stay small so that the person you explain your problem to is also the person who solves it.', img: 'making' }),
    B.section(`<div class="note"><h2>Why the studio exists</h2><div class="copy"><p>Design and development are often done by separate teams that meet once, at the handover. The designer has moved on, the developer has questions, and the details fall into the gap between them.</p><p>Then the site goes live and everybody leaves. A year later it is slow, half the links are out of date, and nobody remembers why the checkout has two address forms.</p><p>We think the fix is boring: keep the team small, let the same people see it through, write down the reasons and finish the details. It does not make a dramatic story. It makes good websites.</p></div></div>`),
    B.gallery('writing', 'wireframe', 'code'),
    B.icons({ title: 'Six kinds of work, one conversation', items: roles.map(([icon, title, text]) => ({ icon, title, text })) }),
    B.band({ color: 'sun', title: 'We say no more often than you might expect', text: 'To features nobody asked for, to deadlines that depend on late nights, and to projects that are built to mislead the people who use them.', btn: 'Read our standards', href: '/legal/standards.html' }),
    B.cta({ title: 'Bring us the awkward problem', text: 'If we are not the right people for it, we will say so, and try to point you to somebody who is.' })),

  page('/about/press-kit.html', 'Press kit', 'Logos, colours and text you can use when you write about the studio.',
    B.pageTitle('Press kit', `Everything you need to write about the studio or show our logo. If something is missing, <a href="${CONTACT}">ask us</a>.`),
    tiles([
      tile('Logo, orange', 'Our main logo. Use it on black or very dark backgrounds.', 'Download', '/images/press/logo-orange.png', ' download', logo('orange'), '--b:#0b0a0d'),
      tile('Logo, black', 'For printing in one colour, or next to other logos.', 'Download', '/images/press/logo-black.png', ' download', logo('black')),
      tile('Logo, white', 'For dark photographs and coloured backgrounds.', 'Download', '/images/press/logo-white.png', ' download', logo('white'), '--b:#0b0a0d'),
      tile('Icon', 'A square version for profile pictures and small spaces.', 'Download', '/images/favicon.svg', ' download="huzaifa-khan-icon.svg"', '<img src="/images/favicon.svg" alt="Square icon" width="64" height="64">'),
      tile('Orange', 'Our main colour, #FF5A24. We use it for buttons, links and large areas.', '', '', '', ' ', '--b:#ff5a24'),
      tile('Night', 'The background, #0B0A0D. It is almost black, never pure black.', '', '', '', ' ', '--b:#0b0a0d;border:1px solid #6a6266')]),
    B.section(`<div class="note"><h2>In one sentence</h2><div class="copy"><p>“Huzaifa Khan is an independent studio that plans, designs, writes and builds websites, apps and brands.”</p><p>Headings are set in Big Shoulders Display and text in Onest. Both are free and open-source.</p><p>Please don’t stretch the logo, change its colours or place it on a busy picture. If you are not sure, use the black version.</p></div></div>`)),

  page('/about/life.html', 'How we work', 'How the studio works, what we value and how to introduce yourself.',
    B.lightHero({ title: 'Quiet mornings, clear writing, finished work', text: 'We work online, keep meetings short and protect the hours when the real work gets done.', img: 'recording', btn: 'Introduce yourself' }),
    B.split({ title: 'One plan that everybody can see', text: ['Small groups, one project at a time, and a written plan. When something changes, the plan changes too.', 'We would rather say “not yet” than promise something we cannot finish well.'], img: 'sticky-write' }),
    B.split({ flip: true, title: 'Four things we try to be', text: ['<strong>Clear.</strong> Say what you mean, in words anybody can follow.', '<strong>Kind.</strong> To the people who use our work, and to each other.', '<strong>Honest.</strong> About time, about cost and about mistakes.', '<strong>Finished.</strong> The last details are the ones people feel.'], img: 'trees' }),
    B.panels([
      { color: 'pine', title: 'Ideas are judged by their reasons', text: 'Not by who said them, or how loudly. Different backgrounds make better products, but only if everybody is heard.' },
      { color: 'plain', title: 'Tired people decide badly', text: 'We plan for normal working days. A plan that depends on late nights is a mistake in the plan.' },
      { color: 'plain', title: 'Unfinished work is shown early', text: 'It is easier to change a sketch than a finished page, and easier to talk about the work than about the person.' },
      { color: 'sun', title: 'What we learn gets written down', text: 'Tools change every year, and good judgement takes longer. Some of what we find ends up on our blog.' }], 'What that means on a Tuesday'),
    B.cta({ title: 'Would you like to introduce yourself?', text: 'We are always glad to meet people who care about details.', btn: 'Write to us' })),

  page(CONTACT, 'Contact', 'Tell us about your project.',
    B.pageTitle('Tell us what you are trying to do', 'You do not need a brief, a budget or the right words. Describe the problem the way you would to a friend.'),
    B.form({ title: 'Write to us', intro: ['If you are not sure where to start, answer these three questions:', ol('Who is this for?', 'What is hard for them today?', 'Why now?'), `Prefer your own email? Write to <a class="email" href="mailto:${email}">${email}</a>`], subject: 'Project enquiry', topics }),
    B.icons({ title: 'What happens next', items: [
      { icon: 'mail', title: 'We read it properly', text: 'A person reads your message and answers it. There is no automatic sequence of sales emails.' },
      { icon: 'chat', title: 'We ask a few questions', text: 'By email or on a short call, whichever you prefer. We work online, in any time zone.' },
      { icon: 'check', title: 'You get a straight answer', text: 'Whether we can help, what the first step would be, or who might be a better fit.' }] })),

  page('/about/newsletter.html', 'Newsletter', 'Occasional notes on design, code and clear writing.',
    B.lightHero({ title: 'Occasional notes, never noise', text: 'Now and then we send a short email about something we learned: a design decision, a useful check or a sentence that got better. No tracking, and leaving is as easy as joining.', img: 'park', btn: 'Join the list', href: '#join' }),
    B.form({ id: 'join', newsletter: true, title: 'Join the list', intro: 'One idea per email, written so you can use it the same day.', subject: 'Newsletter', topics: ['Everything', 'Design', 'Code and speed', 'Accessibility', 'Writing'] })),

  page('/about/developers.html', 'For developers', 'How we write, document and hand over code.',
    B.lightHero({ title: 'Code your team will not mind inheriting', text: 'If you are the developer who receives our work, this page is for you. It explains what you will find and why it is built that way.', img: 'code-wide' }),
    B.section(`<div class="note"><h2>Plain, documented and yours</h2><div class="copy"><p>Fewer tools, clear names and comments that explain reasons. Each project comes with a guide that covers how to run it, test it and change it.</p><p>This site is an example: ordinary HTML, CSS and a little JavaScript, put together by one small script.</p>${ticks('No password or key is ever stored with the code', 'The project runs from its written instructions alone', 'Every outside tool has a reason to be there, and it is written down')}</div></div>`),
    B.cards({ title: 'Notes from our workbench', items: [
      { img: 'code', title: 'Boring technology', text: 'Why the dull choice is often the one you will be glad you made.', href: '/resources/blog/in-praise-of-boring-technology.html' },
      { img: 'laptop-chart', title: 'A budget for pages', text: 'How to agree on a limit for page weight, and what to do when you pass it.', href: '/resources/blog/a-budget-for-page-weight.html' },
      { img: 'phone-street', title: 'Testing like a visitor', text: 'Five checks we run before we call a page finished.', href: '/resources/blog/five-checks-before-launch.html' }] }),
    B.cta({ title: 'Inheriting something from us?', text: 'Ask us anything about it. We remember why it was built that way, because we wrote it down.', btn: 'Ask a question' }))
];

/* ---------- Legal ---------- */
const legal = [
  page('/legal/standards.html', 'Our standards', 'The standards we hold our own work to.',
    B.pageTitle('The rules we hold ourselves to', ['These are the rules we follow in our own work. They are public so that you can hold us to them.', 'They cover how we design, build, write and work with people. We update them when we learn something new.']),
    B.prose(`${ul('<a href="#products">Product standards</a>', '<a href="#content">Content standards</a>', '<a href="#people">Working with people</a>', '<a href="#never">Work we do not take on</a>').replace('class="list"', 'class="list toc"')}
<h2 id="products">Product standards</h2><p>Everything we release should be useful, honest and possible to use for as many people as we can reach.</p>
<h3>Accessible by default</h3><p>We design and test with the Web Content Accessibility Guidelines, level AA, as our target. In practice that means:</p>${ul('Text and controls have enough contrast to read in poor light', 'Everything can be reached and used with a keyboard', 'Buttons are large enough to tap', 'Images that carry meaning have a description', 'Pages still work when text is enlarged to twice its size')}
<h3>Fast on ordinary devices</h3><p>We do not judge speed on our own computers. We test on slower connections and older phones, and we agree on a limit for page weight at the start of a project.</p>
<h3>Private by design</h3><p>We collect only what is needed to do the job. We do not add trackers unless a client asks for them and visitors are given a real choice.</p>
<h3>Safe to maintain</h3><p>Another developer should be able to run the project from the instructions alone. Passwords and keys are never stored with the code.</p>
<h2 id="content">Content standards</h2><h3>Be clear and honest</h3><p>We do not write claims that cannot be supported. In particular, we do not use:</p>${ul('Invented reviews, clients or numbers', 'Countdown timers that restart', 'Prices that grow at the last step', 'Buttons that try to shame people into clicking')}
<h3>Be respectful</h3><p>We write for people who may be tired, worried or new to the subject. We explain what a word means, or use a simpler one.</p>
<h3>Show concepts as concepts</h3><p>When we show a project that was made to explain our approach, we say so. The case studies on this site are concepts and are labelled that way.</p>
<h2 id="people">Working with people</h2><h3>Clear agreements</h3><p>Before work starts, both sides know what is included, what it costs and who owns the result. Changes are agreed in writing.</p>
<h3>Bad news early</h3><p>If something is late or was a mistake, we tell you as soon as we know, together with a suggestion for what to do.</p>
<h3>Credit</h3><p>We name the people whose work we use, and we follow the licence of every font, picture and piece of code.</p>
<h2 id="never">Work we do not take on</h2><p>We turn down projects that are designed to mislead people, to harm them or to make it hard for them to leave.</p><p>Last updated on 29 December 2026.</p>`)),

  page('/legal/privacy-hub.html', 'Privacy overview', 'Everything about privacy on this site, in one place.',
    B.pageTitle('Privacy, in one place', 'Here you can find everything about how this site treats your information.'),
    `${tiles([
      tile('Privacy policy', 'What happens to your information when you visit this site or write to us.', 'Find out more', '/legal/privacy-policy.html'),
      tile('Cookies', 'A short page, because this site does not set any.', 'Find out more', '/legal/cookies.html'),
      tile('Terms of use', 'The rules for using this site and what is on it.', 'Find out more', '/legal/terms.html'),
      tile('Studio standards', 'How we treat privacy in the products we build for others.', 'Find out more', '/legal/standards.html')])}`,
    B.center({ text: `For any other privacy question, please <a href="${CONTACT}">contact us</a>.` })),

  page('/legal/privacy-policy.html', 'Privacy Policy', 'What happens to your information when you visit this site or write to us.',
    B.pageTitle('Privacy policy', 'Last updated on 29 December 2026.'),
    B.prose(`<p>This page explains, in ordinary words, what this website does with your information. The short version: very little.</p>
<h3>1. Who is responsible</h3><p>This website is run by the studio Huzaifa Khan. You can reach us through the <a href="${CONTACT}">contact page</a>.</p>
<h3>2. When you visit</h3><p>This site has no analytics, no advertising and no tracking. Fonts, pictures and scripts are served from the site itself, so opening a page does not contact other companies.</p><p>The company that hosts the site may keep technical records, such as IP addresses and the time of a visit, to keep the service secure. We do not use those records to identify you.</p>
<h3>3. When you write to us</h3><p>The forms on this site do not send anything by themselves. They open your own email app with the message filled in, and you decide whether to send it. If you do, we receive your email address and whatever you wrote, and we use it to reply to you.</p>
<h3>4. The newsletter</h3><p>If you ask to join, we use your address only to send the newsletter. You can leave at any time by replying to any issue.</p>
<h3>5. How long we keep it</h3><p>We keep emails for as long as we need them to answer you or to do the work we agreed on, and then delete them.</p>
<h3>6. Sharing</h3><p>We do not sell or rent your information. We would share it only if the law required us to.</p>
<h3>7. Your rights</h3><p>You can ask us what we hold about you, ask us to correct it and ask us to delete it. Depending on where you live, you may also have the right to complain to a data protection authority.</p>
<h3>8. Changes</h3><p>If this policy changes, we will update this page and the date at the top.</p>`)),

  page('/legal/cookies.html', 'Cookies', 'This site does not set cookies.',
    B.pageTitle('Cookies', 'Last updated on 29 December 2026.'),
    B.prose(`<p>This website does not set any cookies, which is why you did not see a cookie banner.</p><h3>What is a cookie?</h3><p>A cookie is a small note that a website asks your browser to keep. Some are useful, such as the one that remembers what is in your shopping basket. Others follow you from site to site.</p><h3>If that changes</h3><p>If we ever need a cookie, we will explain it here first. If it is not strictly necessary, we will ask before setting it.</p>`)),

  page('/legal/terms.html', 'Terms of Use', 'The rules for using this site and what is on it.',
    B.pageTitle('Site terms of use', 'Last updated on 29 December 2026.'),
    B.prose(ol('<strong>Using this site.</strong> You are welcome to read, link to and share any page. Please do not try to damage the site or to get into parts that are not public.', '<strong>What belongs to us.</strong> The text and logo were made for the studio. Please ask before you publish them somewhere else. The press kit explains how to use our logo.', '<strong>What belongs to others.</strong> The fonts Big Shoulders Display and Onest are used under the SIL Open Font License. The photos are in the public domain (CC0). The people in them have no connection with the studio.', '<strong>Concept projects.</strong> The case studies describe ideas. The names in them are invented and do not refer to real businesses.', '<strong>Our guides.</strong> We write them carefully, but they are general information and not professional advice for your situation.', '<strong>Links.</strong> We are not responsible for other websites that we link to, or that link to us.', '<strong>Contracts.</strong> These terms cover the website only. Work for clients is covered by a separate written agreement.', '<strong>Changes.</strong> We may update these terms. The date at the top shows the latest version.')))
];

const lost = { url: '/404.html', absolute: true, title: 'Page not found | Huzaifa Khan', desc: 'This page does not exist.', body: B.section(`<p class="lost" aria-hidden="true">404</p><div class="copy"><h1>We could not find that page</h1><p>The address may be mistyped, or the page may have moved.</p>${B.btn('Go to the home page', '/index.html')}</div>`) };

module.exports = [...who, ...services, ...learning, ...about, ...legal, lost];
