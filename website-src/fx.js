// Animated blocks: house gets a facade (home opening), thermal camera, plaster picker, two-countries map.
// Markup only; the behaviour lives in website/assets/site.js, the styles in website/assets/site.css.
// opening photos use the original, uncompressed file (copied to /img/hero/ by the build)
const heroUsed = new Set();
const heroImg = (dir, n) => { heroUsed.add(dir + '/' + n); return `/img/hero/${dir}-${n}.jpg`; };
exports.heroUsed = heroUsed;
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const T = (lang, sr, de) => (lang === 'sr' ? sr : de);

const WINDOWS = `<rect x="185" y="220" width="110" height="100"/><rect x="345" y="220" width="110" height="100"/><rect x="505" y="220" width="110" height="100"/><rect x="185" y="380" width="150" height="110"/><rect x="505" y="380" width="110" height="110"/>`;

// ---------- 1. Home opening: the house gets its facade while you scroll ----------
exports.buildHero = (lang, { tagline, quote, refs, contact, refsHref }) => {
  const steps = T(lang,
    ['Zid', 'Skela', 'Izolacija i tiple', 'Armatura i mrežica', 'Završni malter', 'Boja', 'Gotovo'],
    ['Mauerwerk', 'Gerüst', 'Dämmung und Dübel', 'Armierung und Netz', 'Deckputz', 'Farbe', 'Fertig']);
  const notes = T(lang, [
    'Nosivi zid. Prvo proveravamo i čistimo podlogu.',
    'Postavljamo sigurnu skelu oko celog objekta.',
    'Ploče izolacije lepimo i učvršćujemo tiplama, red po red.',
    'Armirajući malter i mrežica sprečavaju pukotine.',
    'Završni malter nanosimo ručno, ravnomerno i čisto.',
    'Boja štiti fasadu od kiše i sunca godinama.',
    'Skela odlazi, gradilište ostaje čisto. Fasada je gotova.',
  ], [
    'Das Mauerwerk. Zuerst prüfen und reinigen wir den Untergrund.',
    'Wir stellen ein sicheres Gerüst rund um das Gebäude.',
    'Dämmplatten werden verklebt und gedübelt, Reihe für Reihe.',
    'Armierungsmörtel und Gewebe verhindern Risse.',
    'Den Deckputz tragen wir von Hand auf, gleichmässig und sauber.',
    'Die Farbe schützt die Fassade jahrelang vor Regen und Sonne.',
    'Das Gerüst kommt weg, die Baustelle bleibt sauber. Die Fassade ist fertig.',
  ]);
  const real = T(lang, 'U stvarnosti: stambena zgrada u Rütiju, naš rad.', 'In Wirklichkeit: Mehrfamilienhaus in Rüti, unsere Arbeit.');
  return `<section class="bh" data-build data-steps="${esc(JSON.stringify(steps))}" data-notes="${esc(JSON.stringify(notes))}" data-real="${esc(real)}">
 <div class="bh-sticky"><div class="wrap bh-grid">
  <div class="bh-text">
    <div class="eyebrow">${T(lang, 'Korak po korak', 'Schritt für Schritt')}</div>
    <h2>${T(lang, 'Od zida do <em>gotove fasade.</em>', 'Von der Wand zur <em>fertigen Fassade.</em>')}</h2>
    <p class="lead">${T(lang, 'Svih sedam koraka, od nosivog zida do završne boje. Kliknite na tačku da vidite neki korak.', 'Alle sieben Schritte, von der Wand bis zur Farbe. Klicken Sie auf einen Punkt, um einen Schritt zu sehen.')}</p>
    <div class="bh-now" aria-live="polite">
      <div class="bh-row"><span class="bh-num">01 / 0${steps.length}</span><b class="bh-name">${steps[0]}</b></div>
      <p class="bh-note">${notes[0]}</p>
      <div class="bh-bar"><i></i>${steps.map((_, i) => `<s style="left:${(i / (steps.length - 1) * 100).toFixed(2)}%"></s>`).join('')}</div>
      <div class="bh-scroll"><i aria-hidden="true">↓</i>${T(lang, 'Skrolujte i gledajte kako nastaje fasada', 'Scrollen Sie und sehen Sie, wie die Fassade entsteht')}</div>
    </div>
  </div>
  <div class="bh-scene">
   <svg viewBox="0 0 800 600" role="img" aria-label="${T(lang, 'Animacija: kuća dobija fasadu sloj po sloj', 'Animation: das Haus erhält Schicht für Schicht seine Fassade')}">
    <defs>
      <linearGradient id="bh-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe9ef"/><stop offset="1" stop-color="#f4efe6"/></linearGradient>
      <linearGradient id="bh-skyGold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc3de"/><stop offset=".7" stop-color="#f7e3c2"/><stop offset="1" stop-color="#f6ead8"/></linearGradient>
      <pattern id="bh-brick" width="44" height="22" patternUnits="userSpaceOnUse"><rect width="44" height="22" fill="#b3573e"/><path d="M0 0.75H44M0 11.75H44M0.75 0V11M22.75 11V22" stroke="#dacdbf" stroke-width="1.5"/></pattern>
      <pattern id="bh-mesh" width="12" height="12" patternUnits="userSpaceOnUse"><rect width="12" height="12" fill="#e9e3d6"/><path d="M0 .6H12M.6 0V12" stroke="#ef8a1e" stroke-width="1.3"/></pattern>
      <filter id="bh-rough" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/>
        <feDiffuseLighting in="n" surfaceScale="1.4" lighting-color="#fff" result="l"><feDistantLight azimuth="225" elevation="60"/></feDiffuseLighting>
        <feComponentTransfer in="l" result="l2"><feFuncR type="linear" slope="1" intercept=".1"/><feFuncG type="linear" slope="1" intercept=".1"/><feFuncB type="linear" slope="1" intercept=".1"/></feComponentTransfer>
        <feBlend in="SourceGraphic" in2="l2" mode="multiply" result="b"/>
        <feComposite in="b" in2="SourceGraphic" operator="in"/>
      </filter>
      <clipPath id="bh-body"><rect x="140" y="180" width="520" height="340"/></clipPath>
      <clipPath id="bh-rise"><rect id="bh-riseRect" x="120" y="520" width="560" height="0"/></clipPath>
      <clipPath id="bh-meshClip"><rect id="bh-meshRect" x="140" y="180" width="520" height="0"/></clipPath>
      <clipPath id="bh-plasterClip"><rect id="bh-plasterRect" x="140" y="180" width="0" height="340"/></clipPath>
      <clipPath id="bh-paintClip"><rect id="bh-paintRect" x="140" y="180" width="520" height="0"/></clipPath>
      <linearGradient id="bh-shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>
      <linearGradient id="bh-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5d7487"/><stop offset=".55" stop-color="#2c3a47"/><stop offset="1" stop-color="#1e2731"/></linearGradient>
    </defs>
    <rect width="800" height="600" fill="url(#bh-sky)"/>
    <rect id="bh-goldSky" width="800" height="600" fill="url(#bh-skyGold)" opacity="0"/>
    <circle id="bh-sun" cx="690" cy="160" r="34" fill="#ffd98a" opacity="0"/>
    <g id="bh-trees" opacity="0">
      <g class="tree" transform="translate(70 520)"><rect x="-4" y="-60" width="8" height="60" fill="#6b5a45"/><circle cy="-92" r="42" fill="#7c9a5f"/><circle cx="-20" cy="-70" r="26" fill="#6d8c52"/></g>
      <g class="tree" transform="translate(735 520)"><rect x="-4" y="-48" width="8" height="48" fill="#6b5a45"/><circle cy="-76" r="34" fill="#86a46a"/></g>
    </g>
    <rect x="0" y="520" width="800" height="80" fill="#d8cdbb"/>
    <rect x="0" y="520" width="800" height="6" fill="#c7baa4"/>
    <ellipse cx="400" cy="526" rx="330" ry="10" fill="rgba(60,40,20,.12)"/>
    <g clip-path="url(#bh-body)">
      <rect x="140" y="180" width="520" height="340" fill="url(#bh-brick)" clip-path="url(#bh-rise)"/>
      <g id="bh-panels"></g>
      <rect x="140" y="180" width="520" height="340" fill="url(#bh-mesh)" clip-path="url(#bh-meshClip)"/>
      <rect x="140" y="180" width="520" height="340" fill="#ece7dc" filter="url(#bh-rough)" clip-path="url(#bh-plasterClip)"/>
      <rect x="140" y="180" width="520" height="340" fill="#e2d3b8" filter="url(#bh-rough)" clip-path="url(#bh-paintClip)"/>
    </g>
    <g clip-path="url(#bh-rise)"><g fill="url(#bh-glass)">${WINDOWS}<rect x="385" y="380" width="70" height="140" fill="#3a2f28"/></g></g>
    <g id="bh-frames" fill="none" stroke="#f7f5f0" stroke-width="5" opacity="0">${WINDOWS}
      <path d="M240 220V320M400 220V320M560 220V320M260 380V490"/>
      <g fill="#9a9690" stroke="none"><rect x="179" y="320" width="122" height="7"/><rect x="339" y="320" width="122" height="7"/><rect x="499" y="320" width="122" height="7"/><rect x="179" y="490" width="162" height="7"/><rect x="499" y="490" width="122" height="7"/></g>
      <circle cx="443" cy="452" r="3" fill="#c9b28a" stroke="none"/>
    </g>
    <rect id="bh-roof" x="125" y="160" width="550" height="22" fill="#2b2b2e" opacity="0"/>
    <g id="bh-scaffold" transform="translate(0 470)">
      <g stroke="#8a9098" stroke-width="5" stroke-linecap="round">
        <path d="M118 150V520M282 150V520M450 150V520M684 150V520"/>
        <path d="M118 200L282 300M282 200L450 300M450 200L684 300M118 350L282 450M282 350L450 450M450 350L684 450" stroke-width="2.5" opacity=".7"/>
      </g>
      <g fill="#c9a46a"><rect x="108" y="196" width="586" height="9" rx="2"/><rect x="108" y="346" width="586" height="9" rx="2"/><rect x="108" y="500" width="586" height="9" rx="2"/></g>
    </g>
    <g id="bh-trowel" opacity="0"><path d="M-26 -34H26L22 34H-22Z" fill="#d7dbe0" stroke="#8d939b" stroke-width="2"/><rect x="-6" y="-60" width="12" height="28" rx="4" fill="#c8102e"/></g>
    <g id="bh-roller" opacity="0"><rect x="-60" y="-10" width="120" height="20" rx="10" fill="#e2d3b8" stroke="#9c8a6c" stroke-width="2"/><path d="M60 0H72V-40" fill="none" stroke="#555" stroke-width="4"/><rect x="66" y="-80" width="12" height="42" rx="5" fill="#c8102e"/></g>
    <g id="bh-badge" opacity="0" transform="translate(400 110)">
      <rect x="-118" y="-26" width="236" height="52" rx="26" fill="#18181a"/>
      <circle cx="-88" cy="0" r="14" fill="#c8102e"/>
      <path d="M-95 0l5 5 10-11" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="-64" y="6" fill="#fff" font-family="Segoe UI,system-ui,sans-serif" font-size="17" font-weight="600">${T(lang, 'Fasada je gotova', 'Fassade ist fertig')}</text>
    </g>
   </svg>
  </div>
 </div>
 </div>
</section>`;
};

