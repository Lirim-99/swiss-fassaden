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
    location.href = 'mailto:' + f.dataset.to + '?subject=' + encodeURIComponent(f.dataset.subject + ' – ' + (d.get('name') || '')) + '&body=' + encodeURIComponent(lines.join('\n'));
  });
})();
