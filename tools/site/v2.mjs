/* benevents agency — /v2: a second layout of the home page, for review (v2.html, kept out of search engines).
   Written by build.mjs from the home page in English (index.html), so that its menus, services and projects are
   always those of the site; only the order and the shape of the sections change, and some of the words:
     the first picture (a conference), "Extraordinary events. Engineered to perfection.";
     the clients' logos right under it (white copies: assets/img/clients/*-white.png);
     the four services as four cards; the projects as a grid, the first two large;
     the agency as "Creativity meets technical precision", next to the sound desk;
     the approach, the map, the photo wall and the contact form as on the home page.
   Same look as the rest of the site: its styles (style.css), plus assets/css/v2.css for the new layout.
   Its French words are in assets/js/i18n.js under "v2.…": the page switches language in place, at the same address. */

const must = (s, what) => { if (!s) throw new Error('v2: ' + what + ' not found in index.html'); return s; };

export function v2Page(home) {
  let s = home;
  const swap = (from, to, what) => {
    if (typeof from === 'string') { must(s.includes(from), what); s = s.replace(from, () => to); }
    else { must(from.test(s), what); s = s.replace(from, to); }
  };

  // the head: its own title (kept when the language changes), out of search engines; the conference photo first; the layout's styles
  swap('<html lang="en">', '<html lang="en" data-keep-title>', 'the html tag');
  swap(/<!-- head:seo[^>]*-->\n[\s\S]*?\n<!-- \/head:seo -->/, `<!-- v2: a second layout of the home page, for review; written by tools/site/v2.mjs -->
<title>Home page, version 2 | benevents agency</title>
<meta name="description" content="A second layout of the home page of benevents agency, for review.">
<meta name="robots" content="noindex, nofollow">`, 'the head:seo lines');
  swap('href="assets/img/hero-phone.webp"', 'href="assets/img/hero-v2-phone.webp"', 'the preload of the phone picture');
  swap('href="assets/img/hero.webp"', 'href="assets/img/hero-v2.webp"', 'the preload of the first picture');
  swap('<link rel="stylesheet" href="assets/css/style.css">', '<link rel="stylesheet" href="assets/css/style.css">\n<link rel="stylesheet" href="assets/css/v2.css">', 'the stylesheet');

  // the first picture: the new words
  swap(/<p class="hero__title">[\s\S]*?<\/p>/, `<p class="hero__title">
      <span class="line"><span data-i18n="v2.hero.l1">Extraordinary events.</span></span>
      <span class="line"><span data-i18n="v2.hero.l2">Engineered to</span></span>
      <span class="line"><span><em data-i18n="v2.hero.l3">perfection.</em></span></span>
    </p>`, 'the title of the first picture');
  swap(/<p class="hero__lede" data-i18n="hero.lede">[^<]*<\/p>/, '<p class="hero__lede" data-i18n="v2.hero.lede">We design, produce and deliver corporate events across Morocco. From creative concept to final execution, one agency brings it all together.</p>', 'the lede');
  swap(/<span data-i18n="hero.cta">[^<]*<\/span>/, '<span data-i18n="v2.hero.cta">Start your project</span>', 'the first button');
  swap(/<span data-i18n="hero.cta2">[^<]*<\/span>/, '<span data-i18n="v2.hero.cta2">Explore our work</span>', 'the second button');

  // the clients: their logos, white, right under the first picture; their section keeps only the quotes
  const clients = must(/<section class="clients" id="clients">[\s\S]*?<\/section>\n/.exec(s), 'the clients section')[0];
  const group = must(/<div class="clients__group">([\s\S]*?)<\/div>\n\s*<div class="clients__group" aria-hidden="true">/.exec(clients), 'the logos')[1];
  const logos = [...group.matchAll(/<img src="assets\/img\/clients\/([a-z0-9-]+)\.(?:svg|png)" alt="([^"]+)"/g)];
  must(logos.length, 'a logo');
  const trust = `<!-- Clients: their logos, right under the first picture -->
<section class="trust" id="clients" aria-labelledby="trust-t">
  <div class="wrap">
    <div class="trust__row" data-reveal>
      <h2 class="trust__label" id="trust-t"><i aria-hidden="true"></i><span data-i18n="v2.cl.band">Trusted by leading brands and institutions.</span></h2>
      <ul class="trust__logos">
${logos.map(m => `        <li><img src="assets/img/clients/${m[1]}-white.png" alt="${m[2]}" loading="lazy"></li>`).join('\n')}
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
  const craft = `<!-- The agency: creativity meets technical precision -->
<section class="craft section" id="about">
  <div class="wrap">
    <div class="craft__box">
      <figure class="craft__media" data-reveal="clip"><div class="media" data-img="craft" data-parallax="0.06"></div></figure>
      <div class="craft__text">
        <p class="eyebrow" data-reveal><i></i><span data-i18n="about.eyebrow">The Agency</span></p>
        <h2 class="h2" data-reveal><span data-i18n="v2.about.t1">Creativity meets technical</span> <em data-i18n="v2.about.t2">precision.</em></h2>
        <p class="lede" data-reveal data-i18n="v2.about.p1">One team. Every detail. From the first brief to the final cue.</p>
${principles.replace(/^ {6}/gm, '        ')}      </div>
    </div>
  </div>
</section>

`;
  swap('<!-- Process -->\n', craft + '<!-- Process -->\n', 'the approach section');

  // the services: four cards
  swap(/<h2 class="h2" data-reveal data-i18n="srv.title">[^<]*<\/h2>/, '<h2 class="h2" data-reveal data-i18n="v2.srv.title">Built to make an impact.</h2>', 'the title of the services');
  swap('<div class="srv">', '<div class="srv srv--cards">', 'the services');

  // the statement goes (the agency section says it now)
  swap(/<!-- Statement -->\n<section class="statement">[\s\S]*?<\/section>\n\n/, '', 'the statement');

  // the projects: a grid, the first two large
  swap('<!-- Gallery (horizontal scroll) -->\n<section class="gallery" id="gallery">', '<!-- Projects: the first five, the first two large -->\n<section class="gallery gallery--grid" id="gallery">', 'the portfolio');
  swap(/<h2 class="h2" data-reveal data-i18n="gal.title">[^<]*<\/h2>/, '<h2 class="h2" data-reveal data-i18n="v2.gal.title">Ideas brought to life.</h2>', 'the title of the portfolio');

  // the contact
  swap(/<h2 class="h1" data-reveal data-i18n="ct.title">[^<]*<\/h2>/, '<h2 class="h1" data-reveal><span data-i18n="v2.ct.t1">Let’s create something</span> <em data-i18n="v2.ct.t2">exceptional.</em></h2>', 'the title of the contact');

  return s.replace('<!doctype html>\n', '<!doctype html>\n<!-- Written by tools/site/v2.mjs (run by build.mjs) from index.html: change those, then run build.mjs again. -->\n');
}
