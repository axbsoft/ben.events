/* benevents agency — /v2 and /v3: other layouts of the home page, for review (v2.html, v3.html; kept out of search engines).
   Written by build.mjs from the home page in English (index.html), so that their menus, services and projects are
   always those of the site; only the order and the shape of the sections change, and some of the words.

   What the two share (the layout):
     the clients' logos right under the first picture;
     the agency as "Creativity meets technical precision", next to the sound desk, after the projects;
     the approach, the map, the photo wall and the contact form as on the home page.

   /v2, the layout with new words and pictures:
     the first picture is a conference, "Extraordinary events. Engineered to perfection.";
     the logos are white copies (assets/img/clients/*-white.png), in a framed band;
     the four services are four cards; the projects are a grid, the first two large;
     new titles for the services, the projects and the contact.

   /v3, the layout with the home page's own voice:
     the first picture, its title ("We compose moments worth remembering.") and its buttons are the home page's,
     with a line under the title that names what the agency sells;
     the logos are the clients' own files, in their colours, each on a white tile, moving from right to left
     without a frame, after a small "Trusted by" label (a logo added to the home page's list joins the line);
     the services keep the home page's panels, the projects slide sideways, all of them; their titles are the home page's;
     the agency and the approach have their own words ("v3.…"): who does the work, then what the client receives at each step.

   Same look as the rest of the site: its styles (style.css), plus assets/css/versions.css for the layout.
   The French words are in assets/js/i18n.js under "v2.…": the pages switch language in place, at the same address. */

const VERSIONS = {
  v2: { n: 2, words: 'new', logos: 'white', services: 'cards', projects: 'grid' },
  v3: { n: 3, words: 'home', logos: 'move', services: 'panels', projects: 'strip' },
};

