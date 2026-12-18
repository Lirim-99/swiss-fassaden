
// plays an animation by itself while its block is on screen; holds at the end, then starts again
window.SFPlay = function (el, dur, render, hold) {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var p = 0, last = null, visible = false, holdT = 0;
  if (reduce) { render(1); return { jump: function (x) { render(x); } }; }
  render(0);
  function tick(t) {
    requestAnimationFrame(tick);
    if (!visible || document.hidden) { last = null; return; }
    var dt = last === null ? 0 : Math.min(100, t - last); last = t;
    if (p < 1) { p = Math.min(1, p + dt / dur); render(p); }
    else if ((holdT += dt) > (hold || 4000)) { holdT = 0; p = 0; render(0); }
  }
  requestAnimationFrame(tick);
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }, { threshold: .35 }).observe(el);
  else visible = true;
  return { jump: function (x) { p = x; holdT = 0; render(p); } };
};
(function () {
  // mobile menu
  var b = document.querySelector('.burger'), n = document.querySelector('nav.main');
  if (b && n) b.addEventListener('click', function () {
    var o = n.classList.toggle('open'); b.setAttribute('aria-expanded', o);
  });

  // reference filters
  var fb = document.querySelectorAll('.filters button');
  fb.forEach(function (btn) {
    btn.addEventListener('click', function () {
      fb.forEach(function (x) { x.classList.remove('on'); });
      btn.classList.add('on');
      var f = btn.dataset.f;
      document.querySelectorAll('.refs .ref').forEach(function (r) {
        r.style.display = (f === 'all' || r.dataset.cat === f) ? '' : 'none';
      });
    });
  });

  // lightbox: the photo flies out of the gallery, swipe or arrows to browse
  var links = Array.prototype.slice.call(document.querySelectorAll('.gallery a'));
  if (links.length) {
    var reduceLb = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var lb = document.createElement('div'); lb.className = 'lb';
    lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    var lang = document.documentElement.lang === 'de';
    lb.innerHTML = '<img class="lb-img" alt=""><div class="lb-cap ui"></div>' +
      '<button class="x ui" aria-label="' + (lang ? 'Schliessen' : 'Zatvori') + '">×</button>' +
      '<button class="p ui" aria-label="' + (lang ? 'Zurück' : 'Prethodna') + '">‹</button>' +
      '<button class="n ui" aria-label="' + (lang ? 'Weiter' : 'Sledeća') + '">›</button><div class="lb-thumbs ui"></div>';
    document.body.appendChild(lb);
    var big = lb.querySelector('.lb-img'), cap = lb.querySelector('.lb-cap'), strip = lb.querySelector('.lb-thumbs'), cur = 0, isOpen = false;
    links.forEach(function (a, k) {
      var t = document.createElement('img'); t.src = a.querySelector('img').currentSrc || a.querySelector('img').src; t.alt = '';
      t.addEventListener('click', function () { go(k, k > cur ? 1 : -1); }); strip.appendChild(t);
    });
    var thumbs = strip.querySelectorAll('img');
    function thumbOf(k) { return links[k].querySelector('img'); }
    function fit(k) {
      var t = thumbOf(k), w = t.naturalWidth || 4, h = t.naturalHeight || 3;
      var mw = innerWidth * (innerWidth < 700 ? .96 : .84), mh = innerHeight - (innerWidth < 700 ? 190 : 210);
      var s = Math.min(mw / w, mh / h), W = w * s, H = h * s;
      return { W: W, H: H, L: (innerWidth - W) / 2, T: (innerHeight - H) / 2 - 20 };
    }
    function place(r) { big.style.left = r.L + 'px'; big.style.top = r.T + 'px'; big.style.width = r.W + 'px'; big.style.height = r.H + 'px'; }
    function fromTile(k, r) {
      var t = thumbOf(k).getBoundingClientRect();
      return 'translate(' + (t.left - r.L) + 'px,' + (t.top - r.T) + 'px) scale(' + (t.width / r.W) + ',' + (t.height / r.H) + ')';
    }
    function label(k) {
      cap.innerHTML = '<b>' + (k + 1) + ' / ' + links.length + '</b>' + thumbOf(k).alt.replace(/</g, '&lt;');
      thumbs.forEach(function (t, i) { t.classList.toggle('on', i === k); });
      thumbs[k].scrollIntoView({ inline: 'center', block: 'nearest' });
      [k - 1, k + 1].forEach(function (n) { var x = new Image(); x.src = links[(n + links.length) % links.length].href; });
    }
    function load(k) { big.src = thumbOf(k).currentSrc || thumbOf(k).src; var hi = new Image(); hi.onload = function () { if (cur === k) big.src = hi.src; }; hi.src = links[k].href; big.alt = thumbOf(k).alt; }
    function open(k) {
      cur = k; isOpen = true; var r = fit(k); place(r); load(k); label(k);
      big.classList.remove('anim'); big.style.opacity = 1;
      big.style.transform = reduceLb ? 'none' : fromTile(k, r);
      lb.classList.add('open'); document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(function () { requestAnimationFrame(function () { big.classList.add('anim'); big.style.transform = 'none'; }); });
    }
    function close() {
      if (!isOpen) return; isOpen = false;
      var r = fit(cur), t = thumbOf(cur).getBoundingClientRect(), visible = t.bottom > 0 && t.top < innerHeight;
      big.classList.add('anim');
      if (visible && !reduceLb) big.style.transform = fromTile(cur, r); else big.style.opacity = 0;
      lb.classList.remove('open'); document.documentElement.style.overflow = '';
      setTimeout(function () { if (!isOpen) { big.style.opacity = 0; } }, 480);
    }
    function go(k, dir) {
      k = (k + links.length) % links.length; if (k === cur) return;
      big.classList.add('anim'); big.style.opacity = 0; big.style.transform = 'translateX(' + (-60 * dir) + 'px)';
      setTimeout(function () {
        cur = k; var r = fit(k); place(r); load(k); label(k);
        big.classList.remove('anim'); big.style.transform = 'translateX(' + (60 * dir) + 'px)';
        requestAnimationFrame(function () { requestAnimationFrame(function () { big.classList.add('anim'); big.style.opacity = 1; big.style.transform = 'none'; }); });
      }, 220);
    }
    links.forEach(function (a, k) { a.addEventListener('click', function (e) { e.preventDefault(); open(k); }); });
    lb.querySelector('.x').onclick = close;
    lb.querySelector('.p').onclick = function () { go(cur - 1, -1); };
    lb.querySelector('.n').onclick = function () { go(cur + 1, 1); };
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!isOpen) return;
      if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') go(cur - 1, -1); if (e.key === 'ArrowRight') go(cur + 1, 1);
    });
    // swipe: drag the photo left or right, down to close
    var sx = null, sy = 0, dx = 0, dy = 0;
    big.addEventListener('pointerdown', function (e) { sx = e.clientX; sy = e.clientY; dx = dy = 0; big.classList.remove('anim'); big.setPointerCapture(e.pointerId); });
    big.addEventListener('pointermove', function (e) {
      if (sx === null) return; dx = e.clientX - sx; dy = e.clientY - sy;
      big.style.transform = Math.abs(dy) > Math.abs(dx) && dy > 0 ? 'translateY(' + dy + 'px) scale(' + (1 - Math.min(dy, 300) / 1500) + ')' : 'translateX(' + dx + 'px) rotate(' + dx / 60 + 'deg)';
    });
    big.addEventListener('pointerup', function () {
      if (sx === null) return; sx = null; big.classList.add('anim');
      if (dy > 110 && dy > Math.abs(dx)) close();
      else if (dx < -70) go(cur + 1, 1); else if (dx > 70) go(cur - 1, -1);
      else big.style.transform = 'none';
    });
    addEventListener('resize', function () { if (isOpen) place(fit(cur)); });
  }

  // page change curtain
  var pt = document.querySelector('.pt'), rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function ptOpen() {
    var h = document.documentElement;
    try { sessionStorage.removeItem('pt'); } catch (e) {}
    if (!h.classList.contains('pt-in')) return;
    requestAnimationFrame(function () { pt.classList.add('out'); h.classList.remove('pt-in'); setTimeout(function () { pt.classList.remove('out'); }, 900); });
  }
  if (pt) {
    if (document.readyState === 'complete') ptOpen(); else addEventListener('load', ptOpen);
    setTimeout(ptOpen, 1500); // never keep the page covered if an image is slow
    addEventListener('pageshow', function (e) { if (e.persisted) { pt.classList.remove('cover', 'out'); document.documentElement.classList.remove('pt-in'); } });
    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[href]');
      if (!a || rm || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (a.target && a.target !== '_self' || a.hasAttribute('download') || a.closest('.gallery')) return;
      var url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
      if (url.pathname === location.pathname && url.search === location.search) return; // same page or #anchor
      if (/\.(jpg|png|pdf)$/i.test(url.pathname)) return;
      e.preventDefault();
      try { sessionStorage.setItem('pt', '1'); } catch (x) {}
      pt.classList.remove('out'); pt.classList.add('cover');
      setTimeout(function () { location.href = url.href; }, 620);
    });
  }

  // magnetic buttons: they lean towards the mouse (desktop only)
  if (window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.querySelectorAll('.btn').forEach(function (btn) {
      btn.addEventListener('mousemove', function (e) {
        var r = btn.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        btn.classList.add('mag'); btn.style.transform = 'translate(' + x * .22 + 'px,' + y * .35 + 'px)';
      });
      btn.addEventListener('mouseleave', function () { btn.classList.remove('mag'); btn.style.transform = ''; });
    });
  }

  // quote form -> opens the visitor's e-mail app with the request filled in
  var f = document.querySelector('form.quote');
  if (f) f.addEventListener('submit', function (e) {
    e.preventDefault();
    var d = new FormData(f), lines = [];
    f.querySelectorAll('[name]').forEach(function (el) {
      var l = el.closest('label'); var t = l ? l.firstChild.textContent.trim() : el.name;
      if (d.get(el.name)) lines.push(t + ': ' + d.get(el.name));
    });
    location.href = 'mailto:' + f.dataset.to + '?subject=' + encodeURIComponent(f.dataset.subject + ': ' + (d.get('name') || '')) + '&body=' + encodeURIComponent(lines.join('\n'));
  });
})();