// ---------- 2. Thermal camera ----------
exports.thermalBlock = lang => `<section class="th-sec" id="${T(lang, 'termo', 'waermebild')}"><div class="wrap th-grid">
  <div>
    <div class="eyebrow">${T(lang, 'Termo kamera', 'Wärmebild')}</div>
    <h2>${T(lang, 'Pogledajte gde kuća <em>gubi toplotu.</em>', 'Sehen Sie, wo ein Haus <em>Wärme verliert.</em>')}</h2>
    <p class="lead">${T(lang, 'Pomerajte lupu preko kuće. Kroz nju vidite toplotnu sliku: crveno i žuto je toplota koja beži napolje.', 'Bewegen Sie die Lupe über das Haus. Sie zeigt das Wärmebild: Rot und Gelb ist Wärme, die nach aussen entweicht.')}</p>
    <div class="th-switch" role="group" aria-label="${T(lang, 'Stanje kuće', 'Zustand des Hauses')}">
      <button type="button" aria-pressed="true" data-th="pre">${T(lang, 'Bez izolacije', 'Ohne Dämmung')}</button>
      <button type="button" aria-pressed="false" data-th="posle">${T(lang, 'Sa našom fasadom', 'Mit unserer Fassade')}</button>
    </div>
    <div class="th-legend"><span>${T(lang, 'hladno', 'kalt')}</span><i></i><span>${T(lang, 'toplo', 'warm')}</span></div>
    <p class="th-small">${T(lang, 'Ilustracija, ne pravi snimak. Prikazuje princip kako izolacija zadržava toplotu u kući.', 'Illustration, keine echte Aufnahme. Sie zeigt das Prinzip, wie eine Dämmung die Wärme im Haus hält.')}</p>
  </div>
  <div class="th-stage" data-thermal>
    <svg viewBox="0 0 800 600" aria-hidden="true">
      <defs>
        <linearGradient id="th-dsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c9de"/><stop offset="1" stop-color="#eef1ec"/></linearGradient>
        <linearGradient id="th-glass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7d93a5"/><stop offset=".6" stop-color="#34434f"/><stop offset="1" stop-color="#232c35"/></linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#th-dsky)"/>
      <rect y="520" width="800" height="80" fill="#cfd6c4"/>
      <rect x="140" y="180" width="520" height="340" fill="#ebe3d3"/>
      <rect x="125" y="160" width="550" height="22" fill="#2b2b2e"/>
      <g fill="url(#th-glass)" stroke="#fff" stroke-width="5">${WINDOWS}</g>
      <rect x="385" y="380" width="70" height="140" fill="#3a2f28"/>
      <g fill="#7c9a5f"><circle cx="70" cy="440" r="44"/><circle cx="738" cy="456" r="34"/></g>
    </svg>
    <svg class="th-hot" viewBox="0 0 800 600" aria-hidden="true">
      <defs>
        <filter id="th-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="16"/></filter>
        <filter id="th-blur2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7"/></filter>
        <linearGradient id="th-tsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0626"/><stop offset="1" stop-color="#1c0d52"/></linearGradient>
      </defs>
      <rect width="800" height="600" fill="url(#th-tsky)"/>
      <rect y="520" width="800" height="80" fill="#2a1262"/>
      <g filter="url(#th-blur2)"><rect class="th-wall" x="140" y="180" width="520" height="340"/><rect class="th-roof" x="125" y="160" width="550" height="26"/></g>
      <g class="th-glow" filter="url(#th-blur)"><rect x="140" y="176" width="520" height="22"/><rect x="140" y="340" width="520" height="22"/><rect x="132" y="180" width="22" height="340"/><rect x="646" y="180" width="22" height="340"/><rect x="140" y="505" width="520" height="22"/></g>
      <g class="th-win" filter="url(#th-blur2)">${WINDOWS}<rect x="385" y="380" width="70" height="140"/></g>
      <g fill="#3a1a7a" filter="url(#th-blur2)"><circle cx="70" cy="440" r="44"/><circle cx="738" cy="456" r="34"/></g>
    </svg>
    <div class="th-ring"></div>
    <div class="th-read">12.4 °C</div>
  </div>
</div></section>`;

