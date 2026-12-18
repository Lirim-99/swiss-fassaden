// Builds the static website into ../website.  Run:  node website-src/build.js
const fs = require('fs'), path = require('path');
const D = require('./data');
const { company: C, companyRS: RS, story: ST, routes: R, ui: UI, projects: P, services: S, steps, faq } = D;
const FX = D.features || {};
const FXB = require('./fx');
const OUT = path.join(__dirname, '..', 'website');
// file versions, so browsers never keep an old copy of the styles or the script
const VER = f => require('crypto').createHash('md5').update(fs.readFileSync(path.join(OUT, 'assets', f))).digest('hex').slice(0, 8);
const CSSV = VER('site.css'), JSV = VER('site.js');
// Hosting: SITE_URL = public address, BASE = sub-folder (e.g. "/swiss-fassaden" on GitHub Pages, "" on an own domain)
const BASE = (process.env.BASE || '').replace(/\/$/, '');
if (process.env.SITE_URL) C.domain = process.env.SITE_URL.replace(/\/$/, '') + BASE;
const rebase = html => !BASE ? html : html
  .replace(/(href|src|content|data-before|data-after)="\/(?!\/)/g, '$1="' + BASE + '/')
  .replace(/url\(\/(?!\/)/g, 'url(' + BASE + '/')
  .replace(/srcset="([^"]+)"/g, (m, v) => 'srcset="' + v.replace(/(^|, )\//g, '$1' + BASE + '/') + '"');
const manifest = JSON.parse(fs.readFileSync(path.join(OUT, 'img', 'manifest.json'), 'utf8').replace(/^﻿/, ''));
const LANGS = ['sr', 'de'];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const tx = (v, l) => (v && typeof v === 'object' && !Array.isArray(v) ? v[l] : v);

// image helpers. "slug/n" -> files of that project
const bySlug = Object.fromEntries(P.map(p => [p.slug, p]));
function dims(dir, n) { const m = (manifest[dir] || []).find(x => x.n == n); return m ? { w: m.w, h: m.h } : { w: 1600, h: 1200 }; }
function imgRef(ref) { const [slug, n] = ref.split('/'); const dir = bySlug[slug] ? bySlug[slug].dir : slug; return { dir, n }; }
function img(ref, alt, { eager = false, cls = '' } = {}) {
  const { dir, n } = imgRef(ref); const d = dims(dir, n);
  const sm = Math.round(d.h * 720 / d.w);
  return `<img src="/img/${dir}/${n}-sm.jpg" srcset="/img/${dir}/${n}-sm.jpg 720w, /img/${dir}/${n}.jpg 1600w" sizes="(max-width:640px) 100vw, 50vw" width="720" height="${sm}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}${cls ? ` class="${cls}"` : ''}>`;
}

const LOGOM = require('./logo');
const LOGO = LOGOM.markWhite('brand-mark');
const WA = `<svg viewBox="0 0 32 32"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.7c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.7 10.7 0 1 1 16 26.7zm5.9-8c-.3-.2-1.9-1-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.8 8.8 0 0 1-4.4-3.8c-.3-.6.3-.5 1-1.7.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.7 3.7 0 0 0-1.1 2.7 6.4 6.4 0 0 0 1.3 3.4c.2.2 2.2 3.4 5.4 4.7 2 .9 2.8.9 3.8.8.6-.1 1.9-.8 2.2-1.5s.3-1.4.2-1.5-.3-.2-.6-.4z"/></svg>`;

function layout({ lang, key, page, alt, title, desc, body, path: p, jsonld }) {
  const u = UI[lang], other = lang === 'sr' ? 'de' : 'sr';
  const altPath = alt || R[key][other];
  const srPath = lang === 'sr' ? p : altPath, dePath = lang === 'de' ? p : altPath;
  const nav = ['home', 'services', 'refs', 'about', 'contact'].map(k =>
    `<a href="${R[k][lang]}"${k === key ? ' class="on" aria-current="page"' : ''}>${u.nav[k]}</a>`).join('');
  const waLink = `https://wa.me/${C.wa}?text=${encodeURIComponent(u.waMsg)}`;
  return `<!DOCTYPE html>
<html lang="${u.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${C.domain}${p}">
<link rel="alternate" hreflang="sr" href="${C.domain}${srPath}">
<link rel="alternate" hreflang="de-CH" href="${C.domain}${dePath}">
<link rel="alternate" hreflang="x-default" href="${C.domain}${srPath}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${C.domain}${p}">
<meta property="og:site_name" content="${C.short}">
<meta property="og:image" content="${C.domain}/img/rueti/3.jpg">
<meta property="og:type" content="website">
<meta property="og:locale" content="${lang === 'sr' ? 'sr_RS' : 'de_CH'}">
<meta name="theme-color" content="#c8102e">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml"><link rel="icon" href="/assets/favicon.png" type="image/png"><link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/instrument-latin.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/assets/fonts/plex-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${CSSV}">
<script>document.documentElement.classList.add('js');try{if(sessionStorage.getItem('pt'))document.documentElement.classList.add('pt-in')}catch(e){}</script>
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld)}</script>` : ''}
</head>
<body class="pg-${page || key}${body.includes('data-gh') ? ' dark-hero' : ''}"${FX.reveal ? ' data-reveal' : ''}>
<div class="pt" aria-hidden="true"><img src="/assets/logo-mark-white.svg" width="106" height="96" alt=""><i></i></div>
<header class="site"><div class="wrap">
  <a class="brand" href="${R.home[lang]}" aria-label="${C.short}">${LOGO}<span><b>SWISS</b><small>FASSADEN</small></span></a>
  <nav class="main" aria-label="${u.menu}">${nav}</nav>
  <div class="lang" role="group" aria-label="Language"><a href="${srPath}" hreflang="sr" lang="sr"${lang === 'sr' ? ' class="on"' : ''}>SR</a><a href="${dePath}" hreflang="de" lang="de"${lang === 'de' ? ' class="on"' : ''}>DE</a></div>
  <a class="hphone" href="tel:${C.phoneHref}"><i></i>${C.phone}</a>
  <a class="btn red" href="${R.contact[lang]}#ponuda">${u.quote} →</a>
  <button class="burger" aria-label="${u.menu}" aria-expanded="false"><span></span><span></span><span></span></button>
</div></header>
<main>
${body}
</main>
<footer class="site"><div class="wrap">
  <div class="cols">
    <div><a class="brand" href="${R.home[lang]}">${LOGO}<span><b>SWISS</b><small>FASSADEN</small></span></a><p style="margin-top:18px">${u.footerAbout}</p></div>
    <div><h4>${u.fServices}</h4><ul>${S.map(s => `<li><a href="${R.services[lang]}#${s.id}">${esc(tx(s.title, lang))}</a></li>`).join('')}</ul></div>
    <div><h4>${u.fCompany}</h4><ul>${['refs', 'about', 'contact'].map(k => `<li><a href="${R[k][lang]}">${u.nav[k]}</a></li>`).join('')}<li><a href="${R.legal[lang]}">${u.legal}</a></li></ul></div>
    <div><h4>${u.fContact}</h4><ul><li><a href="tel:${C.phoneHref}">${C.phone}</a></li><li><a href="${waLink}">WhatsApp</a></li><li><a href="mailto:${C.email}">${C.email}</a></li><li>${u.area}</li></ul></div>
  </div>
  <div class="bottom"><span>© ${new Date().getFullYear()} ${C.name} · ${RS.short}. ${u.rights}</span><span><a href="${R.legal[lang]}">${u.legal}</a></span></div>
</div></footer>
<a class="wa" href="${waLink}" aria-label="WhatsApp">${WA}</a>
<script src="/assets/site.js?v=${JSV}" defer></script>
</body>
</html>
`;
}

// ---------- reusable blocks ----------
const refCard = (p, lang) => `<a class="ref" href="${D.refRoute(p.slug, lang)}" data-cat="${p.cat}">
  <div class="ph">${img(p.slug + '/' + p.cover, tx(p.title, lang) + ', ' + tx(p.place, lang))}</div>
  <div class="meta"><h3>${esc(tx(p.title, lang))}</h3><span class="tag">${esc(tx(p.place, lang))}</span></div></a>`;
const stepsBlock = lang => `<ol class="steps">${steps[lang].map(([b, s]) => `<li><b>${b}</b><span>${s}</span></li>`).join('')}</ol>`;
const faqBlock = lang => `<div class="faq">${faq[lang].map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
const faqLd = lang => ({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq[lang].map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
const cta = lang => {
  const t = lang === 'sr'
    ? ['Planirate novu fasadu?', 'Pošaljite nam par fotografija i dobićete besplatnu, neobavezujuću ponudu.']
    : ['Planen Sie eine neue Fassade?', 'Senden Sie uns ein paar Fotos. Sie erhalten eine kostenlose, unverbindliche Offerte.'];
  return `<section class="cta2"><div class="cta2-bg">${img('weitere-objekte/6', '')}</div><div class="wrap cta2-in"><div><h2>${t[0]}</h2><p>${t[1]}</p></div><div class="cta2-act"><a class="btn light" href="${R.contact[lang]}#ponuda">${UI[lang].quote} <span>→</span></a><a class="btn ghostlight" href="tel:${C.phoneHref}">${C.phone}</a></div></div></section>`;
};
const refNote = lang => lang === 'sr'
  ? '<p class="note">Sve reference na ovoj stranici su objekti u Švajcarskoj, koje je izvela firma Swiss Fassaden Systeme GmbH. U Srbiji od 2026. radimo kao Swiss Fassade d.o.o. Beograd, sa sedištem na Dunavskom keju 48.</p>'
  : '<p class="note">Alle Referenzen auf dieser Seite sind Objekte in der Schweiz, ausgeführt von der Swiss Fassaden Systeme GmbH. In Serbien sind wir seit 2026 als Swiss Fassade d.o.o. mit Sitz in Belgrad tätig.</p>';
const twoCountries = lang => {
  const sr = lang === 'sr';
  return `<section class="alt"><div class="wrap two">
  <div><div class="eyebrow">${sr ? 'Švajcarska · Srbija' : 'Schweiz · Serbien'}</div><h2>${sr ? 'Švajcarski standard, <em>sada i u Srbiji.</em>' : 'Schweizer Qualität, <em>neu auch in Serbien.</em>'}</h2></div>
  <div><p class="lead">${sr ? 'Swiss Fassaden Systeme GmbH već 19 godina izvodi fasade u Švajcarskoj. Svi objekti u našim referencama nalaze se tamo, u kantonima Zürich i St. Gallen.' : 'Die Swiss Fassaden Systeme GmbH führt seit 19 Jahren Fassadenarbeiten in der Schweiz aus. Alle Objekte in unseren Referenzen stehen dort, in den Kantonen Zürich und St. Gallen.'}</p>
  <p class="lead">${sr ? 'U septembru 2026. osnovali smo firmu Swiss Fassade d.o.o. sa sedištem u Beogradu (Dunavski kej 48). Isti tim, isti sistemi i isti švajcarski standard kvaliteta sada nudimo i klijentima u Srbiji.' : 'Im September 2026 haben wir die Swiss Fassade d.o.o. mit Sitz in Belgrad (Dunavski kej 48) gegründet. Mit demselben Team, denselben Systemen und demselben Qualitätsanspruch sind wir nun auch für Kunden in Serbien da.'}</p></div>
</div></section>`;
};
const storyBlock = lang => {
  const sr = lang === 'sr';
  return `<section id="${sr ? 'prica' : 'geschichte'}"><div class="wrap">
  <div class="eyebrow">${sr ? 'Naša priča' : 'Unsere Geschichte'}</div>
  <div class="story">
    <div class="story-side"><figure class="portrait"><img src="/img/team/midhad-muhovic.jpg" width="640" height="640" alt="${ST.founder}, ${ST.role[lang]}" loading="lazy"><figcaption><b>${ST.founder}</b>${ST.role[lang]}</figcaption></figure>
      <ol class="timeline">${ST.timeline[lang].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol></div>
    <div><h2>${ST.title[lang]}</h2>${ST.paras[lang].map(p => `<p class="lead">${p}</p>`).join('')}
      <blockquote>${ST.quote[lang]}<cite>${ST.founder}, ${ST.role[lang]}</cite></blockquote></div>
  </div>
</div></section>`;
};
const storyTeaser = lang => {
  const sr = lang === 'sr';
  return `<section class="tight"><div class="wrap"><div class="teaser">
  <div><div class="eyebrow">${sr ? 'Naša priča' : 'Unsere Geschichte'}</div><div class="who"><img src="/img/team/midhad-muhovic.jpg" width="72" height="72" alt="${ST.founder}" loading="lazy"><span><b>${ST.founder}</b>${ST.role[lang]}</span></div><h2>${ST.title[lang]}</h2>
  <p class="lead">${sr ? 'Sa 16 godina iz Makedonije u Švajcarsku, sa 20 prve fasade, 19 godina sopstvena firma, a sada i Beograd.' : 'Mit 16 von Mazedonien in die Schweiz, mit 20 die ersten Fassaden, seit 19 Jahren die eigene Firma und jetzt auch Belgrad.'}</p>
  <a class="btn" href="${R.about[lang]}#${sr ? 'prica' : 'geschichte'}">${sr ? 'Pročitajte priču' : 'Geschichte lesen'} →</a></div>
  <ol class="timeline">${ST.timeline[lang].map(([a, b]) => `<li><b>${a}</b><span>${b}</span></li>`).join('')}</ol>
</div></div></section>`;
};
// ---------- "wow" blocks ----------
// 4. Cinematic hero: photo inside the headline, then a photo that opens to full screen while scrolling
const cineHero = lang => {
  const sr = lang === 'sr', u = UI[lang];
  return `<section class="cine">
  <div class="wrap cine-head">
    <div class="eyebrow">${u.tagline}</div>
    <h1 class="cine-title"><span class="phtext">${sr ? 'Fasade' : 'Fassaden,'}</span> ${sr ? 'koje <em>traju.</em>' : 'die <em>bleiben.</em>'}</h1>
    <div class="cine-row">
      <p class="lead">${sr ? 'Swiss Fassaden Systeme GmbH izvodi kompakt fasade, termoizolaciju i malterske radove za novogradnju i renoviranje, od porodičnih kuća do stambenih zgrada i škola.' : 'Die Swiss Fassaden Systeme GmbH realisiert Kompaktfassaden, Aussenwärmedämmungen und Verputzarbeiten im Neubau und in der Sanierung, vom Einfamilienhaus bis zum Mehrfamilienhaus und Schulhaus.'}</p>
      <div class="actions"><a class="btn red" href="${R.contact[lang]}#ponuda">${u.quote} →</a><a class="btn ghost" href="${R.refs[lang]}">${u.nav.refs}</a></div>
    </div>
  </div>
  <div class="cine-stage" data-scroll>
    <div class="cine-sticky">
      <div class="cine-frame"><img src="/img/rueti/3.jpg" width="1600" height="1200" alt="${sr ? 'Gotova fasada stambene zgrade u Rütiju' : 'Fertige Fassade Mehrfamilienhaus Rüti'}" fetchpriority="high"></div>
      <div class="cine-cap">
        <span class="eyebrow">${sr ? 'Švajcarski standard' : 'Schweizer Qualität'}</span>
        <b><span data-count="19">19</span></b>
        <p>${sr ? 'godina fasada u Švajcarskoj.<br>Sada i u Srbiji.' : 'Jahre Fassaden in der Schweiz.<br>Jetzt auch in Serbien.'}</p>
      </div>
      <div class="cine-hint" aria-hidden="true">${sr ? 'Skrolujte' : 'Scrollen'}<span></span></div>
    </div>
  </div>
</section>`;
};

// Previous home hero (used while features.cinematicHero is off)
const classicHero = lang => {
  const sr = lang === 'sr', u = UI[lang];
  return `<section class="hero"><div class="wrap grid">
  <div>
    <div class="eyebrow">${u.tagline}</div>
    <h1>${sr ? 'Fasade koje <em>traju.</em>' : 'Fassaden, die <em>bleiben.</em>'}</h1>
    <p class="lead">${sr ? 'Swiss Fassaden Systeme GmbH izvodi kompakt fasade, termoizolaciju i malterske radove za novogradnju i renoviranje, od porodičnih kuća do stambenih zgrada i škola.' : 'Die Swiss Fassaden Systeme GmbH realisiert Kompaktfassaden, Aussenwärmedämmungen und Verputzarbeiten im Neubau und in der Sanierung, vom Einfamilienhaus bis zum Mehrfamilienhaus und Schulhaus.'}</p>
    <p class="lead">${sr ? 'Jedan tim, jasna ponuda i čisto gradilište, od prvog pregleda do gotove fasade.' : 'Ein Team, eine klare Offerte und eine saubere Baustelle, von der ersten Besichtigung bis zur fertigen Fassade.'}</p>
    <div class="actions"><a class="btn red" href="${R.contact[lang]}#ponuda">${u.quote} →</a><a class="btn ghost" href="${R.refs[lang]}">${u.nav.refs}</a></div>
  </div>
  <div class="collage">${img('rueti/3', sr ? 'Gotova fasada stambene zgrade u Rütiju' : 'Fertige Fassade Mehrfamilienhaus Rüti', { eager: true })}${img('birmensdorf/4', sr ? 'Novogradnja u Birmensdorfu' : 'Neubau Birmensdorf', { eager: true })}${img('rapperswil-jona/3', sr ? 'Novogradnja u Rapperswil-Joni' : 'Neubau Rapperswil-Jona', { eager: true })}</div>
</div></section>`;
};

// 1. Facade layers that separate in 3D while scrolling
const layersBlock = lang => {
  const sr = lang === 'sr', L = D.layers;
  return `<section class="layers" data-scroll data-layers="${L.length}"><div class="layers-sticky"><div class="wrap layers-grid">
  <div class="layers-text">
    <div class="eyebrow">${sr ? 'Kako nastaje fasada' : 'So entsteht eine Fassade'}</div>
    <h2>${sr ? 'Anatomija <em>kompakt fasade.</em>' : 'Aufbau einer <em>Kompaktfassade.</em>'}</h2>
    <p class="lead">${sr ? 'Pogledajte od čega se sastoji fasada koju ugrađujemo, sloj po sloj. Kliknite na sloj da ga vidite.' : 'Sehen Sie Schicht für Schicht, woraus unsere Fassade besteht. Klicken Sie auf eine Schicht.'}</p>
    <ol class="layer-list">${L.map((l, i) => `<li data-i="${i}"><b><span>0${i + 1}</span>${esc(tx(l.name, lang))}</b><p>${esc(tx(l.text, lang))}</p></li>`).join('')}</ol>
  </div>
  <div class="layers-scene" aria-hidden="true"><div class="stack">${L.map((l, i) => `<div class="layer l-${l.id}" style="--i:${i}"></div>`).join('')}</div></div>
</div></div></section>`;
};

// 2. Before / after slider (all pairs with tabs, or one project's pair)
const baBlock = (lang, only) => {
  const sr = lang === 'sr', u = UI[lang];
  const pairs = D.beforeAfter.filter(b => !only || b.slug === only);
  const src = (b, n) => `/img/${bySlug[b.slug].dir}/${n}.jpg`;
  const first = pairs[0], ft = tx(bySlug[first.slug].title, lang);
  const lb = sr ? ['Pre', 'Posle'] : ['Vorher', 'Nachher'];
  const slider = `<div class="ba" style="--x:50%">
    <img class="ba-after" src="${src(first, first.after)}" alt="${esc(ft)}, ${lb[1].toLowerCase()}" width="1200" height="1600" loading="lazy">
    <img class="ba-before" src="${src(first, first.before)}" alt="${esc(ft)}, ${lb[0].toLowerCase()}" width="1200" height="1600" loading="lazy">
    <span class="ba-tag l">${lb[0]}</span><span class="ba-tag r">${lb[1]}</span>
    <span class="ba-handle" aria-hidden="true"><i>‹ ›</i></span>
    <input type="range" min="0" max="100" value="50" aria-label="${sr ? 'Pomerite da uporedite pre i posle' : 'Verschieben, um vorher und nachher zu vergleichen'}">
  </div>`;
  if (only) return `<div class="ba-wrap single">${slider}<p class="ba-note">${sr ? 'Prevucite liniju da uporedite objekat tokom radova i gotovu fasadu.' : 'Ziehen Sie die Linie, um das Objekt während der Arbeiten mit der fertigen Fassade zu vergleichen.'}</p></div>`;
  return `<section class="alt"><div class="wrap ba-grid">
  <div>
    <div class="eyebrow">${sr ? 'Pre i posle' : 'Vorher und nachher'}</div>
    <h2>${sr ? 'Od skele do <em>gotove fasade.</em>' : 'Vom Gerüst zur <em>fertigen Fassade.</em>'}</h2>
    <p class="lead">${sr ? 'Prevucite liniju i uporedite objekat tokom radova i gotovu fasadu.' : 'Ziehen Sie die Linie und vergleichen Sie das Objekt während der Arbeiten mit der fertigen Fassade.'}</p>
    <div class="ba-tabs" role="tablist">${pairs.map((b, i) => { const t = tx(bySlug[b.slug].title, lang); return `<button role="tab" aria-selected="${i === 0}" data-before="${src(b, b.before)}" data-after="${src(b, b.after)}" data-title="${esc(t)}">${esc(t)}</button>`; }).join('')}</div>
    <p class="ba-note">${sr ? 'Fotografije su sa naših gradilišta u Švajcarskoj, snimljene tokom radova i posle završetka.' : 'Die Bilder stammen von unseren Baustellen in der Schweiz, aufgenommen während der Arbeiten und nach Abschluss.'}</p>
  </div>
  <div class="ba-wrap">${slider}</div>
</div></section>`;
};

const bizLd = { '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: C.name, telephone: C.phone, email: C.email, url: C.domain, image: C.domain + '/img/rueti/3.jpg', logo: C.domain + '/assets/logo.png', areaServed: ['Schweiz', 'Serbien'], };
const bizLdRS = { '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness', name: RS.name, alternateName: RS.short, legalName: RS.name, taxID: RS.pib, telephone: C.phone, email: C.email, url: C.domain, logo: C.domain + '/assets/logo.png', foundingDate: '2026-09-21', address: { '@type': 'PostalAddress', streetAddress: RS.street, postalCode: RS.zip, addressLocality: 'Beograd', addressCountry: 'RS' }, areaServed: 'Srbija' };

// ---------- pages ----------
const pages = [];
const add = o => pages.push(o);

for (const lang of LANGS) {
  const u = UI[lang], sr = lang === 'sr';

  // HOME
  add({ lang, key: 'home', path: R.home[lang], jsonld: [bizLd, bizLdRS],
    title: sr ? 'Swiss Fassaden | fasade, termoizolacija i malterski radovi | Švajcarska i Srbija' : 'Swiss Fassaden | Fassaden, Aussenwärmedämmung & Verputz | Schweiz und Serbien',
    desc: sr ? 'Swiss Fassaden Systeme GmbH: kompakt fasade, termoizolacija, fasadni malteri i sanacija fasada. Radimo u Švajcarskoj, a od 2026. primamo projekte i u Srbiji. Besplatna ponuda.' : 'Swiss Fassaden Systeme GmbH: Kompaktfassaden, Aussenwärmedämmung, Fassadenputz und Fassadensanierung in den Kantonen Zürich und St. Gallen. Kostenlose Offerte.',
    body: `
${FXB.granorHero(lang, { quote: u.quote, contact: R.contact[lang], refsHref: R.refs[lang] })}

${FXB.promisesBlock(lang)}

<section class="alt"><div class="wrap">
  <div class="eyebrow">${u.nav.services}</div>
  <div class="two" style="margin-bottom:44px"><h2>${sr ? 'Sve za vašu fasadu. <em>Iz jedne ruke.</em>' : 'Alles für Ihre Fassade. <em>Aus einer Hand.</em>'}</h2><p class="lead">${sr ? 'Od izolacionog sistema i armirajućeg sloja do završnog maltera i boje: planiramo i izvodimo ceo omotač objekta.' : 'Vom Dämmsystem über die Armierung bis zu Deckputz und Farbe: Wir planen und realisieren die ganze Gebäudehülle.'}</p></div>
  <div class="sl-list">${S.map((s, i) => `<a class="sl" href="${R.services[lang]}#${s.id}"><span class="sl-n">0${i + 1}</span><b>${esc(tx(s.title, lang))}</b><span class="sl-t">${esc(tx(s.short, lang))}</span><i aria-hidden="true">→</i></a>`).join('')}</div>
</div></section>

${FX.buildHero ? FXB.buildHero(lang, { section: true }) : ''}

<section><div class="wrap">
  <div class="eyebrow">${u.nav.refs}</div>
  <div class="two" style="margin-bottom:44px;align-items:end"><h2>${sr ? 'Naši <em>radovi.</em>' : 'Unsere <em>Arbeiten.</em>'}</h2><p class="lead" style="margin:0">${sr ? 'Sve prikazane reference su objekti koje smo izveli u Švajcarskoj, u kantonima Zürich i St. Gallen.' : 'Alle gezeigten Referenzen sind Objekte, die wir in der Schweiz ausgeführt haben, in den Kantonen Zürich und St. Gallen.'} <a href="${R.refs[lang]}">${u.seeAll}</a></p></div>
  <div class="feat">${[['rueti', 3], ['buelach', 1], ['neubau-wohnhaus', 7]].map(([s, n]) => refCard({ ...bySlug[s], cover: n }, lang)).join('')}</div>
  <p class="feat-more"><a class="btn ghost" href="${R.refs[lang]}">${sr ? 'Sve reference' : 'Alle Referenzen'} <span>→</span></a></p>
</div></section>


${FX.beforeAfter ? baBlock(lang) : ''}
${twoCountries(lang)}
<section class="darkband"><div class="wrap">
  <div class="eyebrow">${sr ? 'Kako radimo' : 'So arbeiten wir'}</div>
  <h2 style="margin-bottom:40px">${sr ? 'Četiri koraka do <em>nove fasade.</em>' : 'In vier Schritten zur <em>neuen Fassade.</em>'}</h2>
  ${stepsBlock(lang)}
</div></section>

<section><div class="wrap two">
  <div><div class="eyebrow">FAQ</div><h2>${sr ? 'Česta <em>pitanja.</em>' : 'Häufige <em>Fragen.</em>'}</h2><p class="lead">${sr ? 'Niste našli odgovor? Pozovite nas na' : 'Keine Antwort gefunden? Rufen Sie uns an:'} <a href="tel:${C.phoneHref}">${C.phone}</a>.</p></div>
  ${faqBlock(lang)}
</div></section>
${cta(lang)}` });

  // SERVICES
  add({ lang, key: 'services', path: R.services[lang],
    title: sr ? 'Usluge | kompakt fasade, termoizolacija, malteri | Swiss Fassaden' : 'Leistungen | Kompaktfassade, Wärmedämmung, Fassadenputz | Swiss Fassaden',
    desc: sr ? 'Kompakt fasade i termoizolacija, fasadni malteri, sanacija fasada, fasade za novogradnju, gipsarski radovi i farbanje fasada.' : 'Kompaktfassaden und Aussenwärmedämmung, Fassadenputz, Fassadensanierung, Fassaden im Neubau, Gipserarbeiten und Fassadenanstrich.',
    body: `
${FXB.pageHero({ eyebrow: u.nav.services, title: sr ? 'Naše <em>usluge.</em>' : 'Unsere <em>Leistungen.</em>', lead: sr ? 'Specijalizovani smo za fasade, za novogradnju i za renoviranje. Svaki projekat počinje pregledom na licu mesta i jasnom ponudom.' : 'Wir sind auf Fassaden spezialisiert, im Neubau und in der Sanierung. Jedes Projekt beginnt mit einer Besichtigung vor Ort und einer klaren Offerte.', img: 'birmensdorf/3', alt: sr ? 'Stambeni objekat u Birmensdorfu' : 'Wohnbau in Birmensdorf' })}
<section class="ph"><div class="wrap ph-grid"><div>
  <div class="eyebrow">${sr ? 'Pregled' : 'Überblick'}</div>
  <h2>${sr ? 'Šest usluga, <em>jedna fasada.</em>' : 'Sechs Leistungen, <em>eine Fassade.</em>'}</h2>
  <p class="lead">${sr ? 'Kliknite na broj na kući i pogledajte šta tačno radimo u svakoj fazi.' : 'Klicken Sie auf eine Zahl am Haus und sehen Sie, was wir in jedem Schritt machen.'}</p>
</div>${FXB.servicesArt(lang, S)}</div></section>
<section><div class="wrap">
${S.slice(0,3).map((s, j) => { const i = j + 0; return  `<div class="svc" id="${s.id}"><div class="pic">${img(s.img, tx(s.title, lang))}</div><div><div class="num" style="color:var(--red);font-weight:600;letter-spacing:.12em;font-size:13px">0${i + 1}</div><h2 style="font-size:clamp(28px,3vw,40px)">${esc(tx(s.title, lang))}</h2><p class="lead">${esc(tx(s.long, lang))}</p><ul>${tx(s.items, lang).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>`; }).join('')}
</div></section>
${FX.layers ? layersBlock(lang) : ''}
<section><div class="wrap">
${S.slice(3,6).map((s, j) => { const i = j + 3; return  `<div class="svc" id="${s.id}"><div class="pic">${img(s.img, tx(s.title, lang))}</div><div><div class="num" style="color:var(--red);font-weight:600;letter-spacing:.12em;font-size:13px">0${i + 1}</div><h2 style="font-size:clamp(28px,3vw,40px)">${esc(tx(s.title, lang))}</h2><p class="lead">${esc(tx(s.long, lang))}</p><ul>${tx(s.items, lang).map(x => `<li>${esc(x)}</li>`).join('')}</ul></div></div>`; }).join('')}
</div></section>
${FX.thermal ? FXB.thermalBlock(lang) : ''}
<section class="darkband"><div class="wrap"><div class="eyebrow">${sr ? 'Kako radimo' : 'So arbeiten wir'}</div><h2 style="margin-bottom:40px">${sr ? 'Jasno od <em>prvog dana.</em>' : 'Klar ab dem <em>ersten Tag.</em>'}</h2>${stepsBlock(lang)}</div></section>
${FX.picker ? FXB.pickerBlock(lang, { quote: u.quote, contact: R.contact[lang] }) : ''}
${cta(lang)}` });

  // REFERENCES
  const cats = [...new Set(P.map(p => p.cat))];
  add({ lang, key: 'refs', path: R.refs[lang],
    title: sr ? 'Reference | naši fasadni projekti | Swiss Fassaden' : 'Referenzen | unsere Fassadenprojekte | Swiss Fassaden',
    desc: sr ? 'Fasadni projekti Swiss Fassaden u Bülachu, Rapperswil-Joni, Herrlibergu, Dübendorfu, Birmensdorfu, Rütiju i drugim mestima.' : 'Fassadenprojekte von Swiss Fassaden in Bülach, Rapperswil-Jona, Herrliberg, Dübendorf, Birmensdorf, Rüti und weiteren Orten.',
    body: `
${FXB.pageHero({ eyebrow: u.nav.refs, title: sr ? 'Naše <em>reference.</em>' : 'Unsere <em>Referenzen.</em>', lead: sr ? 'Novogradnje, renoviranja i javni objekti: pogledajte fotografije sa naših gradilišta.' : 'Neubauten, Umbauten und öffentliche Bauten: Bilder direkt von unseren Baustellen.', img: 'rueti/3', alt: sr ? 'Stambena zgrada u Rütiju' : 'Mehrfamilienhaus in Rüti' })}
<section class="ph"><div class="wrap ph-grid"><div>
  <div class="eyebrow">${sr ? 'Izdvojeno' : 'Ausgewählt'}</div>
  <h2>${sr ? 'Pet objekata, <em>izbliza.</em>' : 'Fünf Objekte, <em>aus der Nähe.</em>'}</h2>
  ${refNote(lang)}
</div>${FXB.refsArt(lang, P.slice(0, 5).map(p => ({ href: D.refRoute(p.slug, lang), dir: p.dir, n: p.imgs[0], title: tx(p.title, lang), place: tx(p.place, lang), cat: u.cats[p.cat] })))}</div></section>
<section style="padding-top:0"><div class="wrap">
  <div class="filters"><button class="on" data-f="all">${u.all}</button>${cats.map(c => `<button data-f="${c}">${u.cats[c]}</button>`).join('')}</div>
  <div class="refs">${P.map(p => refCard(p, lang)).join('')}</div>
</div></section>
${cta(lang)}` });

  // REFERENCE DETAIL PAGES
  P.forEach((p, i) => {
    const prev = P[(i - 1 + P.length) % P.length], next = P[(i + 1) % P.length];
    const t = tx(p.title, lang), place = tx(p.place, lang);
    add({ lang, key: 'refs', path: D.refRoute(p.slug, lang), alt: D.refRoute(p.slug, sr ? 'de' : 'sr'),
      title: `${t} | ${sr ? 'Reference' : 'Referenzen'} Swiss Fassaden`,
      desc: `${t}: ${tx(p.work, lang)}. ${tx(p.text, lang)}`.slice(0, 158),
      body: `
${FXB.pageHero({ back: { href: R.refs[lang], text: u.back }, eyebrow: `${u.cats[p.cat]}${p.year ? ' · ' + p.year : ''}`, title: esc(t), lead: esc(tx(p.text, lang)), img: p.dir + '/' + p.imgs[0], alt: t })}
<section><div class="wrap">
  ${FX.beforeAfter && D.beforeAfter.some(b => b.slug === p.slug) ? baBlock(lang, p.slug) : ''}
  <div class="facts"><div><span>${u.place}</span><b>${esc(place)}</b></div><div><span>${u.country}</span><b>${sr ? 'Švajcarska' : 'Schweiz'}</b></div><div><span>${u.type}</span><b>${esc(tx(p.type, lang))}</b></div><div><span>${u.work}</span><b>${esc(tx(p.work, lang))}</b></div></div>
  <div class="gallery">${p.imgs.map((n, k) => `<a href="/img/${p.dir}/${n}.jpg">${img(p.slug + '/' + n, `${t}, ${sr ? 'fotografija' : 'Foto'} ${k + 1}`, { eager: k < 2 })}</a>`).join('')}</div>
  <div class="next"><a href="${D.refRoute(prev.slug, lang)}">${u.prev}<br><small style="font-weight:400;color:var(--muted)">${esc(tx(prev.title, lang))}</small></a><a href="${D.refRoute(next.slug, lang)}" style="text-align:right">${u.next}<br><small style="font-weight:400;color:var(--muted)">${esc(tx(next.title, lang))}</small></a></div>
</div></section>
${cta(lang)}` });
  });

  // ABOUT
  add({ lang, key: 'about', path: R.about[lang], jsonld: faqLd(lang),
    title: sr ? 'O nama | Swiss Fassaden Systeme GmbH' : 'Über uns | Swiss Fassaden Systeme GmbH',
    desc: sr ? 'Swiss Fassaden Systeme GmbH je specijalizovana firma za fasade, termoizolaciju i malterske radove u Švajcarskoj, a od 2026. i u Srbiji, sa kancelarijom u Beogradu.' : 'Die Swiss Fassaden Systeme GmbH ist Ihr Fachbetrieb für Fassaden, Aussenwärmedämmung und Verputzarbeiten in den Kantonen Zürich und St. Gallen.',
    body: `
${FXB.pageHero({ eyebrow: u.nav.about, title: sr ? 'Stručnjaci za <em>fasade.</em>' : 'Spezialisten für <em>Fassaden.</em>', lead: sr ? 'Naš cilj je jednostavan: fasada koja izgleda odlično, štedi energiju i traje decenijama, uz jasnu komunikaciju i čisto gradilište.' : 'Unser Ziel ist einfach: eine Fassade, die gut aussieht, Energie spart und Jahrzehnte hält, mit klarer Kommunikation und einer sauberen Baustelle.', img: 'rueti/1', alt: sr ? 'Stambeni objekti u Rütiju' : 'Wohnbauten in Rüti', actions: `<div class="actions"><a class="btn light" href="${R.contact[lang]}">${u.fContact} →</a><a class="btn ghostlight" href="tel:${C.phoneHref}">${u.call} ${C.phone}</a></div>`, extra: `<div class="ph-seal" aria-hidden="true"><svg viewBox="0 0 120 120"><defs><path id="seal-c" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1 -88 0"/></defs><text font-size="11.5" letter-spacing="3" fill="#fff" font-family="system-ui,sans-serif" font-weight="600"><textPath href="#seal-c">${sr ? 'ŠVAJCARSKA · SRBIJA · OD 2007 · ' : 'SCHWEIZ · SERBIEN · SEIT 2007 · '}</textPath></text></svg><b>19</b><small>${sr ? 'godina' : 'Jahre'}</small></div>` })}
<section><div class="wrap two" style="align-items:start">
  <div><div class="eyebrow">${sr ? 'Ko smo mi' : 'Wer wir sind'}</div><h2>${sr ? 'Švajcarska firma, <em>specijalizovana za fasade.</em>' : 'Ein Schweizer Fachbetrieb <em>für Fassaden.</em>'}</h2></div>
  <p class="lead">${sr ? 'Swiss Fassaden Systeme GmbH je švajcarska firma specijalizovana za fasade, termoizolaciju i malterske radove. Radimo za privatne vlasnike, investitore, arhitekte i generalne izvođače u Švajcarskoj. Od 2026. imamo i kancelariju u Beogradu i primamo prve projekte u Srbiji.' : 'Die Swiss Fassaden Systeme GmbH ist ein Schweizer Fachbetrieb für Fassaden, Aussenwärmedämmung und Verputzarbeiten. Wir arbeiten für Privatpersonen, Bauherren, Architekten und Generalunternehmer in der Schweiz. Seit 2026 haben wir zudem ein Büro in Belgrad und nehmen die ersten Aufträge in Serbien an.'}</p>
</div></section>

${storyBlock(lang)}
${twoCountries(lang)}
${FX.route ? FXB.routeBlock(lang) : ''}
<section class="alt"><div class="wrap two">
  <div><div class="eyebrow">${sr ? 'Naš pristup' : 'Unser Ansatz'}</div><h2>${sr ? 'Kvalitet se vidi <em>u detaljima.</em>' : 'Qualität zeigt sich <em>im Detail.</em>'}</h2><p class="lead">${sr ? 'Fasada je ono što svi vide. Zato radimo pažljivo na svakom spoju, ivici i prelazu.' : 'Die Fassade ist das, was alle sehen. Darum arbeiten wir sorgfältig an jedem Anschluss, jeder Kante und jedem Übergang.'}</p></div>
  <ul class="ticks">${(sr ? ['Otvorena i jasna komunikacija', 'Pregled na licu mesta pre ponude', 'Transparentni troškovi i rokovi', 'Kvalitetni, provereni sistemi i materijali', 'Uredno i čisto gradilište', 'Poštovanje vašeg doma i imovine', 'Zajednički pregled na kraju radova']
    : ['Offene und klare Kommunikation', 'Besichtigung vor Ort vor jeder Offerte', 'Transparente Kosten und Termine', 'Bewährte Systeme und Materialien', 'Saubere und ordentliche Baustelle', 'Respekt vor Ihrem Zuhause und Eigentum', 'Gemeinsame Abnahme am Schluss']).map(x => `<li>${x}</li>`).join('')}</ul>
</div></section>

<section class="darkband"><div class="wrap"><div class="eyebrow">${sr ? 'Kako radimo' : 'So arbeiten wir'}</div><h2 style="margin-bottom:40px">${sr ? 'Od poziva do <em>gotove fasade.</em>' : 'Vom Anruf zur <em>fertigen Fassade.</em>'}</h2>${stepsBlock(lang)}</div></section>

<section><div class="wrap two">
  <div><div class="eyebrow">${sr ? 'Gde radimo' : 'Wo wir arbeiten'}</div><h2>${sr ? 'Švajcarska <em>i Srbija.</em>' : 'Schweiz <em>und Serbien.</em>'}</h2><p class="lead">${sr ? 'Do sada smo radili u Švajcarskoj. Od 2026. imamo kancelariju u Beogradu i primamo upite iz Srbije. Neka od mesta u kojima smo radili:' : 'Bisher haben wir in der Schweiz gearbeitet. Seit 2026 haben wir ein Büro in Belgrad und nehmen Anfragen aus Serbien an. Einige Orte, an denen wir gearbeitet haben:'}</p>
  <div class="values">${['Bülach', 'Dübendorf', 'Birmensdorf', 'Rüti', 'Herrliberg', 'Rapperswil-Jona'].map(x => `<span>${x}</span>`).join('')}<span style="border-color:var(--red)">${sr ? 'Beograd, kancelarija' : 'Belgrad, Büro'}</span></div></div>
  <div><div class="eyebrow">${sr ? 'Naše vrednosti' : 'Unsere Werte'}</div><h2>${sr ? 'Na šta možete <em>računati.</em>' : 'Worauf Sie <em>zählen können.</em>'}</h2>
  <div class="values">${(sr ? ['Kvalitet', 'Pouzdanost', 'Poštenje', 'Preciznost', 'Čistoća'] : ['Qualität', 'Zuverlässigkeit', 'Ehrlichkeit', 'Präzision', 'Sauberkeit']).map(x => `<span>${x}</span>`).join('')}</div></div>
</div></section>

<section class="alt"><div class="wrap two">
  <div><div class="eyebrow">FAQ</div><h2>${sr ? 'Česta <em>pitanja.</em>' : 'Häufige <em>Fragen.</em>'}</h2></div>
  ${faqBlock(lang)}
</div></section>
${cta(lang)}` });

  // CONTACT
  const types = sr ? ['Kompakt fasada / termoizolacija', 'Fasadni malter', 'Sanacija fasade', 'Novogradnja', 'Gipsarski / unutrašnji radovi', 'Farbanje fasade', 'Drugo']
    : ['Kompaktfassade / Wärmedämmung', 'Fassadenputz', 'Fassadensanierung', 'Neubau', 'Gipser- / Innenarbeiten', 'Fassadenanstrich', 'Anderes'];
  add({ lang, key: 'contact', path: R.contact[lang],
    title: sr ? 'Kontakt i ponuda | Swiss Fassaden' : 'Kontakt & Offerte | Swiss Fassaden',
    desc: sr ? 'Kontaktirajte Swiss Fassaden Systeme GmbH: telefon, WhatsApp ili e-mail. Besplatan pregled i neobavezujuća ponuda za vašu fasadu.' : 'Kontaktieren Sie die Swiss Fassaden Systeme GmbH per Telefon, WhatsApp oder E-Mail. Kostenlose Besichtigung und unverbindliche Offerte.',
    body: `
${FXB.pageHero({ eyebrow: u.nav.contact, title: sr ? 'Hajde da razgovaramo o <em>vašoj fasadi.</em>' : 'Sprechen wir über <em>Ihre Fassade.</em>', lead: sr ? 'Pozovite nas, pošaljite poruku na WhatsApp ili popunite formular. Javljamo se što pre i dogovaramo besplatan pregled.' : 'Rufen Sie uns an, schreiben Sie per WhatsApp oder füllen Sie das Formular aus. Wir melden uns rasch und vereinbaren eine kostenlose Besichtigung.', img: 'objekte/9', alt: sr ? 'Stambeni objekat sa našom fasadom' : 'Wohnbau mit unserer Fassade' })}
<section class="ph"><div class="wrap contact">
  <div>
    ${FXB.contactArt(lang)}
    <div class="cbox"><span>${sr ? 'Telefon' : 'Telefon'}</span><a href="tel:${C.phoneHref}">${C.phone}</a></div>
    <div class="cbox"><span>WhatsApp</span><a href="https://wa.me/${C.wa}?text=${encodeURIComponent(u.waMsg)}">${sr ? 'Pošaljite poruku' : 'Nachricht senden'} →</a></div>
    <div class="cbox"><span>E-mail</span><a href="mailto:${C.email}">${C.email}</a></div>
    <div class="cbox"><span>${sr ? 'Područje rada' : 'Einsatzgebiet'}</span><b>${u.area}</b></div>
    <div class="cbox"><span>${sr ? 'Srbija, sedište' : 'Serbien, Sitz'}</span><b>${RS.short}</b><br>${RS.street}, ${RS.zip} ${RS.city}</div>
    <div class="cbox"><span>${sr ? 'Švajcarska' : 'Schweiz'}</span><b>${C.name}</b><br>${sr ? 'Kantoni Zürich i St. Gallen' : 'Kantone Zürich und St. Gallen'}</div>
  </div>
  <form class="quote" id="ponuda" data-to="${C.email}" data-subject="${sr ? 'Zahtev za ponudu' : 'Offertanfrage'}">
    <h2 class="full" style="font-size:32px;margin:0">${u.quote}</h2>
    <label>${sr ? 'Ime i prezime' : 'Vorname und Name'}<input name="name" required autocomplete="name"></label>
    <label>${sr ? 'Telefon' : 'Telefon'}<input name="phone" type="tel" required autocomplete="tel"></label>
    <label>E-mail<input name="email" type="email" autocomplete="email"></label>
    <label>${sr ? 'Mesto objekta (PLZ / mesto)' : 'Ort des Objekts (PLZ / Ort)'}<input name="place"></label>
    <label class="full">${sr ? 'Vrsta radova' : 'Art der Arbeiten'}<select name="type">${types.map(x => `<option>${x}</option>`).join('')}</select></label>
    <label class="full">${sr ? 'Opis projekta' : 'Beschreibung'}<textarea name="message" rows="5" placeholder="${sr ? 'Npr. porodična kuća, oko 180 m² fasade, stari malter sa pukotinama…' : 'z. B. Einfamilienhaus, ca. 180 m² Fassade, alter Putz mit Rissen…'}"></textarea></label>
    <div class="full"><button class="btn red" type="submit">${sr ? 'Pošalji zahtev' : 'Anfrage senden'} →</button><small style="display:block;margin-top:12px">${sr ? 'Klikom se otvara vaš e-mail program sa popunjenim zahtevom. Fotografije možete priložiti u e-mailu ili poslati preko WhatsApp-a.' : 'Beim Klick öffnet sich Ihr E-Mail-Programm mit der ausgefüllten Anfrage. Fotos können Sie dort anhängen oder per WhatsApp senden.'}</small></div>
  </form>
</div></section>` });

  // LEGAL
  add({ lang, key: 'legal', path: R.legal[lang],
    title: sr ? 'Impresum i zaštita podataka | Swiss Fassaden' : 'Impressum & Datenschutz | Swiss Fassaden',
    desc: sr ? 'Impresum i izjava o zaštiti podataka Swiss Fassaden Systeme GmbH.' : 'Impressum und Datenschutzerklärung der Swiss Fassaden Systeme GmbH.',
    body: `
<section class="pagehero"><div class="wrap prose">
  <div class="eyebrow">${u.legal}</div>
  <h1>${sr ? 'Impresum' : 'Impressum'}</h1>
  <h2>${sr ? 'Švajcarska' : 'Schweiz'}</h2>
  <p><b>${C.name}</b><br>${sr ? 'Telefon' : 'Telefon'}: <a href="tel:${C.phoneHref}">${C.phone}</a><br>E-mail: <a href="mailto:${C.email}">${C.email}</a></p>
  <h2>${sr ? 'Srbija' : 'Serbien'}</h2>
  <p><b>${RS.name}</b><br>${RS.street}, ${RS.zip} ${RS.city}, ${sr ? 'Srbija' : 'Serbien'}<br>${sr ? 'Pravna forma: društvo sa ograničenom odgovornošću' : 'Rechtsform: Gesellschaft mit beschränkter Haftung (d.o.o.)'}<br>${sr ? 'Matični broj' : 'Registernummer (MB)'}: ${RS.mb}<br>PIB${sr ? '' : ' (Steuernummer)'}: ${RS.pib}<br>${sr ? 'Pretežna delatnost' : 'Haupttätigkeit'}: ${tx(RS.activity, lang)}<br>${sr ? 'Registar: Agencija za privredne registre (APR), Beograd' : 'Register: Agentur für Wirtschaftsregister (APR), Belgrad'}<br>${sr ? 'Direktor' : 'Geschäftsführer'}: ${RS.director}</p>
  <h2>${sr ? 'Zaštita podataka' : 'Datenschutz'}</h2>
  <p>${sr ? 'Ovaj sajt ne koristi kolačiće za praćenje, analitiku ni oglašavanje. Podaci koje nam pošaljete telefonom, WhatsApp-om, e-mailom ili preko formulara koriste se isključivo za obradu vašeg upita i ne prosleđuju se trećim licima.' : 'Diese Website verwendet keine Cookies für Tracking, Analyse oder Werbung. Daten, die Sie uns per Telefon, WhatsApp, E-Mail oder über das Formular übermitteln, verwenden wir ausschliesslich zur Bearbeitung Ihrer Anfrage und geben sie nicht an Dritte weiter.'}</p>
  <p>${sr ? 'Formular za ponudu ne šalje podatke na server. On otvara vaš e-mail program, a poruku šaljete vi. Ako nam pišete preko WhatsApp-a, važe pravila o privatnosti tog servisa.' : 'Das Offertformular überträgt keine Daten an einen Server. Es öffnet Ihr E-Mail-Programm, und Sie senden die Nachricht selbst. Wenn Sie uns per WhatsApp schreiben, gelten die Datenschutzbestimmungen dieses Dienstes.'}</p>
  <p>${sr ? 'Imate pravo da zatražite informaciju, ispravku ili brisanje svojih podataka. Javite nam se na' : 'Sie haben das Recht auf Auskunft, Berichtigung und Löschung Ihrer Daten gemäss dem Schweizer Datenschutzgesetz (DSG). Kontaktieren Sie uns unter'} <a href="mailto:${C.email}">${C.email}</a>.</p>
  <h2>${sr ? 'Fotografije' : 'Bildnachweis'}</h2>
  <p>${sr ? 'Sve fotografije prikazuju objekte na kojima je radila' : 'Alle Bilder zeigen Objekte, an denen die'} ${C.name}${sr ? '.' : ' gearbeitet hat.'}</p>
</div></section>` });
}

// ---------- write ----------
let count = 0;
for (const pg of pages) {
  const file = path.join(OUT, pg.path, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, rebase(layout(pg))); count++;
}
// 404, favicon, sitemap, robots
fs.writeFileSync(path.join(OUT, '404.html'), rebase(layout({ lang: 'sr', key: 'home', page: 'notfound', path: '/', title: '404 | Swiss Fassaden', desc: '404',
  body: `<section class="pagehero"><div class="wrap"><div class="eyebrow">404</div><h1>Stranica nije pronađena.<br><em>Seite nicht gefunden.</em></h1><div class="hero"><a class="btn red" href="/">Početna</a> <a class="btn ghost" href="/de/">Startseite</a></div></div></section>` })));
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(p => `  <url><loc>${C.domain}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${C.domain}/sitemap.xml\n`);
// copy the original photos used in the openings (no extra compression)
{ const SRC = { herrliberg: 'schuel Herliberg ZH', birmensdorf: 'Birmensdorf ZH', rueti: 'Ruti ZH', objekte: 'bau objekte', bulach: 'Neu Bau in Bulachl 2026', 'rapperswil-jona': 'neu bau in raperswil Jona SG', duebendorf: 'Umbau in Dubendorf ZH', 'neubau-1': 'neu bau', 'neubau-2': 'neubau2' };
  fs.mkdirSync(path.join(OUT, 'img/hero'), { recursive: true });
  for (const ref of FXB.heroUsed) { const [dir, n] = ref.split('/');
    const orig = SRC[dir] && path.join(__dirname, '..', SRC[dir], n + '.jpg');
    const dest = path.join(OUT, 'img/hero', dir + '-' + n + '.jpg');
    if (orig && fs.existsSync(orig)) fs.copyFileSync(orig, dest);          // local build: take the original
    else if (!fs.existsSync(dest)) fs.copyFileSync(path.join(OUT, 'img', dir, n + '.jpg'), dest); } } // online build: keep the committed original
console.log(`built ${count} pages + 404, sitemap, robots, favicon`);