// ===== scroll-driven effects: cinematic hero, facade layers =====
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var els = [].slice.call(document.querySelectorAll('[data-scroll]:not([data-layers])'));
  function progress(el) {
    var r = el.getBoundingClientRect(), vh = window.innerHeight, span = r.height - vh;
    if (span <= 0) return 1;
    return Math.min(1, Math.max(0, -r.top / span));
  }
  function update() {
    els.forEach(function (el) {
      var p = reduce ? 1 : progress(el);
      if (el.hasAttribute('data-layers')) {
        var n = +el.getAttribute('data-layers');
        var e = Math.min(1, p / 0.3);                         // first 30%: layers separate
        var k = p < 0.3 ? -1 : Math.min(n - 1, Math.floor((p - 0.3) / 0.7 * n)); // then one by one
        if (reduce) k = n - 1;
        el.style.setProperty('--e', e.toFixed(3));
        el.querySelectorAll('.layer').forEach(function (l, i) { l.classList.toggle('on', i === k); });
        el.querySelectorAll('.layer-list li').forEach(function (li, i) {
          li.classList.toggle('on', reduce || i === k || (k < 0 && i === 0));
          li.classList.toggle('done', i < k);
        });
      } else {
        el.style.setProperty('--p', p.toFixed(3));
      }
    });
  }
  var ticking = false;
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(function () { ticking = false; update(); }); } }
  if (els.length) { update(); addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); }

  // count-up numbers
  var counters = [].slice.call(document.querySelectorAll('[data-count]'));
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, to = +el.dataset.count, suf = el.dataset.suffix || '', t0 = performance.now();
        (function step(t) {
          var k = Math.min(1, (t - t0) / 1400), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
          el.textContent = v + suf; if (k < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { c.textContent = '0' + (c.dataset.suffix || ''); io.observe(c); });

    // gentle reveal of cards and sections
    var rv = !document.body.hasAttribute('data-reveal') ? [] : document.querySelectorAll('.card, .ref, .steps li, .svc, .faq details, .teaser, .story > div, .cta');
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    rv.forEach(function (el, i) {
      if (el.getBoundingClientRect().top < innerHeight) return;   // already visible: leave as is
      el.classList.add('reveal'); el.style.transitionDelay = (i % 3) * 80 + 'ms'; ro.observe(el);
    });
  }

  // ===== before / after slider =====
  document.querySelectorAll('.ba').forEach(function (ba) {
    var input = ba.querySelector('input');
    input.addEventListener('input', function () { ba.style.setProperty('--x', input.value + '%'); });
    // small hint animation the first time the slider comes into view
    if ('IntersectionObserver' in window && !reduce) {
      var o = new IntersectionObserver(function (en) {
        if (!en[0].isIntersecting) return; o.disconnect();
        var t0 = performance.now();
        (function step(t) {
          var k = Math.min(1, (t - t0) / 1600), x = 50 + Math.sin(k * Math.PI * 2) * 18 * (1 - k);
          ba.style.setProperty('--x', x + '%'); input.value = x; if (k < 1) requestAnimationFrame(step);
        })(t0);
      }, { threshold: 0.5 });
      o.observe(ba);
    }
  });
  document.querySelectorAll('.ba-tabs').forEach(function (tabs) {
    var ba = tabs.closest('.ba-grid').querySelector('.ba');
    tabs.querySelectorAll('button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        tabs.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-selected', b === btn); });
        var a = ba.querySelector('.ba-after'), b = ba.querySelector('.ba-before');
        a.style.opacity = b.style.opacity = 0;
        setTimeout(function () {
          a.onload = b.onload = function () { this.style.opacity = 1; };
          a.src = btn.dataset.after; b.src = btn.dataset.before;
          a.alt = btn.dataset.title; b.alt = btn.dataset.title;
        }, 250);
        ba.style.setProperty('--x', '50%'); ba.querySelector('input').value = 50;
      });
    });
  });
})();