// ---------- 3. Plaster structure and colour ----------
exports.pickerBlock = (lang, { quote, contact }) => {
  const structs = [['fine', 'Fina zrna', 'Feinkorn'], ['mid', 'Srednja zrna', 'Mittelkorn'], ['coarse', 'Krupna zrna', 'Grobkorn'], ['rillen', 'Brazdasti', 'Rillenputz'], ['smooth', 'Gletovano', 'Glattputz']];
  const colors = [['#f2efe7', 'Kreda bela', 'Kreideweiss'], ['#e3d3b4', 'Pesak', 'Sand'], ['#c9c5bc', 'Kamen siva', 'Steingrau'], ['#a3a37c', 'Maslina', 'Olive'], ['#b4c4cf', 'Nebo', 'Himmelblau'], ['#c97a58', 'Terakota', 'Terrakotta'], ['#6a6c70', 'Grafit', 'Graphit'], ['#8f2c33', 'Bordo', 'Bordeaux']];
  const n = x => T(lang, x[1], x[2]);
  return `<section class="pk-sec" id="${T(lang, 'boje', 'farben')}"><div class="wrap pk-grid">
  <div class="pk-tile" data-tile>
    <svg viewBox="0 0 500 500" aria-label="${T(lang, 'Uzorak maltera', 'Putzmuster')}">
      <defs>
        <filter id="pk-plaster" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
          <feTurbulence id="pk-noise" type="fractalNoise" baseFrequency=".09" numOctaves="3" seed="7" result="n"/>
          <feDiffuseLighting id="pk-light" in="n" surfaceScale="3" lighting-color="#fff" result="l"><feDistantLight id="pk-sun" azimuth="225" elevation="42"/></feDiffuseLighting>
          <feComponentTransfer in="l" result="l2"><feFuncR type="linear" slope="1.05" intercept=".2"/><feFuncG type="linear" slope="1.05" intercept=".2"/><feFuncB type="linear" slope="1.05" intercept=".2"/></feComponentTransfer>
          <feBlend in="SourceGraphic" in2="l2" mode="multiply"/>
        </filter>
      </defs>
      <rect id="pk-fill" width="500" height="500" fill="${colors[0][0]}" filter="url(#pk-plaster)"/>
    </svg>
    <span class="pk-lbl">${n(structs[1])} · ${n(colors[0])}</span>
    <span class="pk-hint">${T(lang, 'Pomerajte miš: menja se svetlo', 'Maus bewegen: das Licht ändert sich')}</span>
  </div>
  <div>
    <div class="eyebrow">${T(lang, 'Malter i boja', 'Putz und Farbe')}</div>
    <h2>${T(lang, 'Izaberite strukturu <em>i boju.</em>', 'Wählen Sie Struktur <em>und Farbe.</em>')}</h2>
    <p class="lead">${T(lang, 'Pređite mišem preko uzorka. Svetlo pada kao sunce u različito doba dana, pa se vidi pravi reljef maltera.', 'Fahren Sie mit der Maus über das Muster. Das Licht fällt wie die Sonne zu verschiedenen Tageszeiten, so sieht man das echte Relief des Putzes.')}</p>
    <div class="pk-h">${T(lang, 'Struktura', 'Struktur')}</div>
    <div class="pk-struct">${structs.map(s => `<button type="button" data-s="${s[0]}" aria-pressed="${s[0] === 'mid'}">${n(s)}</button>`).join('')}</div>
    <div class="pk-h">${T(lang, 'Boja', 'Farbe')}</div>
    <div class="pk-colors">${colors.map((c, i) => `<button type="button" data-c="${c[0]}" style="background:${c[0]}" title="${n(c)}" aria-label="${n(c)}" aria-pressed="${i === 0}"></button>`).join('')}</div>
    <div class="pk-house">
      <svg viewBox="0 0 160 110" aria-hidden="true">
        <rect x="0" y="100" width="160" height="10" fill="#d8cdbb"/>
        <rect class="wall" x="22" y="34" width="116" height="66" fill="${colors[0][0]}"/>
        <rect x="16" y="28" width="128" height="7" fill="#2b2b2e"/>
        <g fill="#3a4855"><rect x="32" y="44" width="22" height="18"/><rect x="69" y="44" width="22" height="18"/><rect x="106" y="44" width="22" height="18"/><rect x="32" y="72" width="30" height="20"/><rect x="106" y="72" width="22" height="20"/></g>
        <rect x="74" y="72" width="14" height="28" fill="#3a2f28"/>
      </svg>
      <p><b class="pk-name">${n(colors[0])}</b>${T(lang, 'Ovako bi izgledala vaša kuća. Boje su orijentacione, uzorke donosimo na licu mesta.', 'So könnte Ihr Haus aussehen. Die Farben sind Richtwerte, Muster bringen wir vor Ort mit.')}</p>
    </div>
    <p style="margin-top:22px"><a class="btn red" href="${contact}#ponuda">${quote} →</a></p>
  </div>
</div></section>`;
};

