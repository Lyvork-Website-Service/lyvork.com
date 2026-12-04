/* ==========================================================================
   lyvork admin: authentication (Firebase Auth, compat SDK)
   Used by admin/login.html and admin/dashboard.html (see body[data-page]).
   ========================================================================== */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const root = document.documentElement;
  const page = document.body.dataset.page;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Firebase setup ---------- */
  const cfg = window.LYVORK_FIREBASE_CONFIG || {};
  const ADMINS = (window.LYVORK_ADMIN_EMAILS || []).map(e => String(e).trim().toLowerCase());
  const configured = !!cfg.apiKey && !String(cfg.apiKey).startsWith('YOUR_') && typeof window.firebase !== 'undefined';
  let auth = null;
  if (configured) {
    try {
      if (!firebase.apps.length) firebase.initializeApp(cfg);
      auth = firebase.auth();
    } catch (err) {
      console.error('Firebase init failed:', err);
    }
  }
  const isAdmin = user => !!user && (ADMINS.length === 0 || ADMINS.includes(String(user.email || '').toLowerCase()));

  /* ---------- Demo mode (only while Firebase is NOT connected) ----------
     Lets you try the admin area with a test account. Switches off
     automatically as soon as real Firebase settings are added. */
  const demoCfg = window.LYVORK_DEMO_ADMIN;
  const DEMO = !auth && !!(demoCfg && demoCfg.email && demoCfg.password);
  const DEMO_KEY = 'lw-demo-session';
  const demoSession = {
    get() {
      try { return JSON.parse(sessionStorage.getItem(DEMO_KEY) || localStorage.getItem(DEMO_KEY) || 'null'); } catch (e) { return null; }
    },
    set(data, remember) {
      try { (remember ? localStorage : sessionStorage).setItem(DEMO_KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
    },
    clear() {
      try { sessionStorage.removeItem(DEMO_KEY); localStorage.removeItem(DEMO_KEY); } catch (e) { /* ignore */ }
    }
  };

  /* ---------- Theme toggle (shared with main site) ---------- */
  const metaTheme = $('meta[name="theme-color"]');
  const syncMeta = () => metaTheme && metaTheme.setAttribute('content', root.getAttribute('data-bs-theme') === 'light' ? '#F7F8FD' : '#070915');
  syncMeta();
  $('#themeToggle')?.addEventListener('click', () => {
    const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-bs-theme', next);
    try { localStorage.setItem('lw-theme', next); } catch (e) { /* ignore */ }
    syncMeta();
  });
  $$('.js-year').forEach(el => { el.textContent = new Date().getFullYear(); });

  /* ========================================================================
     LOGIN PAGE
     ======================================================================== */
  function initLogin() {
    const card = $('#authCard');
    const loginForm = $('#loginForm'), resetForm = $('#resetForm');
    const loginBtn = $('#loginBtn'), resetBtn = $('#resetBtn');
    const loginAlert = $('#loginAlert'), resetAlert = $('#resetAlert');
    const faceLogin = $('#faceLogin'), faceReset = $('#faceReset');
    const email = $('#loginEmail'), pw = $('#loginPassword');
    let signingIn = false;

    if (!configured) {
      const banner = $('#setupBanner');
      banner.hidden = false;
      if (DEMO) {
        banner.classList.add('is-demo');
        banner.innerHTML = '<i class="bi bi-flask"></i><div><strong>Demo mode</strong><span>Sign in with the test admin account. Connect Firebase before going live.</span></div>';
      }
    }

    // Demo: already signed in? Go straight to the dashboard.
    if (DEMO && demoSession.get()) window.location.replace('dashboard.html');

    // Already signed in as admin? Go straight to the dashboard.
    if (auth) {
      auth.onAuthStateChanged(user => {
        if (user && isAdmin(user) && !signingIn) window.location.replace('dashboard.html');
      });
    }

    /* --- helpers --- */
    const showAlert = (el, msg, ok = false) => {
      el.innerHTML = `<i class="bi ${ok ? 'bi-check-circle-fill' : 'bi-exclamation-circle-fill'}"></i><span></span>`;
      el.querySelector('span').textContent = msg;
      el.classList.toggle('ok', ok);
      el.hidden = false;
    };
    const hideAlert = el => { el.hidden = true; };
    const shake = () => {
      if (reduced) return;
      card.classList.remove('shake');
      void card.offsetWidth; // restart animation
      card.classList.add('shake');
    };
    const setBtn = (btn, state) => {
      btn.classList.toggle('is-busy', state === 'busy');
      btn.classList.toggle('is-done', state === 'done');
      btn.disabled = state === 'busy' || state === 'done';
    };
    const friendlyError = err => {
      switch (err && err.code) {
        case 'auth/invalid-credential':
        case 'auth/invalid-login-credentials':
        case 'auth/wrong-password':
        case 'auth/user-not-found':
          return 'Incorrect email or password. Please try again.';
        case 'auth/invalid-email': return 'Please enter a valid email address.';
        case 'auth/user-disabled': return 'This account has been disabled. Contact the lyvork owner.';
        case 'auth/too-many-requests': return 'Too many attempts. Please wait a few minutes and try again.';
        case 'auth/network-request-failed': return 'Network error. Check your internet connection and try again.';
        case 'auth/operation-not-allowed': return 'Email/password sign-in is not enabled in Firebase yet.';
        case 'auth/unauthorized-domain': return 'This website address is not authorised in Firebase yet.';
        default: return 'Couldn\'t sign in right now. Please try again.';
      }
    };

    /* --- flip between sign in and reset --- */
    const flip = toReset => {
      card.classList.toggle('is-flipped', toReset);
      faceLogin.inert = toReset;
      faceReset.inert = !toReset;
      hideAlert(loginAlert); hideAlert(resetAlert);
      if (toReset) {
        $('#resetEmail').value = email.value;
        setTimeout(() => $('#resetEmail').focus(), reduced ? 0 : 500);
      } else {
        setBtn(resetBtn, 'idle');
        setTimeout(() => email.focus(), reduced ? 0 : 500);
      }
    };
    $('#toReset').addEventListener('click', () => flip(true));
    $('#toLogin').addEventListener('click', () => flip(false));
    $('#toLogin2').addEventListener('click', () => flip(false));

    /* --- show / hide password --- */
    const pwToggle = $('#pwToggle');
    pwToggle.addEventListener('click', () => {
      const show = pw.type === 'password';
      pw.type = show ? 'text' : 'password';
      pwToggle.setAttribute('aria-pressed', String(show));
      pwToggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      pwToggle.innerHTML = `<i class="bi ${show ? 'bi-eye-slash' : 'bi-eye'}"></i>`;
      pw.focus();
    });

    /* --- caps lock warning --- */
    const caps = $('#capsWarn');
    const checkCaps = e => { if (e.getModifierState) caps.hidden = !e.getModifierState('CapsLock'); };
    pw.addEventListener('keydown', checkCaps);
    pw.addEventListener('keyup', checkCaps);
    pw.addEventListener('blur', () => { caps.hidden = true; });

    /* --- sign in --- */
    loginForm.addEventListener('submit', async e => {
      e.preventDefault();
      hideAlert(loginAlert);
      if (!loginForm.checkValidity()) {
        loginForm.classList.add('was-validated');
        $(':invalid', loginForm)?.focus();
        shake();
        return;
      }
      if (!auth && DEMO) {
        setBtn(loginBtn, 'busy');
        await new Promise(r => setTimeout(r, 700));
        const ok = email.value.trim().toLowerCase() === String(demoCfg.email).toLowerCase() && pw.value === String(demoCfg.password);
        if (ok) {
          const now = new Date().toISOString();
          const prev = demoSession.get();
          demoSession.set({ email: demoCfg.email, lastSignIn: now, created: (prev && prev.created) || now }, $('#rememberMe').checked);
          setBtn(loginBtn, 'done');
          setTimeout(() => window.location.replace('dashboard.html'), reduced ? 200 : 900);
        } else {
          setBtn(loginBtn, 'idle');
          showAlert(loginAlert, 'Incorrect email or password. Please try again.');
          pw.value = '';
          pw.focus();
          shake();
        }
        return;
      }
      if (!auth) {
        showAlert(loginAlert, 'Sign in is not connected yet. Add your Firebase settings to enable it.');
        shake();
        return;
      }

      signingIn = true;
      setBtn(loginBtn, 'busy');
      try {
        const persistence = $('#rememberMe').checked
          ? firebase.auth.Auth.Persistence.LOCAL
          : firebase.auth.Auth.Persistence.SESSION;
        await auth.setPersistence(persistence);
        const { user } = await auth.signInWithEmailAndPassword(email.value.trim(), pw.value);

        if (!isAdmin(user)) {
          await auth.signOut();
          throw { code: 'lyvork/not-admin' };
        }
        setBtn(loginBtn, 'done');
        setTimeout(() => window.location.replace('dashboard.html'), reduced ? 200 : 900);
      } catch (err) {
        signingIn = false;
        setBtn(loginBtn, 'idle');
        showAlert(loginAlert, err.code === 'lyvork/not-admin'
          ? 'This account doesn\'t have admin access.'
          : friendlyError(err));
        pw.value = '';
        pw.focus();
        shake();
      }
    });

    /* --- password reset --- */
    resetForm.addEventListener('submit', async e => {
      e.preventDefault();
      hideAlert(resetAlert);
      if (!resetForm.checkValidity()) {
        resetForm.classList.add('was-validated');
        $('#resetEmail').focus();
        shake();
        return;
      }
      if (!auth) {
        showAlert(resetAlert, DEMO
          ? 'Password reset emails aren\'t available in demo mode. The test password is set in firebase-config.js.'
          : 'Password reset is not connected yet. Add your Firebase settings to enable it.');
        shake();
        return;
      }
      setBtn(resetBtn, 'busy');
      try {
        await auth.sendPasswordResetEmail($('#resetEmail').value.trim());
        setBtn(resetBtn, 'done');
        showAlert(resetAlert, 'If an admin account exists for that email, a reset link is on its way. Check your inbox and spam folder.', true);
      } catch (err) {
        // Don't reveal whether an account exists; only surface actionable errors.
        if (err && (err.code === 'auth/user-not-found' || err.code === 'auth/invalid-email')) {
          setBtn(resetBtn, 'done');
          showAlert(resetAlert, 'If an admin account exists for that email, a reset link is on its way. Check your inbox and spam folder.', true);
        } else {
          setBtn(resetBtn, 'idle');
          showAlert(resetAlert, friendlyError(err));
          shake();
        }
      }
    });

    /* --- entrance animation --- */
    if (window.gsap && !reduced) {
      // when arriving through the portal, play the entrance as the portal opens
      const d = root.classList.contains('portal-in') ? 0.55 : 0;
      gsap.from('.auth-face.auth-front > *', { y: 20, opacity: 0, duration: 0.8, stagger: 0.06, ease: 'power3.out', delay: d + 0.1 });
      gsap.from('.auth-face.auth-front', { y: 30, opacity: 0, scale: 0.97, duration: 0.9, ease: 'power3.out', delay: d });
      gsap.from('[data-in]', { y: 30, opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out', delay: d + 0.2 });
    }

    brandNetwork();
  }

  /* --- animated dot network for the brand panel (from the main site hero) --- */
  function brandNetwork() {
    const canvas = $('#authCanvas');
    if (!canvas || !canvas.getContext || canvas.offsetParent === null) return;
    const ctx = canvas.getContext('2d');
    const box = canvas.parentElement;
    const LINK = 120;
    let w = 0, h = 0, pts = [], raf = 0;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = box.clientWidth; h = box.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.min(70, Math.max(20, Math.floor((w * h) / 15000)));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, r: Math.random() * 1.5 + 0.7
      }));
    };
    const rgbAt = x => {
      const t = Math.max(0, Math.min(1, x / w));
      return `${Math.round(91 - 61 * t)},${Math.round(69 + 118 * t)},${Math.round(245 - 13 * t)}`;
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!reduced) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > w) p.vx *= -1;
          if (p.y < 0 || p.y > h) p.vy *= -1;
        }
        const c = rgbAt(p.x);
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            ctx.strokeStyle = `rgba(${c},${(1 - Math.sqrt(d2) / LINK) * 0.3})`;
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
        const md = Math.hypot(mouse.x - p.x, mouse.y - p.y);
        if (md < 160) {
          ctx.strokeStyle = `rgba(${c},${(1 - md / 160) * 0.6})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
        }
        ctx.fillStyle = `rgba(${c},.9)`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      if (!reduced && !document.hidden) raf = requestAnimationFrame(draw);
    };
    resize(); draw();
    let rt;
    window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (canvas.offsetParent) { resize(); if (reduced) draw(); } }, 200); });
    box.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; });
    box.addEventListener('pointerleave', () => { mouse.x = mouse.y = -9999; });
    document.addEventListener('visibilitychange', () => { cancelAnimationFrame(raf); if (!document.hidden && !reduced) raf = requestAnimationFrame(draw); });
  }

  /* ========================================================================
     DASHBOARD (protected)
     ======================================================================== */
  function initDashboard() {
    const toLogin = () => window.location.replace('login.html');

    const setText = (sel, text) => { const el = $(sel); if (el) el.textContent = text; };
    const showUser = (mail, displayName, lastSignIn, created, demo) => {
      const name = (displayName || mail.split('@')[0] || 'admin');
      const hour = new Date().getHours();
      setText('#greeting', hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening');
      setText('#adminName', name.charAt(0).toUpperCase() + name.slice(1));
      setText('#adminInitial', name.charAt(0).toUpperCase());
      setText('#adminEmailShort', name);
      setText('#adminEmail', mail);
      setText('#sessEmail', mail);
      const fmt = s => s ? new Date(s).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '—';
      setText('#sessLast', fmt(lastSignIn));
      setText('#sessCreated', fmt(created));
      const heading = $('.dash-greet h1');
      if (demo && heading && page !== 'config') {
        const tag = document.createElement('span');
        tag.className = 'demo-tag';
        tag.innerHTML = '<i class="bi bi-flask"></i> Demo mode';
        heading.appendChild(tag);
      }
      document.body.classList.remove('auth-pending');
      // let page scripts (e.g. the website editor) know who is signed in
      window.LYVORK_ADMIN = { email: mail, demo: !!demo };
      document.dispatchEvent(new CustomEvent('lw-admin-ready', { detail: window.LYVORK_ADMIN }));
    };

    if (!auth) {
      const s = DEMO ? demoSession.get() : null;
      if (!s) { toLogin(); return; }
      showUser(s.email, '', s.lastSignIn, s.created, true);
      $$('.js-logout').forEach(btn => btn.addEventListener('click', () => { demoSession.clear(); toLogin(); }));
    } else {
      auth.onAuthStateChanged(async user => {
        if (!user) { toLogin(); return; }
        if (!isAdmin(user)) { await auth.signOut(); toLogin(); return; }
        showUser(user.email || '', user.displayName, user.metadata.lastSignInTime, user.metadata.creationTime, false);
      });
      $$('.js-logout').forEach(btn => btn.addEventListener('click', async () => {
        btn.disabled = true;
        try { await auth.signOut(); } finally { toLogin(); }
      }));
    }

    // Spotlight on KPI cards
    $$('.spot').forEach(el => el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));

    // Mobile sidebar
    const body = document.body;
    $('#sideToggle')?.addEventListener('click', () => body.classList.add('side-open'));
    $('#dashScrim')?.addEventListener('click', () => body.classList.remove('side-open'));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') body.classList.remove('side-open'); });
  }

  if (page === 'login') initLogin();
  if (page === 'dashboard' || page === 'config') initDashboard();
})();