// ===== animated blocks: house opening, thermal camera, plaster picker, map =====
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  var seg = function (p, a, b) { return clamp((p - a) / (b - a)); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var q = function (s, r) { return (r || document).querySelector(s); };
  var NS = 'http://www.w3.org/2000/svg';

  /* ---------- house gets its facade ---------- */
  var build = q('[data-build]');
  if (build) (function () {
    var steps = JSON.parse(build.dataset.steps), notes = JSON.parse(build.dataset.notes);
    var panelsG = q('#bh-panels'), panels = [], cols = 5, rows = 7, pw = 104, ph = 340 / rows;
    for (var r = rows - 1; r >= 0; r--) for (var c = 0; c < cols; c++) {
      var x = 140 + c * pw - ((r % 2) ? pw / 2 : 0), y = 180 + r * ph;
      var g = document.createElementNS(NS, 'g'); g.setAttribute('class', 'panel'); g.style.opacity = 0;
      g.innerHTML = '<rect x="' + x + '" y="' + y + '" width="' + pw + '" height="' + ph + '" fill="#f5f2eb" stroke="#d6cfc2" stroke-width="1.5"/>' +
        (r % 2 ? '<rect x="' + (x + pw) + '" y="' + y + '" width="' + pw + '" height="' + ph + '" fill="#f5f2eb" stroke="#d6cfc2" stroke-width="1.5"/>' : '') +
        '<circle cx="' + (x + pw * .25) + '" cy="' + (y + ph / 2) + '" r="4" fill="#c8102e"/><circle cx="' + (x + pw * .75) + '" cy="' + (y + ph / 2) + '" r="4" fill="#c8102e"/>';
      panelsG.appendChild(g); panels.push(g);
    }
    var E = {}; ['riseRect', 'meshRect', 'plasterRect', 'paintRect', 'scaffold', 'trowel', 'roller', 'roof', 'frames', 'goldSky', 'sun', 'trees', 'badge'].forEach(function (k) { E[k] = q('#bh-' + k); });
    var trees = E.trees.querySelectorAll('.tree');
    var num = q('.bh-num', build), name = q('.bh-name', build), note = q('.bh-note', build), hint = q('.bh-hint', build), ticks = build.querySelectorAll('.bh-bar s');
    var cuts = [0, .13, .22, .44, .55, .71, .85], last = -1;
    function draw(p) {
      // the red line reaches each dot exactly when that step starts
      var bi = 0; while (bi < cuts.length - 1 && p >= cuts[bi + 1]) bi++;
      var bp = bi >= cuts.length - 1 ? 1 : (bi + (p - cuts[bi]) / (cuts[bi + 1] - cuts[bi])) / (cuts.length - 1);
      build.style.setProperty('--p', Math.min(1, bp).toFixed(4));
      var w = ease(seg(p, 0, .12));
      E.riseRect.setAttribute('y', 520 - 360 * w); E.riseRect.setAttribute('height', 360 * w);
      E.roof.setAttribute('opacity', seg(p, .1, .13));
      var up = ease(seg(p, .13, .21)), down = ease(seg(p, .86, .93));
      E.scaffold.setAttribute('transform', 'translate(0 ' + (470 * (1 - up) + 470 * down) + ')');
      E.scaffold.style.opacity = 1 - down;
      var ins = seg(p, .22, .43);
      panels.forEach(function (pn, i) {
        var t = clamp(ins * panels.length - i * .92), e = ease(t);
        pn.style.opacity = t; pn.style.transform = 'scale(' + (.7 + .3 * e) + ') translateY(' + (-30 * (1 - e)) + 'px)';
      });
      E.meshRect.setAttribute('height', 340 * ease(seg(p, .44, .54)));
      var pl = seg(p, .55, .7), plx = 520 * ease(pl), wave = Math.sin(pl * Math.PI * 9);
      E.plasterRect.setAttribute('width', plx);
      E.trowel.setAttribute('opacity', pl > 0 && pl < 1 ? 1 : 0);
      E.trowel.setAttribute('transform', 'translate(' + (140 + plx) + ' ' + (355 + 125 * wave) + ') rotate(' + (-12 + 24 * wave) + ')');
      var pa = seg(p, .71, .84), pay = 340 * ease(pa);
      E.paintRect.setAttribute('height', pay);
      E.roller.setAttribute('opacity', pa > 0 && pa < 1 ? 1 : 0);
      E.roller.setAttribute('transform', 'translate(' + (400 + 180 * Math.sin(pa * Math.PI * 6)) + ' ' + (180 + pay) + ')');
      E.frames.setAttribute('opacity', seg(p, .8, .86));
      var fin = ease(seg(p, .86, .91));
      E.goldSky.setAttribute('opacity', fin); E.sun.setAttribute('opacity', fin); E.sun.setAttribute('cy', 160 - 50 * fin);
      E.trees.setAttribute('opacity', fin);
      trees.forEach(function (t, i) { t.setAttribute('transform', 'translate(' + (i ? 735 : 70) + ' 520) scale(' + (.4 + .6 * fin) + ')'); });
      var b = ease(seg(p, .89, .92));
      E.badge.setAttribute('opacity', b);
      E.badge.setAttribute('transform', 'translate(400 ' + (110 - 14 * b) + ')');
      var s = 0; for (var i = 0; i < cuts.length; i++) if (p >= cuts[i]) s = i;
      var key = s;
      if (key !== last) {
        last = key;
        num.textContent = '0' + (s + 1) + ' / 0' + steps.length; name.textContent = steps[s]; note.textContent = notes[s];
        ticks.forEach(function (t, i) { t.style.background = i <= s ? 'var(--red)' : ''; });
      }
    }
    // plays by itself when it comes into view; the step dots jump to a step
    // keep the text box as tall as its longest step, so the page does not jump when it changes
    function fitText() {
      [[name, steps], [note, notes]].forEach(function (pair) {
        var el = pair[0], keep = el.textContent; el.style.minHeight = '0'; var h = 0;
        pair[1].forEach(function (t) { el.textContent = t; h = Math.max(h, el.offsetHeight); });
        el.textContent = keep; el.style.minHeight = h + 'px';
      });
    }
    fitText(); addEventListener('resize', fitText);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitText);
    var player = SFPlay(build, 15000, function (x) { draw(x); }, 4500);
    ticks.forEach(function (tk, i) {
      tk.setAttribute('role', 'button'); tk.setAttribute('tabindex', '0'); tk.setAttribute('aria-label', steps[i]);
      function jump() { player.jump(Math.min(1, cuts[i] + .01)); }
      tk.addEventListener('click', jump);
      tk.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); jump(); } });
    });
  })();

  /* ---------- thermal camera ---------- */
  var stage = q('[data-thermal]');
  if (stage) (function () {
    var readout = q('.th-read', stage), state = 'pre', user = false, lx = .42, ly = .5;
    var themes = {
      pre: { wall: '#e8482a', roof: '#ffb21f', glow: '#ffd24a', win: '#fff2b8', base: 12.4, win2: 17.8, amp: 3 },
      posle: { wall: '#3a1c8c', roof: '#6a1f93', glow: '#4b21a0', win: '#ef6a2a', base: 3.1, win2: 11.2, amp: .6 }
    };
    function paint() {
      var t = themes[state];
      stage.querySelectorAll('.th-wall').forEach(function (e) { e.style.fill = t.wall; });
      stage.querySelectorAll('.th-roof').forEach(function (e) { e.style.fill = t.roof; });
      stage.querySelectorAll('.th-glow rect').forEach(function (e) { e.style.fill = t.glow; });
      stage.querySelectorAll('.th-win rect').forEach(function (e) { e.style.fill = t.win; });
    }
    function inR(X, Y, x, y, w, h) { return X > x && X < x + w && Y > y && Y < y + h; }
    function lens(xp, yp) {
      lx = xp; ly = yp;
      stage.style.setProperty('--mx', (xp * 100) + '%'); stage.style.setProperty('--my', (yp * 100) + '%');
      stage.style.setProperty('--r', Math.round(stage.clientWidth * .17) + 'px');
      var X = xp * 800, Y = yp * 600, t = themes[state];
      var v = inR(X, Y, 140, 160, 520, 360) ? t.base + t.amp * Math.cos(X / 60) * Math.sin(Y / 50) : -2.5 + Y / 400;
      if (inR(X, Y, 185, 220, 110, 100) || inR(X, Y, 345, 220, 110, 100) || inR(X, Y, 505, 220, 110, 100) || inR(X, Y, 185, 380, 150, 110) || inR(X, Y, 505, 380, 110, 110)) v = t.win2;
      readout.textContent = v.toFixed(1) + ' °C';
    }
    stage.addEventListener('pointermove', function (e) {
      user = true; var r = stage.getBoundingClientRect();
      lens(clamp((e.clientX - r.left) / r.width), clamp((e.clientY - r.top) / r.height));
    });
    stage.addEventListener('pointerdown', function (e) { try { stage.setPointerCapture(e.pointerId); } catch (x) {} });
    stage.addEventListener('pointerleave', function () { user = false; });
    document.querySelectorAll('[data-th]').forEach(function (b) {
      b.addEventListener('click', function () {
        state = b.dataset.th; paint(); lens(lx, ly);
        document.querySelectorAll('[data-th]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      });
    });
    paint(); lens(lx, ly);
    if (!reduce) (function wander(t) {
      if (!user) lens(.5 + .26 * Math.sin(t / 1900), .52 + .2 * Math.sin(t / 1300));
      requestAnimationFrame(wander);
    })(0);
  })();

  /* ---------- plaster structure and colour ---------- */
  var tile = q('[data-tile]');
  if (tile) (function () {
    var S = { fine: ['.22', 3, 2.2], mid: ['.09', 3, 3], coarse: ['.045', 4, 4.2], rillen: ['.05 .2', 2, 3.2], smooth: ['.012', 2, .9] };
    var sec = tile.closest('section'), sun = q('#pk-sun'), tileUser = false;
    function pressed(sel) { return q(sel + '[aria-pressed=true]', sec); }
    function apply() {
      var s = pressed('[data-s]'), c = pressed('[data-c]'), v = S[s.dataset.s];
      q('#pk-noise').setAttribute('baseFrequency', v[0]); q('#pk-noise').setAttribute('numOctaves', v[1]);
      q('#pk-light').setAttribute('surfaceScale', v[2]);
      q('#pk-fill').style.fill = c.dataset.c; q('.pk-house .wall', sec).style.fill = c.dataset.c;
      q('.pk-lbl', sec).textContent = s.textContent + ' · ' + c.title; q('.pk-name', sec).textContent = c.title;
    }
    sec.querySelectorAll('[data-s],[data-c]').forEach(function (b) {
      b.addEventListener('click', function () {
        var attr = b.hasAttribute('data-s') ? '[data-s]' : '[data-c]';
        sec.querySelectorAll(attr).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); apply();
      });
    });
    tile.addEventListener('pointermove', function (e) {
      tileUser = true; var r = tile.getBoundingClientRect();
      var dx = (e.clientX - r.left) / r.width - .5, dy = (e.clientY - r.top) / r.height - .5;
      sun.setAttribute('azimuth', ((Math.atan2(dy, dx) * 180 / Math.PI + 360) % 360).toFixed(1));
      sun.setAttribute('elevation', (18 + 52 * (1 - Math.min(1, Math.hypot(dx, dy) * 2))).toFixed(1));
    });
    tile.addEventListener('pointerleave', function () { tileUser = false; });
    if (!reduce) (function sweep(t) {
      if (!tileUser) { sun.setAttribute('azimuth', (200 + 50 * Math.sin(t / 2500)).toFixed(1)); sun.setAttribute('elevation', 38); }
      requestAnimationFrame(sweep);
    })(0);
    apply();
  })();

  /* ---------- Zurich to Belgrade map ---------- */
  var route = q('[data-route]');
  if (route) (function () {
    function proj(lat, lon) { return [60 + (lon - 5) * Math.cos(46 * Math.PI / 180) * 70, 40 + (48.6 - lat) * 70]; }
    var gh = '', lat, lon, a, b;
    for (lat = 43; lat <= 48; lat++) { a = proj(lat, 4.5); b = proj(lat, 22.5); gh += '<path d="M' + a[0] + ' ' + a[1] + 'H' + b[0] + '"/><text x="' + (a[0] + 4) + '" y="' + (a[1] - 5) + '" stroke="none">' + lat + '°N</text>'; }
    for (lon = 6; lon <= 22; lon += 2) { a = proj(48.6, lon); b = proj(42.6, lon); gh += '<path d="M' + a[0] + ' ' + a[1] + 'V' + b[1] + '"/><text x="' + (a[0] + 4) + '" y="' + (b[1] - 6) + '" stroke="none">' + lon + '°E</text>'; }
    q('.rt-grid', route).innerHTML = gh;
    var cities = [[47.52, 8.54], [47.40, 8.62], [47.36, 8.44], [47.29, 8.61], [47.26, 8.85], [47.23, 8.82]];
    var bg = proj(44.82, 20.46), zh = proj(47.37, 8.6), d = route.dataset, serif = 'font-family="Iowan Old Style,Palatino,Georgia,serif" font-size="26"', sans = 'font-family="Segoe UI,system-ui,sans-serif" font-size="13" fill="#9a9ca4"';
    var ch = cities.map(function (c) { var p = proj(c[0], c[1]); return '<g class="rt-city" style="opacity:0"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="#fff"/></g>'; }).join('');
    ch += '<circle cx="' + zh[0] + '" cy="' + zh[1] + '" r="46" fill="url(#rt-glow)"/>' +
      '<text x="' + (zh[0] - 18) + '" y="' + (zh[1] - 52) + '" fill="#fff" ' + serif + ' text-anchor="end">' + d.ch + '</text>' +
      '<text x="' + (zh[0] - 18) + '" y="' + (zh[1] - 32) + '" ' + sans + ' text-anchor="end">' + d.chSub + '</text>' +
      '<g class="rt-bg" style="opacity:0;transition:opacity .6s"><circle cx="' + bg[0] + '" cy="' + bg[1] + '" r="60" fill="url(#rt-glow)"/><circle cx="' + bg[0] + '" cy="' + bg[1] + '" r="8" fill="#c8102e" stroke="#fff" stroke-width="3"/>' +
      '<text x="' + (bg[0] + 18) + '" y="' + (bg[1] + 44) + '" fill="#fff" ' + serif + '>' + d.bg + '</text>' +
      '<text x="' + (bg[0] + 18) + '" y="' + (bg[1] + 64) + '" ' + sans + '>' + d.bgSub + '</text></g>';
    q('.rt-cities', route).innerHTML = ch;
    q('.rt-rings', route).innerHTML = [zh, bg].map(function (p) { return '<circle class="rt-ring" cx="' + p[0] + '" cy="' + p[1] + '" r="14"/><circle class="rt-ring r2" cx="' + p[0] + '" cy="' + p[1] + '" r="14"/>'; }).join('');
    var path = q('.rt-line', route);
    path.setAttribute('d', 'M' + zh[0] + ' ' + zh[1] + 'Q' + (zh[0] + bg[0]) / 2 + ' ' + (Math.min(zh[1], bg[1]) - 80) + ' ' + bg[0] + ' ' + bg[1]);
    var len = path.getTotalLength(); path.style.setProperty('--len', len);
    var dot = q('.rt-dot', route), pulse = q('.rt-pulse', route), bgCity = q('.rt-bg', route);
    var nums = route.querySelectorAll('[data-rt]'), cityEls = route.querySelectorAll('.rt-city circle'), playing = false, t0 = 0;
    function at(k) { return path.getPointAtLength(len * clamp(k)); }
    // plays by itself when the map comes into view, and again when you come back
    new IntersectionObserver(function (en) {
      if (en[0].isIntersecting && !playing) { playing = true; t0 = performance.now(); route.classList.remove('live'); }
      if (!en[0].isIntersecting) playing = false;
    }, { threshold: .35 }).observe(q('svg', route));
    (function loop(now) {
      requestAnimationFrame(loop);
      if (!playing) return;
      var e = reduce ? 99 : (now - t0) / 1000;
      cityEls.forEach(function (c, i) {
        var k = clamp((e - i * .12) / .5), back = k === 0 ? 0 : 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
        c.setAttribute('r', 4.5 * back); c.parentNode.style.opacity = k > 0 ? 1 : 0;
      });
      var dd = ease(clamp((e - .8) / 2));
      path.style.setProperty('--d', dd);
      var pt = at(dd); dot.setAttribute('cx', pt.x); dot.setAttribute('cy', pt.y);
      dot.style.opacity = dd > 0 && dd < 1 ? 1 : 0;
      bgCity.style.opacity = dd >= 1 ? 1 : 0;
      if (dd >= 1 && !reduce) route.classList.add('live');
      nums.forEach(function (n) { n.textContent = Math.round(+n.dataset.rt * ease(clamp((e - .4) / 2))); });
      if (e > 3 && !reduce) {
        var k = ((e - 3) % 2.6) / 2.6, pp = at(ease(k));
        pulse.setAttribute('cx', pp.x); pulse.setAttribute('cy', pp.y); pulse.style.opacity = Math.sin(k * Math.PI);
      } else pulse.style.opacity = 0;
    })(0);
  })();
})();