// ---------- 4. Two countries map ----------
exports.routeBlock = lang => `<section class="rt-sec" data-route
  data-ch="${T(lang, 'Švajcarska', 'Schweiz')}" data-ch-sub="${T(lang, 'Zürich i St. Gallen, od 2007', 'Zürich und St. Gallen, seit 2007')}"
  data-bg="${T(lang, 'Beograd', 'Belgrad')}" data-bg-sub="${T(lang, 'nova firma, od 2026', 'neue Firma, seit 2026')}"><div class="wrap">
  <div class="eyebrow">${T(lang, 'Dve zemlje, jedan tim', 'Zwei Länder, ein Team')}</div>
  <h2>${T(lang, 'Od Züricha <em>do Beograda.</em>', 'Von Zürich <em>nach Belgrad.</em>')}</h2>
  <p class="lead">${T(lang, 'Naši objekti su u Švajcarskoj. Isti tim sada prima i projekte u Srbiji.', 'Unsere Objekte stehen in der Schweiz. Dasselbe Team nimmt jetzt auch Aufträge in Serbien an.')}</p>
  <svg viewBox="0 0 1000 520" aria-label="${T(lang, 'Mapa: naši projekti u Švajcarskoj i nova firma u Beogradu', 'Karte: unsere Projekte in der Schweiz und die neue Firma in Belgrad')}">
    <defs>
      <pattern id="rt-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r="1.3" fill="#2c2e34"/></pattern>
      <radialGradient id="rt-glow"><stop offset="0" stop-color="#c8102e" stop-opacity=".55"/><stop offset="1" stop-color="#c8102e" stop-opacity="0"/></radialGradient>
    </defs>
    <rect width="1000" height="520" fill="url(#rt-dots)"/>
    <g class="rt-grid" stroke="#25272c" stroke-width="1" fill="#55585f" font-family="Segoe UI,system-ui,sans-serif" font-size="12"></g>
    <path class="rt-line" fill="none" stroke="#c8102e" stroke-width="2.5" stroke-linecap="round"/>
    <g class="rt-cities"></g>
    <circle class="rt-dot" r="6" fill="#fff"/>
    <circle class="rt-pulse" r="5" fill="#fff"/>
    <g class="rt-rings"></g>
  </svg>
  <div class="rt-stats">
    <div><b><span data-rt="19">19</span></b><span>${T(lang, 'godina u Švajcarskoj', 'Jahre in der Schweiz')}</span></div>
    <div><b><span data-rt="8">8</span>+</b><span>${T(lang, 'referentnih projekata u Švajcarskoj', 'Referenzprojekte in der Schweiz')}</span></div>
  </div>
</div></section>`;

