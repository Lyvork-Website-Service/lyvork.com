/* ==========================================================================
   lyvork "portal" page transition (website ⇄ admin login)
   - Any element with [data-admin-portal] opens the portal: a circle grows from
     the clicked element, the logo draws itself, then the browser navigates.
     Target = href (links) or data-href (buttons). Caption = data-portal-caption.
   - On arrival, the portal starts covering the page and shrinks away.
   Loaded before main.js / admin-auth.js. No library needed (CSS transitions).
   ========================================================================== */
(() => {
  'use strict';

  const html = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const KEY = 'lw-portal';
  const OPEN_MS = 750;      // circle grow / shrink
  const HOLD_MS = 650;      // logo draw + progress before navigating

  const store = {
    get() { try { return sessionStorage.getItem(KEY); } catch (e) { return null; } },
    set(v) { try { sessionStorage.setItem(KEY, v); } catch (e) { /* ignore */ } },
    clear() { try { sessionStorage.removeItem(KEY); } catch (e) { /* ignore */ } }
  };

  /* ---------- build the overlay once ---------- */
  function buildPortal() {
    const el = document.createElement('div');
    el.className = 'portal';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = `
      <div class="portal-glow a"></div><div class="portal-glow b"></div>
      <div class="portal-grid"></div>
      <div class="portal-center">
        <svg class="portal-mark" viewBox="0 0 1024 1024">
          <rect class="pm-bg" width="1024" height="1024" rx="240" fill="url(#lwGrad)"/>
          <path class="pm-draw" pathLength="1" d="M805 243 L652 447 L520 700" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="72" stroke-linecap="round" stroke-linejoin="round"/>
          <path class="pm-draw" pathLength="1" d="M345 243 V729 H717" fill="none" stroke="#fff" stroke-width="90" stroke-linejoin="round"/>
          <circle class="pm-dot" cx="345" cy="243" r="70" fill="#fff"/>
          <circle class="pm-dot" cx="717" cy="729" r="70" fill="#fff"/>
          <circle class="pm-dot" cx="805" cy="243" r="57" fill="#fff"/>
          <circle class="pm-dot" cx="652" cy="447" r="38" fill="#fff"/>
        </svg>
        <p class="portal-caption"></p>
        <div class="portal-bar"><span></span></div>
      </div>`;
    document.body.appendChild(el);
    return el;
  }
  const portal = buildPortal();
  const caption = portal.querySelector('.portal-caption');

  const radiusFrom = (x, y) => Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 40;
  const setCircle = (r, x, y) => { portal.style.clipPath = `circle(${r}px at ${x}px ${y}px)`; };
  const nextFrame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  const wait = ms => new Promise(r => setTimeout(r, ms));

  /* ---------- leave: grow from the clicked element, then navigate ---------- */
  async function leave(trigger, url) {
    if (portal.classList.contains('is-active')) return;
    // flip any switch UI to "on"
    if (trigger.getAttribute('role') === 'switch') trigger.setAttribute('aria-checked', 'true');
    trigger.classList.add('is-on');

    if (reduced) { window.location.href = url; return; }

    const r = trigger.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    caption.textContent = trigger.dataset.portalCaption || 'Opening admin console…';
    portal.classList.remove('is-drawn', 'is-arriving');
    portal.classList.add('is-active', 'no-anim');
    setCircle(0, x, y);
    await nextFrame();
    portal.classList.remove('no-anim');
    await wait(trigger.getAttribute('role') === 'switch' ? 220 : 0); // let the knob slide first
    setCircle(radiusFrom(x, y), x, y);
    await wait(OPEN_MS * 0.55);
    portal.classList.add('is-drawn');           // logo draws + progress bar fills
    await wait(OPEN_MS * 0.45 + HOLD_MS);
    store.set('1');
    window.location.href = url;
  }

  /* ---------- arrive: start covered, shrink toward the top-right ---------- */
  async function arrive() {
    if (!html.classList.contains('portal-in')) return;
    store.clear();
    if (reduced) { html.classList.remove('portal-in'); return; }

    const x = innerWidth - 56, y = 48;          // where the toggle / theme button lives
    caption.textContent = document.body.dataset.page === 'login' ? 'Welcome to lyvork admin' : 'Welcome back to lyvork';
    portal.classList.add('is-active', 'is-drawn', 'is-arriving', 'no-anim');
    setCircle(radiusFrom(x, y), x, y);
    await nextFrame();
    html.classList.remove('portal-in');          // the CSS pre-paint cover is no longer needed
    await wait(380);                             // a beat so the logo is seen
    portal.classList.remove('no-anim');
    setCircle(0, x, y);
    await wait(OPEN_MS + 50);
    portal.classList.remove('is-active', 'is-drawn', 'is-arriving');
    document.dispatchEvent(new CustomEvent('portal:revealed'));
  }

  /* ---------- wire up triggers ---------- */
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-admin-portal]');
    if (!t) return;
    const url = t.getAttribute('href') || t.dataset.href;
    if (!url) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return; // let "open in new tab" work
    e.preventDefault();
    leave(t, url);
  });

  // Prefetch the destination on hover / focus so the switch never waits on the network
  const prefetched = new Set();
  const prefetch = e => {
    const t = e.target.closest && e.target.closest('[data-admin-portal]');
    if (!t) return;
    const url = t.getAttribute('href') || t.dataset.href;
    if (!url || prefetched.has(url)) return;
    prefetched.add(url);
    const l = document.createElement('link');
    l.rel = 'prefetch'; l.href = url;
    document.head.appendChild(l);
  };
  document.addEventListener('pointerover', prefetch, { passive: true });
  document.addEventListener('focusin', prefetch);

  // Coming back with the browser Back button (page restored from cache): reset everything
  window.addEventListener('pageshow', e => {
    if (!e.persisted) return;
    portal.classList.remove('is-active', 'is-drawn', 'is-arriving');
    portal.style.clipPath = '';
    html.classList.remove('portal-in');
    document.querySelectorAll('[data-admin-portal]').forEach(t => {
      t.classList.remove('is-on');
      if (t.getAttribute('role') === 'switch') t.setAttribute('aria-checked', 'false');
    });
  });

  arrive();
})();