// four promises: cards rise in and icons draw themselves when they come into view
(function () {
  var sec = document.querySelector('.pr-sec');
  if (!sec || !('IntersectionObserver' in window) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  if (sec.getBoundingClientRect().top < innerHeight * .85) return; // already on screen: just show it
  sec.classList.add('wait');
  var o = new IntersectionObserver(function (en) {
    if (!en[0].isIntersecting) return; o.disconnect();
    sec.classList.add('go'); requestAnimationFrame(function () { sec.classList.remove('wait'); });
  }, { threshold: .3 });
  o.observe(sec);
})();

// animated openings on the inner pages: play once after the page opens
(function () {
  var hero = document.querySelector('.ph'); if (!hero) return;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mail = hero.querySelector('.ph-mail');
  if (mail) {
    var path = mail.querySelector('#phm-path'), plane = mail.querySelector('#phm-plane'), L = path.getTotalLength();
    path.style.setProperty('--len', L);
  }
  function flyMail() {
    if (!mail) return;
    if (reduce) { var e = path.getPointAtLength(L); plane.setAttribute('transform', 'translate(' + e.x + ' ' + e.y + ') scale(0)'); mail.classList.add('lit'); return; }
    var t0 = null, D = 1700;
    path.style.transition = 'stroke-dashoffset ' + D + 'ms cubic-bezier(.5,0,.3,1)'; path.style.strokeDashoffset = 0;
    function step(t) {
      if (t0 === null) t0 = t;
      var k = Math.min(1, (t - t0) / D), e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      var a = path.getPointAtLength(e * L), b = path.getPointAtLength(Math.min(L, e * L + 1));
      var ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI + 20, sc = k > .9 ? (1 - k) * 10 : 1;
      plane.setAttribute('transform', 'translate(' + a.x + ' ' + a.y + ') rotate(' + ang + ') scale(' + sc + ')');
      if (k < 1) requestAnimationFrame(step); else mail.classList.add('lit');
    }
    requestAnimationFrame(step);
  }
  function go() { hero.classList.add('go'); setTimeout(flyMail, 500); }
  // start when the block comes into view (it now sits below the photo opening)
  function start() {
    if (!('IntersectionObserver' in window)) return go();
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { io.disconnect(); go(); } }, { threshold: .25 });
    io.observe(hero);
  }
  setTimeout(start, document.documentElement.classList.contains('pt-in') ? 380 : 60);
})();