// ---------- 5. Four promises (replaces the numbers band on the home page) ----------
exports.promisesBlock = lang => {
  const icons = [
    // clipboard with a tick: free visit and offer
    '<rect x="12" y="10" width="40" height="48" rx="5"/><path d="M24 10V6h16v4"/><path d="M22 34l7 7 14-15"/>',
    // stacked layers: one team for every layer
    '<path d="M32 8L56 20 32 32 8 20Z"/><path d="M8 32l24 12 24-12"/><path d="M8 44l24 12 24-12"/>',
    // shield with a cross: Swiss standard
    '<path d="M32 6l22 8v16c0 14-10 24-22 28C20 54 10 44 10 30V14Z"/><path d="M32 20v20M22 30h20"/>',
    // calendar with a tick: deadlines kept, clean site
    '<rect x="8" y="12" width="48" height="44" rx="5"/><path d="M8 24h48M20 6v10M44 6v10"/><path d="M22 40l7 6 13-13"/>',
  ];
  const items = T(lang, [
    ['Besplatan pregled i ponuda', 'Dolazimo na objekat, pregledamo fasadu i dajemo jasnu ponudu, bez obaveze.'],
    ['Jedan tim, sve faze', 'Skela, izolacija, malter i boja: sve radi isti tim, od početka do kraja.'],
    ['Švajcarski standard', '19 godina rada u Švajcarskoj. Isti kvalitet i materijale donosimo u Srbiju.'],
    ['Rokovi i čisto gradilište', 'Držimo se dogovorenih rokova, a gradilište ostavljamo uredno svaki dan.'],
  ], [
    ['Kostenlose Besichtigung und Offerte', 'Wir kommen vorbei, prüfen die Fassade und erstellen eine klare, unverbindliche Offerte.'],
    ['Ein Team, alle Schritte', 'Gerüst, Dämmung, Putz und Farbe: alles vom selben Team, vom Anfang bis zum Schluss.'],
    ['Schweizer Standard', '19 Jahre Arbeit in der Schweiz. Dieselbe Qualität und dieselben Materialien bringen wir nach Serbien.'],
    ['Termine und saubere Baustelle', 'Wir halten die vereinbarten Termine ein und hinterlassen die Baustelle jeden Tag ordentlich.'],
  ]);
  return `<section class="pr-sec"><div class="wrap">
  <div class="pr-grid">${items.map((it, i) => `<div class="pr" style="--d:${i * 140}ms">
    <svg viewBox="0 0 64 64" aria-hidden="true">${icons[i]}</svg>
    <h3>${it[0]}</h3><p>${it[1]}</p>
  </div>`).join('')}</div>
</div></section>`;
};

