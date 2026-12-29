// The home page. Its styles are in css/home.css and its movement in js/home.js.
module.exports = {
  url: '/index.html', home: true, title: 'Huzaifa Khan | Websites, apps and brands', desc: 'Huzaifa Khan is an independent studio that plans, designs, writes and builds websites, apps and brands.',
  body: `
<section class="hero pad"><img id="drift" src="/images/photos/trails.webp" alt="Orange light trails across a road at night" width="960" height="640">
  <div><h1><span>We make</span> <span>things people</span> <span>actually use</span></h1>
  <div class="hero-foot"><p>Huzaifa Khan is an independent studio for websites, apps and brands. Planned, designed, written and built by one small team.</p><a class="btn" href="#projects">See the projects</a></div></div></section>
<section class="say pad"><p id="say">Projects rarely go wrong in the code. They go wrong in the first week, when five people nod and picture five different websites.</p></section>
<section class="reel" id="projects"><div class="reel-in"><h2 class="pad">Six small problems</h2><div class="track" id="track" tabindex="-1">
  <a class="shot" href="/resources/case-studies/tidepool.html"><img src="/images/photos/beach.webp" alt="" width="960" height="640"><div><h3>Tidepool</h3><p>Concept app. One screen instead of a swimming club’s five group chats.</p></div></a>
  <a class="shot" href="/resources/case-studies/lantern.html"><img src="/images/photos/bookshop.webp" alt="" width="960" height="640"><div><h3>Lantern</h3><p>Concept shop. Books arranged by the people who recommend them.</p></div></a>
  <a class="shot" href="/resources/case-studies/harbour-lane.html"><img src="/images/photos/bus.webp" alt="" width="960" height="640"><div><h3>Harbour Lane</h3><p>Concept website. A bus timetable you can read in the rain.</p></div></a>
  <a class="shot" href="/resources/case-studies/second-helping.html"><img src="/images/photos/peppers.webp" alt="" width="960" height="640"><div><h3>Second Helping</h3><p>Concept app. Recipes that begin with what is already in the fridge.</p></div></a>
  <a class="shot" href="/resources/case-studies/fieldnote.html"><img src="/images/photos/sunrise.webp" alt="" width="960" height="640"><div><h3>Fieldnote</h3><p>Concept app. Notes that survive a wet field and no signal.</p></div></a>
  <a class="shot" href="/resources/case-studies/quiet-hours.html"><img src="/images/photos/library.webp" alt="" width="960" height="640"><div><h3>Quiet Hours</h3><p>Concept website. Booking a library room without the phone call.</p></div></a>
</div></div></section>
<section class="work pad" id="work"><h2>Hand us the hard part</h2><div class="work-in"><ul id="list">
  <li><a class="on" href="/services/web.html"><strong>Websites</strong><span>Answers before people lose patience.</span></a></li>
  <li><a href="/services/apps.html"><strong>Apps</strong><span>One useful job, on phones people really own.</span></a></li>
  <li><a href="/services/brand.html"><strong>Branding</strong><span>A name, a mark and a few rules that get followed.</span></a></li>
  <li><a href="/services/motion.html"><strong>Motion</strong><span>Small movements that show what just happened.</span></a></li>
  <li><a href="/services/words.html"><strong>Writing</strong><span>Words nobody has to read twice.</span></a></li>
  <li><a href="/services/strategy.html"><strong>Strategy</strong><span>What to build, and what to leave out.</span></a></li></ul>
  <div class="peek" id="peek" aria-hidden="true"><img class="on" src="/images/photos/hands-laptop.webp" alt=""><img src="/images/photos/phone.webp" alt=""><img src="/images/photos/paint.webp" alt=""><img src="/images/photos/bridge.webp" alt=""><img src="/images/photos/pen.webp" alt=""><img src="/images/photos/research.webp" alt=""></div></div></section>
<section class="how pad" id="how"><h2>No big reveal</h2><ol>
  <li><h3>Listen</h3><p>We write down what we heard on one page, and you correct it. That page gets a price.</p></li><li><h3>Sketch</h3><p>Rough drafts you can click through on your own phone. Ugly on purpose.</p></li><li><h3>Build</h3><p>Design, words and code grow together, on a private link you can open any day.</p></li><li><h3>Look after</h3><p>You get the keys and the guide. We watch how it is used and fix what is wrong.</p></li></ol></section>
<section class="end pad"><img src="/images/photos/arch.webp" alt="" loading="lazy"><h2>What are you trying to do?</h2><a class="btn" href="/about/contact.html">Start a project</a></section>
`
};
