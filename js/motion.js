/* ============================================================
   نظامك · motion layer
   Additive and defensive: if anything here fails, the page stays usable.
   No libraries, transforms/opacity only, and it steps aside entirely
   when the visitor prefers reduced motion.
   ============================================================ */
(function () {
  'use strict';
  if (!document.body) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }

  /* ---------------- scroll progress + header ---------------- */
  function scrollChrome() {
    var bar = document.createElement('div');
    bar.className = 'nz-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    var header = $('.header');
    var last = window.scrollY, ticking = false;

    function update() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(window.scrollY / h, 1) : 0;
      bar.style.transform = 'scaleX(' + p + ')';
      if (header) {
        var y = window.scrollY;
        if (y > 140 && y > last + 4) header.classList.add('nz-hide');
        else if (y < last - 4 || y < 140) header.classList.remove('nz-hide');
      }
      last = window.scrollY;
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------------- reveals ---------------- */
  var rvIO = null;
  var rvSeen = 0;

  function markReveal(el, i, mode) {
    if (el.hasAttribute('data-rv')) return;
    el.setAttribute('data-rv', mode || 'up');
    if (i) el.style.setProperty('--rv-i', String(i));
    if (rvIO) rvIO.observe(el);
    else el.classList.add('in');
  }

  function scanReveals(root) {
    root = root || document;
    // section headings first, then their children, so a section never pops as one block
    $$('.section .head', root).forEach(function (head) {
      if (!head.hasAttribute('data-rv')) {
        markReveal(head, 0);
        $$(':scope > *', head).forEach(function (child, i) { markReveal(child, i + 1); });
      }
    });
    // grids: stagger their children
    $$('.services-grid, .why-grid, .ideas-grid, .process-grid, .demo-grid, .book-sec .steps, .benefits, .trust-grid, .faq-list', root).forEach(function (grid) {
      $$(':scope > *', grid).forEach(function (child, i) { markReveal(child, Math.min(i, 6)); });
    });
    // standalone blocks
    $$('.hero-visual, .demo-window, .chip-cloud, .custom-grid, .ind-tabs, .ind-panel, .footer-grid > *', root).forEach(function (el) { markReveal(el, 0); });
  }

  function initReveals() {
    if (!('IntersectionObserver' in window)) {
      $$('[data-rv]').forEach(function (el) { el.classList.add('in'); });
      return;
    }
    rvIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        rvIO.unobserve(en.target);
        rvSeen++;
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    scanReveals(document);

    // anything the site scripts render later gets the same treatment
    var pending = null;
    var mo = new MutationObserver(function (muts) {
      var relevant = muts.some(function (m) { return m.addedNodes && m.addedNodes.length; });
      if (!relevant) return;
      clearTimeout(pending);
      pending = setTimeout(function () { scanReveals(document); }, 180);
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  /* ---------------- hero: light + parallax ---------------- */
  function initHero() {
    var hero = $('.hero');
    if (!hero) return;
    var light = document.createElement('div');
    light.className = 'nz-light';
    light.setAttribute('aria-hidden', 'true');
    hero.appendChild(light);

    var visual = $('.hero-visual', hero);
    var g1 = $('.glow-1', hero), g2 = $('.glow-2', hero);
    var raf = null, tx = 0, ty = 0;

    function apply() {
      raf = null;
      hero.style.setProperty('--mx', (50 + tx * 26) + '%');
      hero.style.setProperty('--my', (28 + ty * 22) + '%');
      if (visual && fine) visual.style.transform = 'translate3d(' + (tx * -10) + 'px,' + (ty * -8) + 'px,0)';
      if (g1) g1.style.transform = 'translate3d(' + (tx * 26) + 'px,' + (ty * 20) + 'px,0)';
      if (g2) g2.style.transform = 'translate3d(' + (tx * -18) + 'px,' + (ty * -14) + 'px,0)';
    }

    hero.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      hero.classList.add('nz-pointer');
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });

    hero.addEventListener('pointerleave', function () {
      hero.classList.remove('nz-pointer');
      tx = ty = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
  }

  /* ---------------- dashboard sparkline ---------------- */
  function initSpark() {
    var dash = $('.dashboard');
    if (!dash || $('.nz-spark', dash)) return;
    var box = document.createElement('div');
    box.className = 'nz-spark';
    box.innerHTML =
      '<svg viewBox="0 0 240 56" preserveAspectRatio="none" aria-hidden="true">' +
        '<defs><linearGradient id="nzGrad" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#59a8ff" stop-opacity=".55"/>' +
          '<stop offset="100%" stop-color="#59a8ff" stop-opacity="0"/>' +
        '</linearGradient></defs>' +
        '<path class="nz-area" d="M0,44 L30,38 L60,41 L90,28 L120,31 L150,20 L180,24 L210,12 L240,16 L240,56 L0,56 Z"/>' +
        '<path class="nz-line" d="M0,44 L30,38 L60,41 L90,28 L120,31 L150,20 L180,24 L210,12 L240,16"/>' +
        '<circle class="nz-dot" cx="240" cy="16" r="3.2"/>' +
      '</svg>';
    dash.appendChild(box);
  }

  /* ---------------- cards: cursor light + tilt ---------------- */
  function initCards() {
    var sel = '.svc-card, .benefit, .demo-card, .step, .idea-chip, .why-card';
    var raf = null;
    document.addEventListener('pointermove', function (e) {
      var card = e.target.closest ? e.target.closest(sel) : null;
      if (!card || e.pointerType === 'touch') return;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = null;
        var r = card.getBoundingClientRect();
        var px = ((e.clientX - r.left) / r.width) * 100;
        var py = ((e.clientY - r.top) / r.height) * 100;
        card.style.setProperty('--px', px + '%');
        card.style.setProperty('--py', py + '%');
        if (fine) {
          card.classList.add('nz-tilt');
          card.style.setProperty('--ty', ((px - 50) / 50 * 3.2).toFixed(2) + 'deg');
          card.style.setProperty('--tx', ((50 - py) / 50 * 2.4).toFixed(2) + 'deg');
        }
      });
    }, { passive: true });

    document.addEventListener('pointerout', function (e) {
      var card = e.target.closest ? e.target.closest(sel) : null;
      if (!card) return;
      card.classList.remove('nz-tilt');
      card.style.setProperty('--tx', '0deg');
      card.style.setProperty('--ty', '0deg');
    }, { passive: true });
  }

  /* ---------------- the live booking card ---------------- */
  function initLiveBooking() {
    if ($('.live-book')) return;
    var steps = $('.steps');
    var host = steps ? (steps.parentNode || null) : $('.book-sec .container');
    if (!host) return;

    var wrap = document.createElement('div');
    wrap.className = 'live-book';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML =
      '<div class="lb-top"><span class="d"></span> حجز جديد · عيادة أسنان<span class="t">الآن</span></div>' +
      '<div class="lb-body">' +
        '<div class="lb-step on" data-s="0">' +
          '<div class="lb-label">الخطوة ١</div>' +
          '<div class="lb-title">العميل يختار الخدمة</div>' +
          '<div class="lb-chips"><span class="lb-chip">كشف وتشخيص · 300 ج</span><span class="lb-chip sel">تنظيف وتلميع · 500 ج</span><span class="lb-chip">حشو تجميلي · 700 ج</span></div>' +
        '</div>' +
        '<div class="lb-step" data-s="1">' +
          '<div class="lb-label">الخطوة ٢</div>' +
          '<div class="lb-title">ويختار الميعاد الفاضي</div>' +
          '<div class="lb-chips"><span class="lb-chip">٣:٠٠ م</span><span class="lb-chip sel">٤:٣٠ م</span><span class="lb-chip">٦:٠٠ م</span><span class="lb-chip">٧:١٥ م</span></div>' +
        '</div>' +
        '<div class="lb-step" data-s="2">' +
          '<div class="lb-done">' +
            '<div class="tick"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" width="22" height="22"><path d="M5 12.5l4.5 4.5L19 7"/></svg></div>' +
            '<div class="lb-title" style="margin-top:10px">الحجز وصل للوحة الإدارة</div>' +
            '<div class="lb-code">BK-2041</div>' +
            '<p class="lb-note">رقم الحجز يبعته العميل للمكان على واتساب بضغطة.</p>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="lb-dots"><i class="on"></i><i></i><i></i></div>';

    if (steps && steps.parentNode) steps.parentNode.insertBefore(wrap, steps);
    else host.appendChild(wrap);

    if (reduce) { // static: show the outcome
      $$('.lb-step', wrap).forEach(function (s, i) { s.classList.toggle('on', i === 2); });
      $$('.lb-dots i', wrap).forEach(function (d, i) { d.classList.toggle('on', i === 2); });
      return;
    }

    var idx = 0, timer = null, visible = false;
    var panels = $$('.lb-step', wrap), dots = $$('.lb-dots i', wrap);

    function show(n) {
      idx = n % panels.length;
      panels.forEach(function (p, i) { p.classList.toggle('on', i === idx); });
      dots.forEach(function (d, i) { d.classList.toggle('on', i === idx); });
    }
    function tick() { show(idx + 1); }
    function start() { if (!timer) timer = setInterval(tick, 2600); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        visible = en[0].isIntersecting;
        if (visible) start(); else stop();
      }, { threshold: 0.25 }).observe(wrap);
    } else { start(); }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop(); else if (visible) start();
    });
  }

  /* ---------------- mobile sticky dock ---------------- */
  function initDock() {
    if ($('.nz-dock')) return;
    var dock = document.createElement('div');
    dock.className = 'nz-dock';
    dock.innerHTML = '<a class="p" href="#contact">اطلب نظامك</a><a class="g" href="https://wa.me/201000889309" target="_blank" rel="noopener">واتساب</a>';
    document.body.appendChild(dock);

    var on = false;
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      var nearEnd = (document.documentElement.scrollHeight - (y + window.innerHeight)) < 420;
      var should = y > 520 && !nearEnd;
      if (should !== on) { on = should; dock.classList.toggle('on', on); }
    }, { passive: true });
  }

  /* ---------------- boot ---------------- */
  function boot() {
    try { if (!reduce) scrollChrome(); } catch (e) {}
    try { initReveals(); } catch (e) { $$('[data-rv]').forEach(function (el) { el.classList.add('in'); }); }
    if (reduce) return;
    try { initHero(); } catch (e) {}
    try { initSpark(); } catch (e) {}
    try { initCards(); } catch (e) {}
    try { initLiveBooking(); } catch (e) {}
    try { initDock(); } catch (e) {}
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