function versionPage(home, id) {
  const V = VERSIONS[id];
  let s = home;
  const must = (x, what) => { if (!x) throw new Error(id + ': ' + what + ' not found in index.html'); return x; };
  const swap = (from, to, what) => {
    if (typeof from === 'string') { must(s.includes(from), what); s = s.replace(from, () => to); }
    else { must(from.test(s), what); s = s.replace(from, to); }
  };

  // the head: its own title (kept when the language changes), out of search engines; the layout's styles
  swap('<html lang="en">', `<html lang="en" data-keep-title data-layout="${id}">`, 'the html tag');
  swap(/<!-- head:seo[^>]*-->\n[\s\S]*?\n<!-- \/head:seo -->/, `<!-- ${id}: another layout of the home page, for review; written by tools/site/versions.mjs -->
<title>Home page, version ${V.n} | benevents agency</title>
<meta name="description" content="Another layout of the home page of benevents agency, for review.">
<meta name="robots" content="noindex, nofollow">`, 'the head:seo lines');
  swap('<link rel="stylesheet" href="assets/css/style.css">', '<link rel="stylesheet" href="assets/css/style.css">\n<link rel="stylesheet" href="assets/css/versions.css">', 'the stylesheet');

  // the first picture
  if (V.words === 'new') {
    swap('href="assets/img/hero-phone.webp"', 'href="assets/img/hero-v2-phone.webp"', 'the preload of the phone picture');
    swap('href="assets/img/hero.webp"', 'href="assets/img/hero-v2.webp"', 'the preload of the first picture');
    swap(/<p class="hero__title">[\s\S]*?<\/p>/, `<p class="hero__title">
      <span class="line"><span data-i18n="v2.hero.l1">Extraordinary events.</span></span>
      <span class="line"><span data-i18n="v2.hero.l2">Engineered to</span></span>
      <span class="line"><span><em data-i18n="v2.hero.l3">perfection.</em></span></span>
    </p>`, 'the title of the first picture');
    swap(/<span data-i18n="hero.cta">[^<]*<\/span>/, '<span data-i18n="v2.hero.cta">Start your project</span>', 'the first button');
    swap(/<span data-i18n="hero.cta2">[^<]*<\/span>/, '<span data-i18n="v2.hero.cta2">Explore our work</span>', 'the second button');
  }
  swap(/<p class="hero__lede" data-i18n="hero.lede">[^<]*<\/p>/, V.words === 'new'
    ? '<p class="hero__lede" data-i18n="v2.hero.lede">We design, produce and deliver corporate events across Morocco. From creative concept to final execution, one agency brings it all together.</p>'
    : '<p class="hero__lede" data-i18n="v3.hero.lede">We design, produce and run corporate events across Morocco: conferences, ceremonies, receptions, and the stage, sound and screens behind them.</p>', 'the lede');

  // the clients: their logos right under the first picture (white copies in a band, or their own files in a moving line);
  // their section keeps only the quotes
  const clients = must(/<section class="clients" id="clients">[\s\S]*?<\/section>\n/.exec(s), 'the clients section')[0];
  const list = must(/<div class="clients__group">([\s\S]*?)<\/div>\n\s*<div class="clients__group" aria-hidden="true">/.exec(clients), 'the logos')[1];
  const logos = [...list.matchAll(/<img src="assets\/img\/clients\/([a-z0-9-]+)\.(svg|png)" alt="([^"]+)"/g)];
  must(logos.length, 'a logo');
  const label = '<h2 class="trust__label" id="trust-t"><i aria-hidden="true"></i><span data-i18n="v2.cl.band">Trusted by leading brands and institutions.</span></h2>';
  // the moving line: the logos four times over (the line slides by two of them, then starts again: wide enough for any screen);
  // only the first is read out; its speed stays the same when a logo is added. The files are fetched with the page, after
  // the rest (a logo waiting to be seen would arrive late: it enters from the side, already on screen)
  const group = hidden => `          <ul class="trust__group"${hidden ? ' aria-hidden="true"' : ''}>
${logos.map(m => `            <li class="client"><img src="assets/img/clients/${m[1]}.${m[2]}" alt="${hidden ? '' : m[3]}" decoding="async" fetchpriority="low"></li>`).join('\n')}
          </ul>`;
  const trust = V.logos === 'move' ? `<!-- Clients: their own logos, moving, right under the first picture -->
<section class="trust trust--move" id="clients" aria-labelledby="trust-t">
  <div class="wrap">
    <div class="trust__line" data-reveal>
      <h2 class="eyebrow trust__pill" id="trust-t"><i aria-hidden="true"></i><span data-i18n="v3.cl.pill">Trusted by</span></h2>
      <div class="trust__marquee">
        <div class="trust__track" style="animation-duration: ${Math.round(logos.length * 2 * 4.4)}s">
${[false, true, true, true].map(group).join('\n')}
        </div>
      </div>
    </div>
  </div>
</section>
` : `<!-- Clients: their logos, right under the first picture -->
<section class="trust" id="clients" aria-labelledby="trust-t">
  <div class="wrap">
    <div class="trust__row" data-reveal>
      ${label}
      <ul class="trust__logos">
${logos.map(m => `        <li><img src="assets/img/clients/${m[1]}-white.png" alt="${m[3]}" loading="lazy"></li>`).join('\n')}
      </ul>
    </div>
  </div>
</section>
`;
  const voices = must(/ *<!-- Key figures[\s\S]*?<div class="wrap voices" hidden>[\s\S]*?<\/div>\n {2}<\/div>\n/.exec(clients), 'the client quotes')[0];
  swap(clients, `<section class="clients" id="voices">\n${voices}</section>\n`, 'the clients section');
  swap(/(<\/section>\n)(\n<!-- About -->)/, (m, a, b) => a + '\n' + trust + b, 'the end of the first picture');

  // the agency becomes "creativity meets technical precision", after the projects
  const about = must(/<!-- About -->\n<section class="about section" id="about">[\s\S]*?<\/section>\n\n/.exec(s), 'the agency section')[0];
  const principles = must(/ *<p class="pillars__h"[\s\S]*?<p class="about__more"[^\n]*\n/.exec(about), 'the principles')[0];
  swap(about, '', 'the agency section');
  const said = V.words === 'new'
    ? ['<span data-i18n="v2.about.t1">Creativity meets technical</span> <em data-i18n="v2.about.t2">precision.</em>', '<p class="lede" data-reveal data-i18n="v2.about.p1">One team. Every detail. From the first brief to the final cue.</p>']
    : ['<span data-i18n="v3.about.t1">Designed and run by the</span> <em data-i18n="v3.about.t2">same team.</em>', must(/<p class="lede"[^>]*data-i18n="about\.p1">[^<]*<\/p>/.exec(about), 'the first lines of the agency')[0]];
  const craft = `<!-- The agency, next to the sound desk -->
<section class="craft section" id="about">
  <div class="wrap">
    <div class="craft__box">
      <figure class="craft__media" data-reveal="clip"><div class="media" data-img="craft" data-parallax="0.06"></div></figure>
      <div class="craft__text">
        <p class="eyebrow" data-reveal><i></i><span data-i18n="about.eyebrow">The Agency</span></p>
        <h2 class="h2" data-reveal>${said[0]}</h2>
        ${said[1]}
${principles.replace(/^ {6}/gm, '        ')}      </div>
    </div>
  </div>
</section>

`;
  swap('<!-- Process -->\n', craft + '<!-- Process -->\n', 'the approach section');

  // /v3, the agency and the approach in its own words: nothing said twice, and the words of a company event
  if (V.words === 'home') {
    const word = (key, text) => swap(new RegExp('data-i18n="' + key.replace(/\./g, '\\.') + '">[^<]*<'), `data-i18n="v3.${key}">${text}<`, 'the words "' + key + '"');
    word('about.v3', 'One person answers, whatever the question.');
    word('pr.title', 'You always know what comes next.');
    word('pr.1.t', 'Brief'); word('pr.1.d', 'Your objective, your audience, your message. Then the date, the city and the budget.');
    word('pr.2.t', 'Proposal'); word('pr.2.d', 'A creative concept, mood boards and a clear budget: what your event will look like, and what it will cost.');
    word('pr.3.t', 'Preparation'); word('pr.3.d', 'Venue, suppliers, technicians and schedules, coordinated by one dedicated producer.');
    word('pr.4.t', 'Show day'); word('pr.4.d', 'Our own team sets up, runs every cue from the control desk, then dismantles. You look after your guests.');
  }

  // the services: four cards (or the home page's panels, left as they are)
  if (V.words === 'new') swap(/<h2 class="h2" data-reveal data-i18n="srv.title">[^<]*<\/h2>/, '<h2 class="h2" data-reveal data-i18n="v2.srv.title">Built to make an impact.</h2>', 'the title of the services');
  if (V.services === 'cards') swap('<div class="srv">', '<div class="srv srv--cards">', 'the services');

  // the statement goes (the agency section says it now)
  swap(/<!-- Statement -->\n<section class="statement">[\s\S]*?<\/section>\n\n/, '', 'the statement');

  // the projects: a grid, the first two large (or left as they are: all of them, sliding sideways)
  if (V.projects === 'grid') swap('<!-- Gallery (horizontal scroll) -->\n<section class="gallery" id="gallery">', '<!-- Projects: the first five, the first two large -->\n<section class="gallery gallery--grid" id="gallery">', 'the portfolio');
  if (V.words === 'new') {
    swap(/<h2 class="h2" data-reveal data-i18n="gal.title">[^<]*<\/h2>/, '<h2 class="h2" data-reveal data-i18n="v2.gal.title">Ideas brought to life.</h2>', 'the title of the portfolio');
    swap(/<h2 class="h1" data-reveal data-i18n="ct.title">[^<]*<\/h2>/, '<h2 class="h1" data-reveal><span data-i18n="v2.ct.t1">Let’s create something</span> <em data-i18n="v2.ct.t2">exceptional.</em></h2>', 'the title of the contact');
  }

  return s.replace('<!doctype html>\n', '<!doctype html>\n<!-- Written by tools/site/versions.mjs (run by build.mjs) from index.html: change those, then run build.mjs again. -->\n');
}

export const v2Page = home => versionPage(home, 'v2');
export const v3Page = home => versionPage(home, 'v3');
