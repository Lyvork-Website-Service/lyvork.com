/* ==========================================================================
   lyvork content loader
   Fills the website from the content (defaults + admin edits) before main.js
   starts. Exposes:
     window.LYVORK_CONTENT  – the content in use
     window.LYVORK_READY    – promise resolved once the page is filled
     window.LyvorkContent   – helpers (inr, fill, waLink, servicePrice…)
   In preview mode (index.html?preview=1, inside the admin editor) it also
   applies live updates sent by the editor with postMessage.
   ========================================================================== */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const PREVIEW = new URLSearchParams(location.search).get('preview') === '1' && window.parent !== window;
  if (PREVIEW) root.classList.add('is-preview');

  let C = null; // current content

  /* ---------------- helpers ---------------- */
  const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const num = (v, d = 0) => { const n = Number(v); return Number.isFinite(n) ? n : d; };
  const inr = n => '₹' + Math.round(num(n)).toLocaleString('en-IN');
  const color = (v, d) => /^#[0-9a-f]{3,8}$/i.test(String(v || '').trim()) ? String(v).trim() : d;
  const icon = (v, d = 'bi-check2-circle') => /^bi-[a-z0-9-]+$/.test(String(v || '').trim()) ? String(v).trim() : d;
  const digits = v => String(v || '').replace(/[^\d]/g, '');
  const SERVICE_KEYS = ['business', 'store', 'redesign', 'maintenance', 'custom'];

  const lowestPlan = () => {
    const plans = (C.pricing.plans || []).filter(p => num(p.price) > 0);
    return plans.length ? Math.min(...plans.map(p => num(p.price))) : 0;
  };

  /** "Starting at" label for a service (override → automatic from Pricing). */
  function servicePrice(key) {
    const item = (C.services.items || {})[key] || {};
    if (item.priceLabel && String(item.priceLabel).trim()) return fill(item.priceLabel);
    if (key === 'maintenance') return inr(lowestPlan()) + '/mo';
    const p = (C.pricing.services || {})[key];
    if (!p) return '';
    return (key === 'custom' ? 'From ' : '') + inr(p.base);
  }

  /** Replace {tokens} with live values. */
  function fill(text) {
    return String(text == null ? '' : text).replace(/\{(price|plan)\.([a-z0-9_-]+)\}|\{(phone|email|brand)\}/gi, (m, kind, key, simple) => {
      if (simple === 'phone') return C.contact.phoneDisplay || '';
      if (simple === 'email') return C.contact.email || '';
      if (simple === 'brand') return C.brand.name || '';
      if (kind === 'price') {
        if (key === 'maintenance') return inr(lowestPlan()) + '/mo';
        const p = (C.pricing.services || {})[key];
        return p && p.base != null ? inr(p.base) : m;
      }
      if (kind === 'plan') {
        const p = (C.pricing.plans || []).find(x => x.key === key);
        return p ? inr(p.price) : m;
      }
      return m;
    });
  }

  /** Escape, then allow *highlight* and [link](#anchor | https://…). */
  function rich(text) {
    return esc(fill(text))
      .replace(/\*([^*]+)\*/g, '<span class="text-grad">$1</span>')
      .replace(/♥/g, '<i class="bi bi-heart-fill"></i>')
      .replace(/\[([^\]]+)\]\(((?:#|https?:\/\/|mailto:|tel:)[^\s)]*)\)/g, (m, t, url) => {
        const ext = /^https?:/.test(url);
        return `<a href="${url}"${ext ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
      });
  }

  const waNumber = () => digits(C.contact.whatsapp);
  const waLink = text => `https://wa.me/${waNumber()}${text ? '?text=' + encodeURIComponent(text) : ''}`;

  /* ---------------- list renderers ---------------- */
  const MARQUEE_ICONS = {
    html5: 'bi-filetype-html', css3: 'bi-filetype-css', javascript: 'bi-filetype-js', bootstrap: 'bi-bootstrap', react: 'bi-code-slash',
    'next.js': 'bi-lightning-charge', wordpress: 'bi-wordpress', shopify: 'bi-bag', woocommerce: 'bi-cart3', 'node.js': 'bi-hdd-network',
    razorpay: 'bi-currency-rupee', firebase: 'bi-database', cloudflare: 'bi-cloud-check', figma: 'bi-palette', python: 'bi-filetype-py',
    php: 'bi-filetype-php', github: 'bi-github', google: 'bi-google', android: 'bi-android2', apple: 'bi-apple'
  };
  const stars = n => '<i class="bi bi-star-fill"></i>'.repeat(Math.max(0, Math.min(5, Math.round(num(n, 5)))));

  const MOCKS = {
    site: '<div class="pf-mock"><div class="pm-nav"><i></i><i></i><i></i></div><div class="pm-hero"><span style="--w:75%"></span><span style="--w:55%"></span><b></b></div><div class="pm-img"></div></div>',
    store: '<div class="pf-mock"><div class="pm-nav"><i></i><i></i><i></i></div><div class="pm-products"><b></b><b></b><b></b><b></b><b></b><b></b></div></div>',
    profile: '<div class="pf-mock"><div class="pm-nav"><i></i><i></i><i></i></div><div class="pm-hero center"><span style="--w:70%"></span><span style="--w:45%"></span><b></b></div><div class="pm-stats"><i></i><i></i><i></i></div></div>',
    shop: '<div class="pf-mock"><div class="pm-nav"><i></i><i></i><i></i></div><div class="pm-hero"><span style="--w:65%"></span><span style="--w:40%"></span><b></b></div><div class="pm-products small"><b></b><b></b><b></b></div></div>',
    dashboard: '<div class="pf-mock dash"><div class="pm-side"><i></i><i></i><i></i><i></i></div><div class="pm-main"><div class="pm-kpis"><i></i><i></i><i></i></div><div class="pm-chart"><b style="--h:40%"></b><b style="--h:65%"></b><b style="--h:50%"></b><b style="--h:80%"></b><b style="--h:60%"></b><b style="--h:95%"></b></div></div></div>'
  };

  const R = {
    heroTitle: () => [C.hero.line1, C.hero.line2, C.hero.line3].filter(l => String(l || '').trim())
      .map(l => `<span class="line"><span>${rich(l)}</span></span>`).join(''),

    svcTags: (el) => {
      const tags = ((C.services.items[el.dataset.key] || {}).tags || []).filter(Boolean);
      el.hidden = !tags.length;
      return tags.map(t => `<li>${esc(fill(t))}</li>`).join('');
    },

    marquee: () => {
      const items = (C.marquee.items || []).filter(Boolean);
      const one = (t, hidden) => `<span${hidden ? ' aria-hidden="true"' : ''}><i class="bi ${MARQUEE_ICONS[String(t).toLowerCase()] || 'bi-check2-circle'}"></i> ${esc(t)}</span>`;
      return items.map(t => one(t)).join('') + items.map(t => one(t, true)).join('');
    },

    whyPoints: () => (C.why.points || []).map(p =>
      `<div class="why-item" data-reveal><i class="bi ${icon(p.icon)}"></i><div><strong>${esc(fill(p.title))}</strong><span>${esc(fill(p.text))}</span></div></div>`).join(''),

    stats: () => (C.why.stats || []).map(s => {
      const v = num(s.value), suf = String(s.suffix || '');
      return `<div class="stat-card spot" data-reveal="scale"><i class="bi ${icon(s.icon, 'bi-star')} stat-icon"></i>` +
        `<div class="stat-num"><span class="counter" data-target="${v}" data-suffix="${esc(suf)}">${esc(v + suf)}</span></div>` +
        `<p>${esc(fill(s.label))}</p><div class="stat-bar"><span style="--p:${Math.max(0, Math.min(100, num(s.bar, 100)))}%"></span></div></div>`;
    }).join(''),

    scores: () => (C.why.scores || []).map(s => {
      const v = Math.max(0, Math.min(100, num(s.value)));
      return `<div class="score"><svg viewBox="0 0 44 44"><circle cx="22" cy="22" r="18" class="ring-bg"/><circle cx="22" cy="22" r="18" class="ring-fg" style="--v:${v / 100}"/></svg><b>${v}</b><small>${esc(fill(s.label))}</small></div>`;
    }).join(''),

    process: () => '<div class="tl-line" aria-hidden="true"><span class="tl-progress"></span></div>' +
      (C.process.steps || []).map((s, i) =>
        `<div class="tl-item"><div class="tl-node"><span>${String(i + 1).padStart(2, '0')}</span></div>` +
        `<div class="tl-card" data-reveal><span class="tl-time"><i class="bi ${icon(s.icon, 'bi-circle')}"></i> ${esc(fill(s.time))}</span>` +
        `<h3>${esc(fill(s.title))}</h3><p>${esc(fill(s.text))}</p></div></div>`).join(''),

    portfolio: () => (C.work.projects || []).map(p => {
      const cats = (Array.isArray(p.categories) ? p.categories : String(p.categories || '').split(/[\s,]+/)).filter(c => SERVICE_KEYS.includes(c)).join(' ');
      return `<div class="col-md-6 col-lg-4 pf-item" data-cat="${esc(cats || 'business')}"><article class="pf-card" data-reveal>` +
        `<div class="pf-thumb" style="--c1:${color(p.c1, '#5B45F5')};--c2:${color(p.c2, '#1EBBE8')}">${MOCKS[p.mock] || MOCKS.site}` +
        `<div class="pf-overlay"><span><i class="bi ${icon(p.resultIcon, 'bi-graph-up-arrow')}"></i> ${esc(fill(p.result))}</span></div></div>` +
        `<div class="pf-body"><span class="pf-cat">${esc(fill(p.catLabel))}</span><h3>${esc(fill(p.name))}</h3><p>${esc(fill(p.desc))}</p></div></article></div>`;
    }).join(''),

    baStats: () => (C.redesign.stats || []).map(s =>
      `<div><i class="bi ${icon(s.icon, 'bi-graph-up-arrow')}"></i><strong>${esc(fill(s.value))}</strong><span>${esc(fill(s.label))}</span></div>`).join(''),

    testimonials: () => (C.testimonials.items || []).map(t =>
      `<div class="swiper-slide"><figure class="testi-card"><div class="stars">${stars(t.stars)}</div>` +
      `<blockquote>"${esc(fill(t.quote))}"</blockquote>` +
      `<figcaption><span class="avatar" style="--c1:${color(t.c1, '#5B45F5')};--c2:${color(t.c2, '#3B82F6')}">${esc(String(t.initials || '').slice(0, 3))}</span>` +
      `<div><strong>${esc(fill(t.name))}</strong><small>${esc(fill(t.role))}</small></div></figcaption></figure></div>`).join(''),

    quoteServices: () => {
      const icons = { business: 'bi-window-sidebar', store: 'bi-bag-check', redesign: 'bi-magic', maintenance: 'bi-shield-check', custom: 'bi-cpu' };
      const checked = ($('#quoteForm input[name="service"]:checked') || {}).value || 'business';
      return SERVICE_KEYS.map(k => `<label class="opt-card"><input type="radio" name="service" value="${k}"${k === checked ? ' checked' : ''}><span><i class="bi ${icons[k]}"></i>${esc(fill((C.pricing.services[k] || {}).option || k))}</span></label>`).join('');
    },

    quoteProducts: () => (C.pricing.products || []).map((p, i) =>
      `<label><input type="radio" name="products" value="${Math.max(0, num(p.price))}"${i === 0 ? ' checked' : ''}><span>${esc(fill(p.label))}</span></label>`).join(''),

    quotePlans: () => {
      const plans = C.pricing.plans || [];
      return plans.map((p, i) =>
        `<label class="plan-card"><input type="radio" name="plan" value="${esc(p.key || 'plan' + i)}"${i === 0 ? ' checked' : ''}><span>` +
        `${p.popular ? '<b class="plan-pop">Popular</b>' : ''}<strong>${esc(fill(p.name))}</strong><em>${inr(p.price)}<small>/mo</small></em>` +
        `<small>${esc(fill(p.desc))}</small></span></label>`).join('');
    },

    quoteFeatures: () => (C.pricing.features || []).map(f =>
      `<label class="chip-check"><input type="checkbox" name="feature" value="${esc(f.key)}"${f.preselected ? ' checked' : ''}${f.includedInStore ? ' data-included="store"' : ''}>` +
      `<span><i class="bi ${icon(f.icon, 'bi-plus-circle')}"></i> ${esc(fill(f.short || f.name))}</span></label>`).join(''),

    expressLabel: () => `<i class="bi bi-lightning-charge"></i> Express (+${num(C.pricing.expressPct)}%)`,

    faq: () => (C.faq.items || []).map((f, i) => {
      const id = 'f' + (i + 1), open = i === 0;
      return `<div class="accordion-item" data-reveal><h3 class="accordion-header"><button class="accordion-button${open ? '' : ' collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#${id}" aria-expanded="${open}" aria-controls="${id}">${esc(fill(f.q))}</button></h3>` +
        `<div id="${id}" class="accordion-collapse collapse${open ? ' show' : ''}" data-bs-parent="#faqAcc"><div class="accordion-body">${rich(f.a)}</div></div></div>`;
    }).join(''),

    contactServices: () => '<option value="" selected disabled></option>' +
      SERVICE_KEYS.map(k => { const t = fill((C.services.items[k] || {}).title || k); return `<option value="${esc(t)}">${esc(t)}</option>`; }).join('') +
      '<option value="Not sure yet">Not sure yet</option>',

    budgets: () => '<option value="" selected></option>' + (C.contactSection.budgets || []).filter(Boolean).map(b => `<option>${esc(fill(b))}</option>`).join(''),

    footerServices: () => SERVICE_KEYS.map(k =>
      `<li><a href="#services" data-open-service="${k}">${esc(fill((C.services.items[k] || {}).navLabel || (C.pricing.services[k] || {}).option || k))}</a></li>`).join('')
  };

  /* Lists whose JS behaviour (counters, timeline, filter, slider) is bound once at start-up.
     If these change in the live preview, the editor reloads the preview instead. */
  const STATIC_SOURCES = c => JSON.stringify([c.why.stats, c.process.steps, c.work.projects, c.testimonials.items]);

  /* ---------------- apply everything ---------------- */
  function apply(content, { lists = true } = {}) {
    C = content;
    window.LYVORK_CONTENT = content;

    // SEO
    if (C.seo) {
      if (C.seo.title) document.title = fill(C.seo.title);
      const md = $('meta[name="description"]');
      if (md && C.seo.description) md.setAttribute('content', fill(C.seo.description));
    }
    const ld = $('script[type="application/ld+json"]');
    if (ld) {
      try {
        const j = JSON.parse(ld.textContent);
        j.name = C.brand.name; j.email = C.contact.email; j.telephone = C.contact.phoneDisplay;
        ld.textContent = JSON.stringify(j, null, 2);
      } catch (e) { /* ignore */ }
    }

    $$('[data-cfg]').forEach(el => { el.textContent = fill(get(C, el.dataset.cfg)); });
    $$('[data-cfg-rich]').forEach(el => { el.innerHTML = rich(get(C, el.dataset.cfgRich)); });
    $$('[data-cfg-show]').forEach(el => { el.hidden = !get(C, el.dataset.cfgShow); });
    $$('[data-cfg-price]').forEach(el => { el.textContent = servicePrice(el.dataset.cfgPrice); });
    $$('[data-cfg-href]').forEach(el => {
      const kind = el.dataset.cfgHref;
      if (kind === 'wa') el.href = waLink(el.dataset.waText ? fill(get(C, el.dataset.waText)) : '');
      else if (kind === 'mail') el.href = 'mailto:' + (C.contact.email || '');
      else if (kind.startsWith('social.')) {
        const url = String(get(C, kind) || '').trim();
        el.href = /^https?:\/\//.test(url) ? url : '#';
        if (/^https?:\/\//.test(url)) { el.target = '_blank'; el.rel = 'noopener'; }
      }
    });
    $$('[data-cfg-label]').forEach(el => { el.setAttribute('aria-label', fill(el.dataset.cfgLabel)); });

    // Pages slider limits
    const pages = $('#pages');
    if (pages) {
      const max = Math.max(1, Math.round(num(C.pricing.maxPages, 25)));
      const def = Math.max(1, Math.min(max, Math.round(num(C.pricing.defaultPages, 5))));
      if (+pages.max !== max) { pages.max = max; pages.value = def; }
      const scale = $('.range-scale');
      if (scale) {
        const marks = [1, ...[0.2, 0.4, 0.6, 0.8].map(f => Math.round(max * f)), max].filter((v, i, a) => a.indexOf(v) === i);
        scale.innerHTML = marks.map(m => `<span>${m}</span>`).join('');
      }
    }

    if (lists) {
      $$('[data-cfg-list]').forEach(el => {
        const fn = R[el.dataset.cfgList];
        if (fn) el.innerHTML = fn(el);
      });
    }
  }

  /* ---------------- live preview (inside the admin editor) ---------------- */
  function setupPreview() {
    let lastStatic = STATIC_SOURCES(C);
    window.addEventListener('message', e => {
      if (e.source !== window.parent || !e.data || e.data.type !== 'lw-preview') return;
      const next = window.LyvorkStore.merge(window.LyvorkStore.defaults(), e.data.content);
      const changedStatic = STATIC_SOURCES(next) !== lastStatic;
      if (changedStatic) { window.parent.postMessage({ type: 'lw-preview-applied', needsReload: true }, '*'); return; }
      // re-render everything except the lists bound by main.js at start-up
      const keep = new Set(['stats', 'process', 'portfolio', 'testimonials']);
      apply(next, { lists: false });
      $$('[data-cfg-list]').forEach(el => {
        const name = el.dataset.cfgList;
        if (!keep.has(name) && R[name]) el.innerHTML = R[name](el);
      });
      document.dispatchEvent(new CustomEvent('lw-content-updated'));
      window.parent.postMessage({ type: 'lw-preview-applied', needsReload: false }, '*');
    });

    // keep the scroll position across preview reloads
    try { history.scrollRestoration = 'manual'; } catch (e) { /* ignore */ }
    let t;
    window.addEventListener('scroll', () => {
      clearTimeout(t);
      t = setTimeout(() => { try { sessionStorage.setItem('lw-preview-scroll', String(window.scrollY)); } catch (e) { /* ignore */ } }, 120);
    }, { passive: true });
    const y = +(sessionStorage.getItem('lw-preview-scroll') || 0);
    if (y) requestAnimationFrame(() => window.scrollTo(0, y));

    // Keep the preview on this page: open real links in a new tab, ignore the admin switch
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href], [data-admin-portal]');
      if (!a) return;
      if (a.matches('[data-admin-portal]')) { e.preventDefault(); e.stopImmediatePropagation(); return; }
      const href = a.getAttribute('href') || '';
      if (!href.startsWith('#') && !a.target) a.target = '_blank';
    }, true);

    window.parent.postMessage({ type: 'lw-preview-ready' }, '*');
  }

  /* ---------------- start ---------------- */
  window.LyvorkContent = { inr, fill, rich, esc, waLink, waNumber, servicePrice, get: p => get(C, p), keys: SERVICE_KEYS };

  window.LYVORK_READY = (async () => {
    const store = window.LyvorkStore;
    let content;
    try {
      if (PREVIEW && store.getDraft()) content = store.merge(store.defaults(), store.getDraft());
      else content = (await store.loadPublished()).content;
    } catch (err) {
      console.error('[lyvork] Content load failed, using defaults', err);
      content = store.defaults();
    }
    try { apply(content); } catch (err) {
      console.error('[lyvork] Could not apply content, using defaults', err);
      apply(store.defaults());
    }
    if (PREVIEW) setupPreview();
    return C;
  })();
})();
