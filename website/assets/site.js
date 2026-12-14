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

  // lightbox
  var links = Array.prototype.slice.call(document.querySelectorAll('.gallery a'));
  if (links.length) {
    var lb = document.createElement('div'); lb.className = 'lb';
    lb.innerHTML = '<img alt=""><button class="x" aria-label="Close">×</button><button class="p" aria-label="Prev">‹</button><button class="n" aria-label="Next">›</button><div class="c"></div>';
    document.body.appendChild(lb);
    var img = lb.querySelector('img'), cap = lb.querySelector('.c'), i = 0;
    var show = function (k) { i = (k + links.length) % links.length; img.src = links[i].href; img.alt = links[i].querySelector('img').alt; cap.textContent = (i + 1) + ' / ' + links.length; lb.classList.add('open'); };
    var close = function () { lb.classList.remove('open'); };
    links.forEach(function (a, k) { a.addEventListener('click', function (e) { e.preventDefault(); show(k); }); });
    lb.querySelector('.x').onclick = close;
    lb.querySelector('.p').onclick = function () { show(i - 1); };
    lb.querySelector('.n').onclick = function () { show(i + 1); };
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') close(); if (e.key === 'ArrowLeft') show(i - 1); if (e.key === 'ArrowRight') show(i + 1);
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
  var els = [].slice.call(document.querySelectorAll('[data-scroll]'));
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