// ===== animated openings for the inner pages =====
const ph = (s) => s;

// Usluge: half finished facade with one numbered pin per service
exports.servicesArt = function (lang, services) {
  const sr = lang === 'sr';
  const pins = [[318, 214], [410, 168], [176, 300], [232, 92], [372, 296], [452, 318]];
  return `<div class="ph-art ph-svc"><svg viewBox="0 0 600 450" role="img" aria-label="${sr ? 'Fasada sa našim uslugama' : 'Fassade mit unseren Leistungen'}">
  <defs>
    <linearGradient id="phs-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe6ee"/><stop offset="1" stop-color="#f3efe8"/></linearGradient>
    <pattern id="phs-brick" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#b9573f"/><path d="M0 19.5h40M0 9.5h40M20 0v9.5M0 10v9.5M40 10v9.5" stroke="#e7c9b8" stroke-width="1.4"/></pattern>
    <clipPath id="phs-body"><rect x="110" y="110" width="380" height="270"/></clipPath>
  </defs>
  <rect width="600" height="450" rx="24" fill="url(#phs-sky)"/>
  <rect x="0" y="380" width="600" height="70" fill="#d9cfbf"/>
  <g class="ph-rise">
    <rect x="110" y="110" width="380" height="270" fill="url(#phs-brick)"/>
    <g clip-path="url(#phs-body)">
      <g class="ph-wipe"><rect x="300" y="110" width="190" height="270" fill="#ece3d4"/><rect x="292" y="110" width="10" height="270" fill="#f4ead8" stroke="#d8cbb4"/></g>
    </g>
    <path d="M170 286l14 10-8 12 12 10" stroke="#6b2a1c" stroke-width="2.5" fill="none" class="ph-crack"/>
    <rect x="96" y="92" width="408" height="22" rx="3" fill="#2b2b2e"/>
    ${[[150, 150], [348, 150], [420, 150], [150, 262], [348, 262], [420, 262]].map(([x, y]) => `<rect x="${x}" y="${y}" width="${x < 300 ? 70 : 50}" height="62" rx="3" fill="#33404d" stroke="#f7f3ec" stroke-width="5"/>`).join('')}
    <rect x="236" y="262" width="52" height="118" rx="3" fill="#3d3128"/>
    <rect x="362" y="276" width="22" height="34" fill="#f6d58c" class="ph-lamp"/>
  </g>
  <g class="ph-roller"><rect x="468" y="300" width="34" height="14" rx="6" fill="#c8102e"/><path d="M485 314v22h-10v40" stroke="#2b2b2e" stroke-width="4" fill="none" stroke-linecap="round"/></g>
  ${services.map((s, i) => { const [x, y] = pins[i]; const t = esc(s.title[lang]); const left = x > 380;
    return `<a class="ph-pin" href="#${s.id}" style="--d:${(1.1 + i * .12).toFixed(2)}s"><title>${t}</title>
    <circle class="ph-ring" cx="${x}" cy="${y}" r="16"/><circle cx="${x}" cy="${y}" r="16" fill="#c8102e" stroke="#fff" stroke-width="3"/>
    <text x="${x}" y="${y + 5}" text-anchor="middle" fill="#fff" font-size="14" font-weight="700" font-family="system-ui,sans-serif">${i + 1}</text>
    <g class="ph-tip"><rect x="${left ? x - 26 - t.length * 7.2 : x + 26}" y="${y - 16}" width="${t.length * 7.2 + 20}" height="32" rx="16" fill="#18181a"/><text x="${left ? x - 16 - t.length * 7.2 : x + 36}" y="${y + 5}" fill="#fff" font-size="13" font-family="system-ui,sans-serif">${t}</text></g></a>`; }).join('')}
  </svg><p class="ph-cap">${sr ? 'Kliknite na broj da vidite uslugu' : 'Klicken Sie auf eine Zahl, um die Leistung zu sehen'}</p></div>`;
};