// references accordion: hover or focus opens a strip; on touch the first tap opens it
(function () {
  document.querySelectorAll('[data-acc]').forEach(function (box) {
    var items = box.querySelectorAll('a');
    function open(a) { items.forEach(function (x) { x.classList.toggle('on', x === a); }); }
    items.forEach(function (a) {
      a.addEventListener('mouseenter', function () { open(a); });
      a.addEventListener('focus', function () { open(a); });
      a.addEventListener('click', function (e) { if (!a.classList.contains('on')) { e.preventDefault(); open(a); } });
    });
  });
})();

// home opening: photo drifts on scroll, header turns solid after the photo
(function () {
  var gh = document.querySelector('[data-gh]'); if (!gh) return;
  var head = document.querySelector('header.site'), bg = gh.querySelector('.gh-bg'), inner = gh.querySelector('.gh-in');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, ticking = false;
  function frame() {
    ticking = false;
    var y = scrollY, h = gh.offsetHeight;
    head.classList.toggle('solid', y > h - 90);
    if (reduce || y > h) return;
    bg.style.transform = 'translateY(' + (y * .27) + 'px)';
    inner.style.transform = 'translateY(' + (y * .12) + 'px)';
    inner.style.opacity = Math.max(.15, 1 - y / (h * .75));
  }
  addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  frame();
})();

// facade anatomy: plays by itself in view; click a layer in the list to see it
(function () {
  var el = document.querySelector('[data-layers]'); if (!el) return;
  var n = +el.getAttribute('data-layers'), layers = el.querySelectorAll('.layer'), items = el.querySelectorAll('.layer-list li');
  function render(p) {
    var e = Math.min(1, p / .2), k = p < .2 ? -1 : Math.min(n - 1, Math.floor((p - .2) / .8 * n));
    el.style.setProperty('--e', e.toFixed(3));
    layers.forEach(function (l, i) { l.classList.toggle('on', i === k); });
    items.forEach(function (li, i) { li.classList.toggle('on', i === k || (k < 0 && i === 0)); li.classList.toggle('done', i < k); });
  }
  var player = SFPlay(el, 2200 * n + 1500, render, 5000);
  items.forEach(function (li, i) {
    li.style.cursor = 'pointer'; li.setAttribute('tabindex', '0');
    function jump() { player.jump(.2 + (i + .05) / n * .8); }
    li.addEventListener('click', jump);
    li.addEventListener('keydown', function (ev) { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); jump(); } });
  });
})();
