/* ==========================================================================
   lyvork — interactions
   Libraries (optional, loaded from CDN): Bootstrap 5, GSAP + ScrollTrigger + Flip,
   Lenis, Swiper. Every feature degrades gracefully if a library is missing or
   the visitor prefers reduced motion.
   ========================================================================== */
(window.LYVORK_READY || Promise.resolve()).then(() => {
  'use strict';

  /* ---------- Config: built from the website content ----------
     Values come from window.LYVORK_CONTENT (assets/js/site-content.js defaults
     + changes saved in the admin editor). Edit them in admin/config.html. */
  let C, WA_NUMBER, EMAIL, BRAND, SERVICES, PRICING, FEATURES, PLANS, PRICE_RULES;
  const PREVIEW = document.documentElement.classList.contains('is-preview');

  function loadConfig() {
    const LC = window.LyvorkContent;
    C = window.LYVORK_CONTENT;
    const n = (v, d = 0) => (Number.isFinite(Number(v)) ? Number(v) : d);
    WA_NUMBER = LC.waNumber();
    EMAIL = C.contact.email;
    BRAND = C.brand.name;
    SERVICES = {};
    const icons = { business: 'bi-window-sidebar', store: 'bi-bag-check', redesign: 'bi-magic', maintenance: 'bi-shield-check', custom: 'bi-cpu' };
    LC.keys.forEach(k => {
      const s = C.services.items[k] || {};
      SERVICES[k] = {
        icon: icons[k], title: LC.fill(s.title), tagline: LC.fill(s.tagline), desc: LC.fill(s.desc),
        features: (s.features || []).filter(Boolean).map(LC.fill), benefit: LC.fill(s.benefit),
        example: { name: LC.fill(s.exampleName), result: LC.fill(s.exampleResult) },
        price: LC.servicePrice(k), time: LC.fill(s.time)
      };
    });
    PRICING = {};
    LC.keys.forEach(k => {
      const p = C.pricing.services[k] || {};
      PRICING[k] = k === 'maintenance'
        ? { label: LC.fill(p.label), monthly: true }
        : { label: LC.fill(p.label), base: n(p.base), included: Math.max(0, Math.round(n(p.included))), perUnit: n(p.perUnit), unit: String(p.unit || 'pages') };
    });
    FEATURES = {};
    (C.pricing.features || []).forEach(f => { FEATURES[f.key] = [LC.fill(f.name), n(f.price)]; });
    PLANS = {};
    (C.pricing.plans || []).forEach((p, i) => { PLANS[p.key || 'plan' + i] = [LC.fill(p.lineName || p.name), n(p.price)]; });
    PRICE_RULES = {
      express: n(C.pricing.expressPct, 25) / 100,
      range: n(C.pricing.rangePct, 15) / 100,
      round: Math.max(1, n(C.pricing.roundTo, 500)),
      productsLine: LC.fill(C.pricing.productsLineLabel || 'Larger product catalogue')
    };
  }
  loadConfig();

  /* ---------- Helpers ---------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGSAP = typeof window.gsap !== 'undefined';
  const hasST = hasGSAP && typeof window.ScrollTrigger !== 'undefined';
  const hasFlip = hasGSAP && typeof window.Flip !== 'undefined';
  const animate = hasGSAP && hasST && !reduced;
  if (hasST) gsap.registerPlugin(ScrollTrigger);
  if (hasFlip) gsap.registerPlugin(Flip);

  const inr = n => '₹' + Math.round(n).toLocaleString('en-IN');
  const roundTo = n => Math.round(n / PRICE_RULES.round) * PRICE_RULES.round;
  const waLink = text => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

  /* ---------- Theme ---------- */
  const metaTheme = $('meta[name="theme-color"]');
  const syncMeta = () => metaTheme && metaTheme.setAttribute('content', root.getAttribute('data-bs-theme') === 'light' ? '#F7F8FD' : '#070915');
  syncMeta();
  $('#themeToggle')?.addEventListener('click', () => {
    const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-bs-theme', next);
    try { localStorage.setItem('lw-theme', next); } catch (e) { /* private mode */ }
    syncMeta();
  });

  /* ---------- Smooth scrolling (Lenis) ---------- */
  let lenis = null;
  if (!reduced && !PREVIEW && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    if (hasST) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(t => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  function scrollToTarget(hash) {
    const el = hash === '#top' ? null : $(hash);
    if (hash !== '#top' && !el) return;
    if (lenis) { lenis.start(); lenis.scrollTo(el || 0, { duration: 1.4 }); }
    else if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
    else window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }

  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const hash = a.getAttribute('href');
    if (hash === '#') { e.preventDefault(); return; }
    if (a.dataset.openService) { e.preventDefault(); openService(a.dataset.openService); return; }
    if (hash !== '#top' && !$(hash)) return;
    e.preventDefault();
    const oc = a.closest('.offcanvas');
    const inst = oc && window.bootstrap ? bootstrap.Offcanvas.getInstance(oc) : null;
    if (inst) {
      oc.addEventListener('hidden.bs.offcanvas', () => scrollToTarget(hash), { once: true });
      inst.hide();
    } else {
      scrollToTarget(hash);
    }
    if (hash === '#main') $('#main')?.focus?.();
  });

  // Pause smooth scroll while overlays are open
  ['show.bs.modal', 'show.bs.offcanvas'].forEach(ev => document.addEventListener(ev, () => lenis && lenis.stop()));
  ['hidden.bs.modal', 'hidden.bs.offcanvas'].forEach(ev => document.addEventListener(ev, () => lenis && lenis.start()));

  /* ---------- Scroll UI: navbar, progress bar, back-to-top ---------- */
  const nav = $('#nav'), bar = $('#scrollBar'), toTop = $('#toTop'), ring = $('#toTopRing');
  const RING_LEN = 131.95;
  let lastY = window.scrollY, ticking = false;
  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, y / max) : 0;
    bar.style.transform = `scaleX(${p})`;
    ring.style.strokeDashoffset = RING_LEN * (1 - p);
    nav.classList.toggle('scrolled', y > 20);
    if (y > 500 && y > lastY + 4) nav.classList.add('nav-hidden');
    else if (y < lastY - 4 || y <= 500) nav.classList.remove('nav-hidden');
    toTop.classList.toggle('show', y > 700);
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(onScroll); ticking = true; } }, { passive: true });
  onScroll();
  nav.addEventListener('focusin', () => nav.classList.remove('nav-hidden'));
  toTop.addEventListener('click', () => scrollToTarget('#top'));

  // Highlight the current section in the nav
  const navLinks = $$('.nav-links a');
  const watched = [$('#top'), ...navLinks.map(a => $(a.getAttribute('href')))].filter(Boolean);
  const sectionIO = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  watched.forEach(s => sectionIO.observe(s));

  /* ---------- Preloader + hero intro ---------- */
  function heroIntro() {
    if (!animate) return;
    gsap.timeline({ defaults: { ease: 'power4.out' } })
      .from('.hero-title .line > span', { yPercent: 110, duration: 1.1, stagger: 0.12 })
      .from('[data-hero]', { y: 24, opacity: 0, duration: 0.9, stagger: 0.08 }, '-=0.75')
      .from('.hero-visual', { y: 70, opacity: 0, rotationX: 10, duration: 1.3 }, '-=1.1')
      .from('.mb-piece', { scaleX: 0, opacity: 0, transformOrigin: '0% 50%', duration: 0.6, stagger: 0.05, ease: 'power3.out' }, '-=0.8')
      .from('.float-chip', { scale: 0.6, opacity: 0, duration: 0.7, stagger: 0.15, ease: 'back.out(1.8)' }, '-=0.6')
      .from('.chip-speed .ring-fg', { strokeDashoffset: 113.1, duration: 1.2, ease: 'power2.out' }, '-=0.5');

    // Hero copy drifts up and fades as you scroll away
    gsap.to('.hero-copy', {
      y: -80, opacity: 0.15, ease: 'none',
      scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
    });
  }

  function runPreloader() {
    const pl = $('#preloader');
    // Inside the admin editor's live preview: no preloader
    if (PREVIEW) { pl && pl.remove(); heroIntro(); return; }
    // Arriving through the admin portal: no preloader, start the hero as the portal opens
    if (document.documentElement.classList.contains('portal-in')) {
      pl && pl.remove();
      setTimeout(heroIntro, 450);
      return;
    }
    if (!pl) { heroIntro(); return; }
    if (!animate) { pl.remove(); return; }
    lenis && lenis.stop();

    const paths = [$('.pl-l', pl), $('.pl-line', pl)];
    paths.forEach(p => { const len = p.getTotalLength(); gsap.set(p, { strokeDasharray: len, strokeDashoffset: len }); });
    gsap.set('.pl-dot', { scale: 0, transformOrigin: '50% 50%' });
    gsap.set('.pl-bg', { scale: 0.6, opacity: 0, transformOrigin: '50% 50%' });
    gsap.set('.pl-word', { y: 20, opacity: 0 });

    const loaded = new Promise(res => {
      if (document.readyState === 'complete') res();
      else window.addEventListener('load', res, { once: true });
      setTimeout(res, 2500); // never wait longer than this
    });

    gsap.timeline({
      onComplete: () => loaded.then(() => {
        heroIntro();
        gsap.to(pl, {
          yPercent: -100, duration: 0.9, ease: 'power4.inOut',
          onComplete: () => { pl.remove(); lenis && lenis.start(); ScrollTrigger.refresh(); }
        });
      })
    })
      .to('.pl-bg', { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.6)' })
      .to(paths[0], { strokeDashoffset: 0, duration: 0.6, ease: 'power2.inOut' }, '-=0.1')
      .to(paths[1], { strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut' }, '-=0.3')
      .to('.pl-dot', { scale: 1, duration: 0.4, stagger: 0.06, ease: 'back.out(2.5)' }, '-=0.35')
      .to('.pl-word', { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, '-=0.3');
  }

  /* ---------- Typing effect ---------- */
  function typing() {
    const el = $('#typed');
    if (!el || reduced) return;
    const words = (C.hero.typedWords || []).map(w => String(w).trim()).filter(Boolean);
    if (!words.length) { el.textContent = ''; return; }
    el.textContent = words[0];
    let wi = 0, ci = words[0].length, deleting = true;
    const tick = () => {
      const word = words[wi];
      if (deleting) {
        ci--;
        el.textContent = word.slice(0, ci);
        if (ci <= 0) { deleting = false; wi = (wi + 1) % words.length; return setTimeout(tick, 320); }
        return setTimeout(tick, 32);
      }
      const next = words[wi];
      ci++;
      el.textContent = next.slice(0, ci);
      if (ci >= next.length) { deleting = true; return setTimeout(tick, 2000); }
      setTimeout(tick, 70);
    };
    setTimeout(tick, 3600);
  }

  /* ---------- Hero network canvas (inspired by the logo's connected dots) ---------- */
  function heroNetwork() {
    const canvas = $('#heroCanvas');
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext('2d');
    const hero = canvas.parentElement;
    const LINK = 130, MOUSE = 180;
    let w = 0, h = 0, pts = [], running = true, raf = 0;
    const mouse = { x: -9999, y: -9999 };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nw = hero.clientWidth, nh = hero.clientHeight;
      const regenerate = nw !== w;
      w = nw; h = nh;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (regenerate || !pts.length) {
        const n = Math.min(90, Math.max(24, Math.floor((w * h) / 16000)));
        pts = Array.from({ length: n }, () => ({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.6 + 0.7
        }));
      }
    }
    const rgbAt = x => {
      const t = Math.max(0, Math.min(1, x / w));
      return `${Math.round(91 - 61 * t)},${Math.round(69 + 118 * t)},${Math.round(245 - 13 * t)}`;
    };

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const light = root.getAttribute('data-bs-theme') === 'light';
      const lineA = light ? 0.2 : 0.26;
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!reduced) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        const c = rgbAt(p.x);
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            ctx.strokeStyle = `rgba(${c},${(1 - Math.sqrt(d2) / LINK) * lineA})`;
            ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        const md = Math.hypot(mouse.x - p.x, mouse.y - p.y);
        if (md < MOUSE) {
          if (!reduced) { p.x += (mouse.x - p.x) * 0.003; p.y += (mouse.y - p.y) * 0.003; }
          ctx.strokeStyle = `rgba(${c},${(1 - md / MOUSE) * 0.55})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${c},${light ? 0.65 : 0.85})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      if (running && !reduced) raf = requestAnimationFrame(draw);
    }

    resize(); draw();
    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { resize(); if (reduced) draw(); }, 200); });
    if (finePointer) {
      hero.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
      hero.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
    }
    const setRunning = on => {
      if (reduced) return;
      if (on && !running) { running = true; raf = requestAnimationFrame(draw); }
      else if (!on && running) { running = false; cancelAnimationFrame(raf); }
    };
    let heroVisible = true;
    new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; setRunning(heroVisible && !document.hidden); }).observe(hero);
    document.addEventListener('visibilitychange', () => setRunning(heroVisible && !document.hidden));
  }

  /* ---------- Hero mouse parallax ---------- */
  function heroParallax() {
    if (!animate || !finePointer) return;
    const layers = $$('#heroVisual [data-depth]').map(el => ({
      d: parseFloat(el.dataset.depth) || 1,
      x: gsap.quickTo(el, 'x', { duration: 0.9, ease: 'power3' }),
      y: gsap.quickTo(el, 'y', { duration: 0.9, ease: 'power3' })
    }));
    $('.hero').addEventListener('pointermove', e => {
      const cx = e.clientX / window.innerWidth - 0.5, cy = e.clientY / window.innerHeight - 0.5;
      layers.forEach(l => { l.x(cx * l.d * -28); l.y(cy * l.d * -28); });
    });
  }

  /* ---------- Scroll reveal ---------- */
  function reveals() {
    if (!animate) return;
    $$('[data-reveal]').forEach(el => {
      const t = el.dataset.reveal;
      gsap.set(el, t === 'scale' ? { opacity: 0, y: 30, scale: 0.95 } : { opacity: 0, y: 44 });
    });
    ScrollTrigger.batch('[data-reveal]', {
      start: 'top 88%',
      once: true,
      onEnter: batch => gsap.to(batch, { opacity: 1, y: 0, scale: 1, duration: 1, ease: 'power3.out', stagger: 0.09, overwrite: 'auto' })
    });
  }

  /* ---------- Counters, stat bars, score rings ---------- */
  function counters() {
    $$('.counter').forEach(el => {
      const target = parseFloat(el.dataset.target) || 0;
      const suffix = el.dataset.suffix || '';
      const set = v => { el.textContent = Math.round(v) + suffix; };
      if (!animate) { set(target); return; }
      const o = { v: 0 };
      set(0);
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: () => gsap.to(o, { v: target, duration: 2.2, ease: 'power2.out', onUpdate: () => set(o.v) })
      });
    });
    if (!animate) return;
    gsap.from('.stat-bar span', { scaleX: 0, duration: 1.6, ease: 'power3.out', stagger: 0.12, scrollTrigger: { trigger: '.stats-grid', start: 'top 80%' } });
    gsap.from('.score .ring-fg', { strokeDashoffset: 113.1, duration: 1.6, ease: 'power2.out', stagger: 0.15, scrollTrigger: { trigger: '.score-rings', start: 'top 88%' } });
  }

  /* ---------- Process timeline ---------- */
  function processTimeline() {
    const tl = $('#timeline');
    if (!tl) return;
    const items = $$('.tl-item', tl);
    if (!animate) {
      $('.tl-progress', tl).style.transform = 'scaleY(1)';
      items.forEach(i => i.classList.add('active'));
      return;
    }
    gsap.to($('.tl-progress', tl), { scaleY: 1, ease: 'none', scrollTrigger: { trigger: tl, start: 'top 65%', end: 'bottom 65%', scrub: 0.5 } });
    items.forEach(it => ScrollTrigger.create({
      trigger: it, start: 'center 65%',
      onEnter: () => it.classList.add('active'),
      onLeaveBack: () => it.classList.remove('active')
    }));
  }

  /* ---------- Spotlight, tilt, magnetic buttons ---------- */
  function pointerEffects() {
    if (!finePointer) return;
    $$('.spot').forEach(el => el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));
    if (!animate) return;

    $$('.svc-card, .stat-card').forEach(el => {
      gsap.set(el, { transformPerspective: 1000 });
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3' });
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const amp = Math.min(6, 2400 / r.width);
        ry(((e.clientX - r.left) / r.width - 0.5) * amp);
        rx(-((e.clientY - r.top) / r.height - 0.5) * amp);
      });
      el.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });

    $$('[data-magnetic]').forEach(el => {
      const xT = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3' });
      const yT = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3' });
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        xT((e.clientX - r.left - r.width / 2) * 0.25);
        yT((e.clientY - r.top - r.height / 2) * 0.35);
      });
      el.addEventListener('pointerleave', () => { xT(0); yT(0); });
    });
  }

  /* ---------- Service explorer (modal) ---------- */
  const modalEl = $('#serviceModal');
  const modal = modalEl && window.bootstrap ? new bootstrap.Modal(modalEl) : null;
  let currentService = 'business';

  function openService(key) {
    const s = SERVICES[key];
    if (!s) return;
    if (!modal) { scrollToTarget('#services'); return; }
    currentService = key;
    $('#smIcon').innerHTML = `<i class="bi ${s.icon}"></i>`;
    $('#smTagline').textContent = s.tagline;
    $('#smTitle').textContent = s.title;
    $('#smDesc').textContent = s.desc;
    $('#smFeatures').innerHTML = s.features.map(f => `<li><i class="bi bi-check2"></i><span>${window.LyvorkContent.esc(f)}</span></li>`).join('');
    $('#smPrice').textContent = s.price;
    $('#smTime').textContent = s.time;
    $('#smBenefit').textContent = s.benefit;
    $('#smExName').textContent = s.example.name;
    $('#smExResult').textContent = s.example.result;
    $('#smWhatsApp').href = waLink(`Hi ${BRAND}! I'm interested in your ${s.title} service.`);
    modal.show();
  }

  $$('.svc-card').forEach(card => {
    card.addEventListener('click', () => openService(card.dataset.service));
    card.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openService(card.dataset.service); }
    });
  });

  $('#smQuoteBtn')?.addEventListener('click', () => {
    const key = currentService;
    modalEl.addEventListener('hidden.bs.modal', () => { selectQuoteService(key); scrollToTarget('#quote'); }, { once: true });
    modal.hide();
  });

  /* ---------- Portfolio filter ---------- */
  function portfolio() {
    const btns = $$('.filter-btn');
    const items = $$('.pf-item');
    btns.forEach(btn => btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      btns.forEach(b => { const on = b === btn; b.classList.toggle('active', on); b.setAttribute('aria-pressed', String(on)); });
      const match = it => f === 'all' || it.dataset.cat.split(' ').includes(f);

      if (hasFlip && animate) {
        const state = Flip.getState(items);
        items.forEach(it => it.classList.toggle('is-hidden', !match(it)));
        gsap.set(items.filter(match).map(it => $('.pf-card', it)), { opacity: 1, y: 0, scale: 1 });
        Flip.from(state, {
          duration: 0.6, ease: 'power3.inOut', absolute: true, scale: true,
          onEnter: els => gsap.fromTo(els, { opacity: 0, scale: 0.85 }, { opacity: 1, scale: 1, duration: 0.5, delay: 0.15 }),
          onLeave: els => gsap.to(els, { opacity: 0, scale: 0.85, duration: 0.35 }),
          onComplete: () => ScrollTrigger.refresh()
        });
      } else {
        items.forEach(it => it.classList.toggle('is-hidden', !match(it)));
        hasST && ScrollTrigger.refresh();
      }
    }));
  }

  /* ---------- Before / after slider ---------- */
  function beforeAfter() {
    const ba = $('#ba'), range = $('#baRange');
    if (!ba || !range) return;
    const setPos = v => ba.style.setProperty('--pos', `${v}%`);
    range.addEventListener('input', () => setPos(range.value));
    if (!animate) return;
    // A short demo sweep the first time it scrolls into view
    const o = { v: 50 };
    const update = () => { setPos(o.v); range.value = o.v; };
    let demo;
    ScrollTrigger.create({
      trigger: ba, start: 'top 65%', once: true,
      onEnter: () => {
        demo = gsap.timeline({ delay: 0.4 })
          .to(o, { v: 80, duration: 1, ease: 'power2.inOut', onUpdate: update })
          .to(o, { v: 22, duration: 1.3, ease: 'power2.inOut', onUpdate: update })
          .to(o, { v: 50, duration: 0.9, ease: 'power2.inOut', onUpdate: update });
      }
    });
    range.addEventListener('pointerdown', () => demo && demo.kill());
    range.addEventListener('keydown', () => demo && demo.kill());
  }

  /* ---------- Testimonials slider ---------- */
  function testimonials() {
    if (typeof window.Swiper === 'undefined') return;
    new Swiper('.testi-swiper', {
      slidesPerView: 1, spaceBetween: 20, loop: true, grabCursor: true, speed: 700,
      autoplay: reduced ? false : { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: true },
      pagination: { el: '.testi-pagination', clickable: true },
      navigation: { nextEl: '.testi-next', prevEl: '.testi-prev' },
      a11y: { enabled: true },
      breakpoints: { 768: { slidesPerView: 2, spaceBetween: 24 }, 1200: { slidesPerView: 3, spaceBetween: 24 } }
    });
  }

  /* ---------- Quote calculator ---------- */
  const qForm = $('#quoteForm');
  const pages = $('#pages');
  const display = { low: 0, high: 0 };

  function selectQuoteService(key) {
    const input = qForm && $(`input[name="service"][value="${key}"]`, qForm);
    if (input) { input.checked = true; calcQuote(); }
  }

  function showTotals(low, high, monthly) {
    const lowEl = $('#qLow'), highEl = $('#qHigh');
    $('.q-dash').hidden = monthly;
    highEl.hidden = monthly;
    $('#qPer').textContent = monthly ? '/ month' : '';
    const set = () => { lowEl.textContent = inr(display.low); highEl.textContent = inr(display.high); };
    if (hasGSAP && !reduced) gsap.to(display, { low, high, duration: 0.6, ease: 'power2.out', onUpdate: set, overwrite: true });
    else { display.low = low; display.high = high; set(); }
  }

  function calcQuote() {
    if (!qForm) return;
    const svc = $('input[name="service"]:checked', qForm).value;
    const cfg = PRICING[svc];

    // show only the questions relevant to this service
    $$('[data-show]', qForm).forEach(g => { g.hidden = !g.dataset.show.split(' ').includes(svc); });

    // features marked "included in store" are part of every online store
    $$('input[name="feature"][data-included="store"]', qForm).forEach(inp => {
      if (svc === 'store' && !inp.disabled) { inp.dataset.prev = inp.checked; inp.checked = true; inp.disabled = true; }
      else if (svc !== 'store' && inp.disabled) { inp.disabled = false; inp.checked = inp.dataset.prev === 'true'; }
    });

    $('#pagesLabel').textContent = svc === 'custom' ? 'How many modules / screens?' : 'How many pages?';
    const pv = +pages.value;
    $('#pagesOut').textContent = pv;
    pages.style.setProperty('--fill', `${((pv - pages.min) / (pages.max - pages.min)) * 100}%`);

    const lines = [];
    let total = 0;
    const summary = [`Service: ${cfg.label}`];

    if (cfg.monthly) {
      const planInput = $('input[name="plan"]:checked', qForm);
      const [name, price] = (planInput && PLANS[planInput.value]) || ['Care plan', 0];
      lines.push([name, `${inr(price)}/mo`]);
      summary.push(`Plan: ${name}`);
      total = price;
    } else {
      lines.push([`${cfg.label} (incl. ${cfg.included} ${cfg.unit})`, inr(cfg.base)]);
      total = cfg.base;
      summary.push(`${cfg.unit[0].toUpperCase() + cfg.unit.slice(1)}: ${pv}`);
      const extra = Math.max(0, pv - cfg.included);
      if (extra) { lines.push([`${extra} extra ${cfg.unit}`, inr(extra * cfg.perUnit)]); total += extra * cfg.perUnit; }

      if (svc === 'store') {
        const prodInput = $('input[name="products"]:checked', qForm);
        if (prodInput) {
          const prod = +prodInput.value;
          summary.push(`Products: ${prodInput.nextElementSibling.textContent}`);
          if (prod) { lines.push([PRICE_RULES.productsLine, inr(prod)]); total += prod; }
        }
        $$('input[name="feature"][data-included="store"]', qForm).forEach(inp => {
          if (FEATURES[inp.value]) lines.push([FEATURES[inp.value][0], 'Included']);
        });
      }

      const feats = $$('input[name="feature"]:checked:not(:disabled)', qForm).map(i => i.value);
      feats.filter(f => FEATURES[f]).forEach(f => { lines.push([FEATURES[f][0], inr(FEATURES[f][1])]); total += FEATURES[f][1]; });
      if (feats.length) summary.push(`Features: ${feats.filter(f => FEATURES[f]).map(f => FEATURES[f][0]).join(', ')}`);

      if ($('input[name="speed"]:checked', qForm).value === 'express') {
        const add = total * PRICE_RULES.express;
        lines.push([`Express delivery (+${Math.round(PRICE_RULES.express * 100)}%)`, inr(add)]);
        total += add;
        summary.push('Timeline: Express');
      } else summary.push('Timeline: Standard');
    }

    const low = cfg.monthly ? total : roundTo(total);
    const high = cfg.monthly ? total : roundTo(total * (1 + PRICE_RULES.range));
    showTotals(low, high, !!cfg.monthly);

    const e = window.LyvorkContent.esc;
    $('#qBreak').innerHTML = lines.map(([a, b]) => `<li><span>${e(a)}</span><span>${e(b)}</span></li>`).join('');

    const est = cfg.monthly ? `${inr(low)} / month` : `${inr(low)} – ${inr(high)}`;
    const msg = `Hi ${BRAND}! I used the price estimator on your website.\n\n${summary.join('\n')}\nEstimate: ${est}\n\nCan we discuss my project?`;
    $('#qWhatsApp').href = waLink(msg);
    $('#qEmail').href = `mailto:${EMAIL}?subject=${encodeURIComponent('Website quote request')}&body=${encodeURIComponent(msg)}`;
  }

  if (qForm) {
    qForm.addEventListener('input', calcQuote);
    qForm.addEventListener('change', calcQuote);
    calcQuote();
  }

  /* ---------- Contact form ---------- */
  function contactForm() {
    const form = $('#contactForm');
    if (!form) return;
    const btn = $('#cSubmit');
    const note = $('.form-note', form);
    const noteHTML = note.innerHTML;

    const showSuccess = (title, text) => {
      $('#formSuccess h3').textContent = title;
      $('#formSuccess p').textContent = text;
      form.classList.add('is-sent');
      form.reset();
      form.classList.remove('was-validated');
    };

    form.addEventListener('submit', async e => {
      e.preventDefault();
      note.innerHTML = noteHTML;
      note.classList.remove('text-danger');
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        $(':invalid', form)?.focus();
        return;
      }
      const fd = new FormData(form);
      const key = String(fd.get('access_key') || '');

      // Until a Web3Forms key is added, fall back to the visitor's email app
      if (!key || key.startsWith('YOUR_')) {
        const body = `Name: ${fd.get('name')}\nPhone: ${fd.get('phone')}\nEmail: ${fd.get('email')}\nService: ${fd.get('service')}\nBudget: ${fd.get('budget') || 'Not specified'}\n\n${fd.get('message')}`;
        window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Project enquiry from ' + fd.get('name'))}&body=${encodeURIComponent(body)}`;
        showSuccess('Almost there!', 'Your email app has opened with your message ready. Just press send and we\'ll reply within 24 hours.');
        return;
      }

      btn.classList.add('is-loading');
      btn.disabled = true;
      try {
        const res = await fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: fd });
        const json = await res.json();
        if (!res.ok || !json.success) throw new Error(json.message || 'Request failed');
        showSuccess(window.LyvorkContent.fill(C.contactSection.successTitle), window.LyvorkContent.fill(C.contactSection.successText));
      } catch (err) {
        note.classList.add('text-danger');
        note.innerHTML = '<i class="bi bi-exclamation-circle"></i> Couldn\'t send right now. Please message us on <a href="https://wa.me/' + WA_NUMBER + '" target="_blank" rel="noopener"><u>WhatsApp</u></a>.';
      } finally {
        btn.classList.remove('is-loading');
        btn.disabled = false;
      }
    });

    $('#formReset')?.addEventListener('click', () => form.classList.remove('is-sent'));
  }

  /* ---------- Init ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  heroNetwork();
  typing();
  reveals();
  counters();
  processTimeline();
  pointerEffects();
  heroParallax();
  portfolio();
  beforeAfter();
  testimonials();
  contactForm();
  runPreloader();

  if (hasST && document.fonts && document.fonts.ready) document.fonts.ready.then(() => ScrollTrigger.refresh());

  /* ---------- Live preview: the admin editor changed something ---------- */
  document.addEventListener('lw-content-updated', () => {
    loadConfig();
    calcQuote();
  });
}).catch(err => console.error('[lyvork] start-up failed', err));