// Reference: photo accordion, one project open, the others as slim strips
exports.refsArt = function (lang, cards) {
  const sr = lang === 'sr';
  return `<div class="ph-art ph-acc" data-acc>${cards.map((c, i) => `<a href="${c.href}" class="${i === 0 ? 'on' : ''}" style="--i:${i}"><img src="/img/${c.dir}/${c.n}-sm.jpg" srcset="/img/${c.dir}/${c.n}-sm.jpg 720w, /img/${c.dir}/${c.n}.jpg 1600w" sizes="(max-width:900px) 100vw, 45vw" alt="${esc(c.title)}"${i === 0 ? ' fetchpriority="high"' : ''}><i>${esc(c.place)}</i><div class="ph-acc-in"><small>${esc(c.cat)}</small><b>${esc(c.title)}</b><span>${sr ? 'Pogledajte projekat' : 'Projekt ansehen'} →</span></div></a>`).join('')}</div>`;
};

// Kontakt: a letter flies to the house and the light goes on
exports.contactArt = function (lang) {
  const sr = lang === 'sr';
  return `<div class="ph-art ph-mail"><svg viewBox="0 0 600 420" role="img" aria-label="${sr ? 'Poruka stiže do nas' : 'Ihre Nachricht erreicht uns'}">
  <defs><linearGradient id="phm-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfe6ee"/><stop offset="1" stop-color="#f3efe8"/></linearGradient></defs>
  <rect width="600" height="420" rx="24" fill="url(#phm-sky)"/>
  <rect x="0" y="350" width="600" height="70" fill="#d9cfbf"/>
  <path id="phm-path" class="ph-dash" d="M60 300C130 120 260 90 330 170S430 250 446 214" fill="none" stroke="#c8102e" stroke-width="2.5" stroke-dasharray="7 8"/>
  <g transform="translate(380 190)">
    <path d="M0 60L70 10l70 50" fill="#2b2b2e"/>
    <rect x="12" y="56" width="116" height="104" fill="#ece3d4"/>
    <rect x="28" y="76" width="34" height="32" rx="2" fill="#33404d" class="ph-win"/>
    <rect x="80" y="76" width="34" height="32" rx="2" fill="#33404d"/>
    <rect x="56" y="112" width="30" height="48" rx="2" fill="#3d3128"/>
  </g>
  <g id="phm-plane" transform="translate(60 300)"><g transform="rotate(-20)"><path d="M-18-12L22 0-18 12-10 0z" fill="#fff" stroke="#18181a" stroke-width="2" stroke-linejoin="round"/><path d="M-10 0L22 0" stroke="#18181a" stroke-width="1.5"/></g></g>
  <g class="ph-bubble" transform="translate(330 70)"><rect width="${sr ? 214 : 232}" height="46" rx="23" fill="#18181a"/><circle cx="24" cy="23" r="11" fill="#2fbf71"/><path d="M19 23l4 4 7-8" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/><text x="44" y="28" fill="#fff" font-size="15" font-family="system-ui,sans-serif">${sr ? 'Javljamo se brzo' : 'Wir melden uns rasch'}</text></g>
  </svg></div>`;
};

