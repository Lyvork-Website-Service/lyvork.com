/* ==========================================================================
   lyvork content store: where edited website content is saved / loaded.
   - Firebase connected  → Cloud Firestore, document  site/content
                           (every visitor sees changes immediately)
   - Not connected (demo) → this browser's localStorage
                           (only this browser sees changes)
   Saved content is merged OVER the defaults in site-content.js, so new
   fields added in future updates always have a value.
   ========================================================================== */
window.LyvorkStore = (() => {
  'use strict';

  const KEY_LOCAL = 'lw-site-content';     // demo-mode published content
  const KEY_CACHE = 'lw-site-cache';       // last content fetched from Firestore
  const KEY_DRAFT = 'lw-preview-draft';    // unsaved editor draft for the live preview
  const DOC_PATH = ['site', 'content'];
  const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';

  const clone = o => JSON.parse(JSON.stringify(o));
  const isObj = v => !!v && typeof v === 'object' && !Array.isArray(v);

  /** Deep-merge: objects merge key by key, arrays and plain values are replaced. */
  function merge(base, over) {
    if (!isObj(over)) return clone(base);
    const out = clone(base);
    Object.keys(over).forEach(k => {
      if (over[k] === undefined) return;
      out[k] = isObj(over[k]) && isObj(out[k]) ? merge(out[k], over[k]) : clone(over[k]);
    });
    return out;
  }

  const defaults = () => clone(window.LYVORK_DEFAULT_CONTENT || {});

  const fbCfg = window.LYVORK_FIREBASE_CONFIG || {};
  const cloud = !!fbCfg.apiKey && !String(fbCfg.apiKey).startsWith('YOUR_');

  const local = {
    get(key) { try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; } },
    set(key, v) { try { localStorage.setItem(key, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del(key) { try { localStorage.removeItem(key); } catch (e) { /* ignore */ } }
  };

  /* ---------- Firestore (loaded on demand) ---------- */
  const loadScript = src => new Promise((res, rej) => {
    if (document.querySelector(`script[src="${src}"]`)) { res(); return; }
    const s = document.createElement('script');
    s.src = src; s.onload = res; s.onerror = () => rej(new Error('Could not load ' + src));
    document.head.appendChild(s);
  });
  let dbPromise = null;
  function db() {
    if (!cloud) return Promise.reject(new Error('Firebase is not configured'));
    if (!dbPromise) {
      dbPromise = (async () => {
        if (!window.firebase || !window.firebase.initializeApp) await loadScript(SDK + 'firebase-app-compat.js');
        if (!window.firebase.firestore) await loadScript(SDK + 'firebase-firestore-compat.js');
        if (!firebase.apps.length) firebase.initializeApp(fbCfg);
        return firebase.firestore();
      })();
    }
    return dbPromise;
  }
  const docRef = async () => (await db()).collection(DOC_PATH[0]).doc(DOC_PATH[1]);
  const withTimeout = (p, ms) => Promise.race([p, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), ms))]);

  /**
   * Load the published content (merged over the defaults).
   * @returns {Promise<{content:object, meta:object|null, source:string}>}
   */
  async function loadPublished({ timeout = 3000 } = {}) {
    const base = defaults();
    if (cloud) {
      try {
        const snap = await withTimeout((await docRef()).get(), timeout);
        const data = snap.exists ? snap.data() : null;
        local.set(KEY_CACHE, data);
        return { content: merge(base, data && data.content), meta: data ? data.meta || null : null, source: data ? 'cloud' : 'defaults' };
      } catch (err) {
        console.warn('[lyvork] Using cached content:', err.message);
        const cached = local.get(KEY_CACHE);
        return { content: merge(base, cached && cached.content), meta: cached ? cached.meta || null : null, source: cached ? 'cache' : 'defaults' };
      }
    }
    const saved = local.get(KEY_LOCAL);
    return { content: merge(base, saved && saved.content), meta: saved ? saved.meta || null : null, source: saved ? 'local' : 'defaults' };
  }

  /** Save (publish) content. Throws on failure. */
  async function save(content, meta) {
    const record = { content: clone(content), meta: Object.assign({ savedAt: new Date().toISOString() }, meta || {}) };
    if (cloud) {
      await (await docRef()).set(record);
      local.set(KEY_CACHE, record);
    } else if (!local.set(KEY_LOCAL, record)) {
      throw new Error('This browser blocked saving (storage full or private mode).');
    }
    return record.meta;
  }

  /** Remove all saved changes → website goes back to the defaults. */
  async function reset() {
    if (cloud) { await (await docRef()).delete(); local.del(KEY_CACHE); }
    else local.del(KEY_LOCAL);
  }

  return {
    mode: cloud ? 'cloud' : 'local',
    merge, defaults, clone,
    loadPublished, save, reset,
    setDraft: c => local.set(KEY_DRAFT, c),
    getDraft: () => local.get(KEY_DRAFT),
    clearDraft: () => local.del(KEY_DRAFT)
  };
})();