// Project pages: cover photo revealed with a wipe and a slow zoom
exports.coverArt = function (dir, n, alt) {
  return `<div class="ph-art ph-cover"><img src="/img/${dir}/${n}.jpg" alt="${esc(alt)}" fetchpriority="high"></div>`;
};

// ===== home opening in the Granor style: full photo, big title, glass card =====
exports.granorHero = function (lang, { quote, contact, refsHref }) {
  const sr = lang === 'sr';
  const why = sr ? ['19 godina iskustva', 'Objekti u Zürichu i St. Gallenu', 'Od 2026. i kancelarija u Beogradu']
                 : ['19 Jahre Erfahrung', 'Objekte in Zürich und St. Gallen', 'Seit 2026 auch Büro in Belgrad'];
  return `<section class="gh" data-gh>
  <div class="gh-bg"><img src="${heroImg('herrliberg', 1)}" srcset="/img/herrliberg/1-sm.jpg 720w, ${heroImg('herrliberg', 1)} 1600w" sizes="100vw" alt="${sr ? 'Škola u Herrlibergu, naša fasada' : 'Schulhaus Herrliberg, unsere Fassade'}" fetchpriority="high"></div>
  <div class="gh-wash"></div>
  <div class="wrap gh-in">
    <div class="gh-main">
      <div class="gh-badge"><i></i>${sr ? 'Švajcarska · od 2007' : 'Schweiz · seit 2007'}</div>
      <div class="gh-mask"><h1>Swiss Fassaden</h1></div>
      <div class="gh-mask"><p class="gh-sub">${sr ? 'Fasade · Malter · Izolacija' : 'Fassaden · Putz · Dämmung'}</p></div>
      <p class="gh-lead">${sr ? 'Kompakt fasade, termoizolacija i malteri za kuće i zgrade. Švajcarski kvalitet, od prvog pregleda do poslednjeg sloja boje.' : 'Kompaktfassaden, Wärmedämmung und Verputz für Häuser und Wohnbauten. Schweizer Qualität, von der ersten Besichtigung bis zum letzten Farbanstrich.'}</p>
      <div class="gh-actions"><a class="btn light" href="${contact}#ponuda">${quote} <span>→</span></a><a class="btn ghostlight" href="${refsHref}">${sr ? 'Pogledajte reference' : 'Referenzen ansehen'} <span>→</span></a></div>
    </div>
    <aside class="gh-card">
      <p>${sr ? 'Zašto Swiss Fassaden' : 'Warum Swiss Fassaden'}</p>
      <ul>${why.map((w, i) => `<li><span>0${i + 1}</span>${w}</li>`).join('')}</ul>
    </aside>
  </div>
  <div class="gh-scroll" aria-hidden="true">Scroll<i></i></div>
</section>`;
};

// ===== inner page opening in the Granor style =====
exports.pageHero = function ({ eyebrow, title, lead, img, alt, actions = '', extra = '', back }) {
  const [dir, n] = img.split('/');
  return `<section class="gh gp" data-gh>
  <div class="gh-bg"><img src="${heroImg(dir, n)}" srcset="/img/${dir}/${n}-sm.jpg 720w, ${heroImg(dir, n)} 1600w" sizes="100vw" alt="${esc(alt)}" fetchpriority="high"></div>
  <div class="gh-wash"></div>
  <div class="wrap gh-in"><div class="gh-main">
    ${back ? `<a class="gp-back" href="${back.href}">${back.text}</a>` : ''}
    <p class="gp-brand">Swiss Fassaden</p>
    <p class="gp-eye">${eyebrow}</p>
    <div class="gh-mask"><h1>${title}</h1></div>
    <p class="gh-lead">${lead}</p>
    ${actions ? `<div class="gh-actions">${actions}</div>` : ''}
  </div>${extra}</div>
  <div class="gh-scroll" aria-hidden="true">Scroll<i></i></div>
</section>`;
};
