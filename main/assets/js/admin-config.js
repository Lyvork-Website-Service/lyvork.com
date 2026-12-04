/* ==========================================================================
   lyvork admin: website configuration editor (admin/config.html)
   The form is generated from SCHEMA below. Each field points at a path in the
   content object (see assets/js/site-content.js).
   ========================================================================== */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const Store = window.LyvorkStore;
  const SERVICE_KEYS = ['business', 'store', 'redesign', 'maintenance', 'custom'];
  const SVC_NAMES = { business: 'Business Website', store: 'Online Store', redesign: 'Redesign', maintenance: 'Maintenance', custom: 'Custom Solution' };
  const inr = n => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN');

  /* ======================================================================
     SCHEMA
     ====================================================================== */
  const HL = 'Wrap words in *stars* to give them the gradient colour.';
  const TOK = 'You can use {brand}, {phone}, {email}, {price.business}, {price.store}, {price.redesign}, {price.custom}, {plan.basic}…';
  const ICON_HELP = 'A Bootstrap icon name, e.g. bi-star, bi-phone, bi-rocket-takeoff (see icons.getbootstrap.com).';

  const f = (type, path, label, extra = {}) => Object.assign({ type, path, label }, extra);
  const head = (key, { lead = true } = {}) => ({
    title: 'Section heading',
    fields: [
      f('text', `${key}.eyebrow`, 'Small label above the title'),
      f('text', `${key}.title`, 'Title', { required: true, help: HL }),
      ...(lead ? [f('textarea', `${key}.lead`, 'Intro text', { rows: 2, help: TOK })] : [])
    ]
  });

  const SCHEMA = [
    {
      id: 'general', label: 'General', icon: 'bi-sliders',
      groups: [
        {
          title: 'Business details',
          fields: [
            f('text', 'brand.name', 'Company name', { required: true, help: 'Shown in the logo, footer and messages. Use {brand} anywhere to insert it.' }),
            f('textarea', 'brand.footerAbout', 'Footer description', { rows: 2 }),
            f('text', 'brand.copyright', 'Copyright text'),
            f('text', 'brand.crafted', 'Footer tagline', { help: 'Type ♥ to show the heart icon.' }),
            f('text', 'nav.cta', 'Main button text ("Start a project")', { required: true })
          ]
        },
        {
          title: 'Contact details',
          fields: [
            f('text', 'contact.phoneDisplay', 'Phone number (as shown)', { required: true, placeholder: '+91 90427 02919' }),
            f('tel', 'contact.whatsapp', 'WhatsApp number', { required: true, kind: 'whatsapp', placeholder: '919042702919', help: 'Country code + number, digits only (India: 91…). All WhatsApp buttons use this.' }),
            f('email', 'contact.email', 'Email address', { required: true, kind: 'email', help: 'All email buttons and the contact form fallback use this.' }),
            f('text', 'contact.hours', 'Working hours'),
            f('text', 'contact.location', 'Location'),
            f('text', 'contact.waGreeting', 'Floating WhatsApp button message', { help: TOK })
          ]
        },
        {
          title: 'Social links',
          note: 'Paste full links (https://…). Leave empty if you don\'t have one yet.',
          fields: [
            f('url', 'social.instagram', 'Instagram', { kind: 'url', placeholder: 'https://instagram.com/…' }),
            f('url', 'social.linkedin', 'LinkedIn', { kind: 'url', placeholder: 'https://linkedin.com/company/…' }),
            f('url', 'social.x', 'X (Twitter)', { kind: 'url', placeholder: 'https://x.com/…' }),
            f('url', 'social.facebook', 'Facebook', { kind: 'url', placeholder: 'https://facebook.com/…' })
          ]
        },
        {
          title: 'Search engines (SEO)',
          fields: [
            f('text', 'seo.title', 'Browser tab / Google title', { required: true, max: 70, help: 'Best under 60 characters.' }),
            f('textarea', 'seo.description', 'Google description', { rows: 3, max: 170, help: 'Best between 120 and 160 characters.' })
          ]
        }
      ]
    },
    {
      id: 'hero', label: 'Homepage Banner', icon: 'bi-stars',
      groups: [
        {
          title: 'Availability badge',
          fields: [
            f('toggle', 'hero.showBadge', 'Show the "Available for new projects" badge'),
            f('text', 'hero.badge', 'Badge text'),
            f('text', 'hero.badgeCta', 'Badge button text')
          ]
        },
        {
          title: 'Headline',
          fields: [
            f('text', 'hero.line1', 'Line 1', { required: true }),
            f('text', 'hero.line2', 'Line 2', { help: HL }),
            f('text', 'hero.line3', 'Line 3'),
            f('text', 'hero.typedLabel', 'Text before the typing words'),
            f('lines', 'hero.typedWords', 'Typing words (one per line)', { rows: 5 }),
            f('textarea', 'hero.lead', 'Intro paragraph', { rows: 3, help: TOK })
          ]
        },
        {
          title: 'Buttons & trust line',
          fields: [
            f('text', 'hero.cta1', 'Main button', { required: true }),
            f('text', 'hero.cta2', 'Second button'),
            f('text', 'hero.rating', 'Rating'),
            f('text', 'hero.trust', 'Trust line')
          ]
        },
        {
          title: 'Technology strip',
          fields: [
            f('text', 'marquee.label', 'Label'),
            f('lines', 'marquee.items', 'Technologies (one per line)', { rows: 6 })
          ]
        }
      ]
    },
    {
      id: 'services', label: 'Services', icon: 'bi-grid-3x3-gap',
      groups: [head('services')].concat(SERVICE_KEYS.map(k => ({
        title: SVC_NAMES[k],
        collapsible: true,
        fields: [
          f('text', `services.items.${k}.title`, 'Service name', { required: true }),
          f('text', `services.items.${k}.navLabel`, 'Short name (footer menu)'),
          f('textarea', `services.items.${k}.short`, 'Card description', { rows: 2 }),
          f('lines', `services.items.${k}.tags`, 'Card tags (one per line)', { rows: 3 }),
          f('text', `services.items.${k}.tagline`, 'Popup tagline'),
          f('textarea', `services.items.${k}.desc`, 'Popup description', { rows: 3 }),
          f('lines', `services.items.${k}.features`, '"What you get" list (one per line)', { rows: 6 }),
          f('textarea', `services.items.${k}.benefit`, 'Why it matters', { rows: 2 }),
          f('text', `services.items.${k}.exampleName`, 'Example project name'),
          f('text', `services.items.${k}.exampleResult`, 'Example project result'),
          f('text', `services.items.${k}.time`, 'Timeline'),
          f('text', `services.items.${k}.priceLabel`, '"Starting at" price (optional)', { placeholder: 'Leave empty to use the Pricing tab automatically', help: 'Normally leave this empty. The price then comes from the Pricing tab and stays in sync.' })
        ]
      })))
    },
    {
      id: 'pricing', label: 'Pricing', icon: 'bi-currency-rupee', star: true,
      groups: [
        { title: 'Starting prices at a glance', widget: 'priceSummary' },
        ...['business', 'store', 'redesign', 'custom'].map(k => ({
          title: SVC_NAMES[k] + ' price',
          fields: [
            f('money', `pricing.services.${k}.base`, 'Base price', { required: true, min: 0 }),
            f('number', `pricing.services.${k}.included`, `${k === 'custom' ? 'Modules' : 'Pages'} included in base price`, { required: true, min: 0, step: 1 }),
            f('money', `pricing.services.${k}.perUnit`, `Price per extra ${k === 'custom' ? 'module' : 'page'}`, { required: true, min: 0 }),
            f('text', `pricing.services.${k}.unit`, 'Unit name', { placeholder: 'pages' }),
            f('text', `pricing.services.${k}.option`, 'Button label in the calculator'),
            f('text', `pricing.services.${k}.label`, 'Name in the estimate breakdown')
          ]
        })),
        {
          title: 'Maintenance care plans (monthly)',
          note: 'The maintenance "starting at" price is the cheapest plan.',
          fields: [
            f('text', 'pricing.services.maintenance.option', 'Button label in the calculator'),
            f('text', 'pricing.services.maintenance.label', 'Name in the estimate breakdown'),
            f('list', 'pricing.plans', 'Plans', {
              addLabel: 'Add plan', keyPrefix: 'plan', min: 1,
              title: it => `${it.name || 'Plan'} · ${inr(it.price)}/mo${it.popular ? ' · Popular' : ''}`,
              blank: () => ({ key: '', name: 'New plan', lineName: 'New care plan', price: 2999, desc: '', popular: false }),
              fields: [
                f('text', 'name', 'Plan name', { required: true }),
                f('money', 'price', 'Price per month', { required: true, min: 0 }),
                f('text', 'desc', 'What\'s included (short)'),
                f('text', 'lineName', 'Name in the estimate breakdown'),
                f('toggle', 'popular', 'Show the "Popular" badge')
              ]
            })
          ]
        },
        {
          title: 'Extra features (add-ons)',
          fields: [
            f('list', 'pricing.features', 'Features', {
              addLabel: 'Add feature', keyPrefix: 'feature',
              title: it => `${it.name || 'Feature'} · ${inr(it.price)}${it.includedInStore ? ' · included in stores' : ''}`,
              blank: () => ({ key: '', name: 'New feature', short: 'New feature', icon: 'bi-plus-circle', price: 2000, includedInStore: false, preselected: false }),
              fields: [
                f('text', 'name', 'Feature name', { required: true }),
                f('money', 'price', 'Price', { required: true, min: 0 }),
                f('text', 'short', 'Button label (short)'),
                f('icon', 'icon', 'Icon', { help: ICON_HELP }),
                f('toggle', 'includedInStore', 'Included free in every online store'),
                f('toggle', 'preselected', 'Ticked by default')
              ]
            })
          ]
        },
        {
          title: 'Online store: product range',
          fields: [
            f('list', 'pricing.products', 'Product tiers', {
              addLabel: 'Add tier', min: 1,
              title: it => `${it.label || 'Tier'} · ${Number(it.price) ? '+' + inr(it.price) : 'included'}`,
              blank: () => ({ label: 'New tier', price: 0 }),
              fields: [
                f('text', 'label', 'Label', { required: true, placeholder: 'e.g. 50 – 250' }),
                f('money', 'price', 'Extra price', { min: 0, help: '0 = included in the base price.' })
              ]
            }),
            f('text', 'pricing.productsLineLabel', 'Name in the estimate breakdown')
          ]
        },
        {
          title: 'Calculator rules',
          fields: [
            f('percent', 'pricing.expressPct', 'Express delivery surcharge', { required: true, min: 0, max: 200 }),
            f('percent', 'pricing.rangePct', 'Estimate range width', { required: true, min: 0, max: 100, help: 'The "to" price = "from" price + this %. 0 shows a single price.' }),
            f('select', 'pricing.roundTo', 'Round estimates to the nearest', { options: [[1, '₹1'], [100, '₹100'], [500, '₹500'], [1000, '₹1,000']], number: true }),
            f('number', 'pricing.maxPages', 'Maximum pages on the slider', { required: true, min: 2, max: 100, step: 1 }),
            f('number', 'pricing.defaultPages', 'Pages selected by default', { required: true, min: 1, max: 100, step: 1 }),
            f('textarea', 'pricing.note', 'Note under the estimate', { rows: 2 })
          ]
        },
        {
          title: 'Calculator section text',
          fields: [
            f('text', 'quote.eyebrow', 'Small label'),
            f('text', 'quote.title', 'Title', { required: true, help: HL }),
            f('textarea', 'quote.lead', 'Intro text', { rows: 2 }),
            f('text', 'quote.waButton', 'WhatsApp button'),
            f('text', 'quote.emailButton', 'Email button')
          ]
        }
      ]
    },
    {
      id: 'why', label: 'Why us', icon: 'bi-trophy',
      groups: [
        head('why'),
        {
          title: 'Key points',
          fields: [f('list', 'why.points', 'Points', {
            addLabel: 'Add point', title: it => it.title || 'Point',
            blank: () => ({ icon: 'bi-check2-circle', title: 'New point', text: '' }),
            fields: [f('text', 'title', 'Title', { required: true }), f('textarea', 'text', 'Description', { rows: 2 }), f('icon', 'icon', 'Icon', { help: ICON_HELP })]
          })]
        },
        {
          title: 'Number counters',
          fields: [f('list', 'why.stats', 'Counters', {
            addLabel: 'Add counter', title: it => `${it.value}${it.suffix || ''} · ${it.label || ''}`,
            blank: () => ({ icon: 'bi-star', value: 10, suffix: '+', label: 'New counter', bar: 80 }),
            fields: [
              f('number', 'value', 'Number', { required: true, min: 0 }),
              f('text', 'suffix', 'After the number', { placeholder: '+, %, days…' }),
              f('text', 'label', 'Label', { required: true }),
              f('percent', 'bar', 'Bar fill', { min: 0, max: 100 }),
              f('icon', 'icon', 'Icon', { help: ICON_HELP })
            ]
          })]
        },
        {
          title: 'Google Lighthouse scores',
          fields: [
            f('list', 'why.scores', 'Scores', {
              addLabel: 'Add score', title: it => `${it.label || 'Score'} · ${it.value}`,
              blank: () => ({ value: 100, label: 'New score' }),
              fields: [f('number', 'value', 'Score (0–100)', { required: true, min: 0, max: 100 }), f('text', 'label', 'Label', { required: true })]
            }),
            f('text', 'why.scoresNote', 'Note under the scores')
          ]
        }
      ]
    },
    {
      id: 'process', label: 'Process', icon: 'bi-signpost-split',
      groups: [
        head('process'),
        {
          title: 'Steps',
          fields: [f('list', 'process.steps', 'Steps', {
            addLabel: 'Add step', min: 1, title: (it, i) => `${String(i + 1).padStart(2, '0')} · ${it.title || 'Step'}`,
            blank: () => ({ icon: 'bi-circle', time: '', title: 'New step', text: '' }),
            fields: [f('text', 'title', 'Step name', { required: true }), f('text', 'time', 'Time label', { placeholder: 'Day 1' }), f('textarea', 'text', 'Description', { rows: 2 }), f('icon', 'icon', 'Icon', { help: ICON_HELP })]
          })]
        }
      ]
    },
    {
      id: 'work', label: 'Portfolio', icon: 'bi-images',
      groups: [
        head('work', { lead: false }),
        {
          title: 'Projects',
          note: 'Sample projects are placeholders. Replace them with real client work before launch.',
          fields: [f('list', 'work.projects', 'Projects', {
            addLabel: 'Add project', title: it => it.name || 'Project',
            blank: () => ({ name: 'New project', categories: ['business'], catLabel: 'Business website', desc: '', result: '', resultIcon: 'bi-graph-up-arrow', mock: 'site', c1: '#5B45F5', c2: '#1EBBE8' }),
            fields: [
              f('text', 'name', 'Project name', { required: true }),
              f('checks', 'categories', 'Filter categories', { options: [['business', 'Business'], ['store', 'Store'], ['redesign', 'Redesign'], ['custom', 'Custom']] }),
              f('text', 'catLabel', 'Category label'),
              f('textarea', 'desc', 'Description', { rows: 2 }),
              f('text', 'result', 'Result (shown on hover)'),
              f('select', 'mock', 'Thumbnail style', { options: [['site', 'Website'], ['store', 'Product grid'], ['profile', 'Company profile'], ['shop', 'Shop with banner'], ['dashboard', 'Dashboard']] }),
              f('color', 'c1', 'Colour 1'),
              f('color', 'c2', 'Colour 2'),
              f('icon', 'resultIcon', 'Result icon', { help: ICON_HELP })
            ]
          })]
        }
      ]
    },
    {
      id: 'redesign', label: 'Before / after', icon: 'bi-layout-split',
      groups: [
        head('redesign'),
        {
          title: 'Results under the slider',
          fields: [f('list', 'redesign.stats', 'Results', {
            addLabel: 'Add result', title: it => `${it.value} · ${it.label}`,
            blank: () => ({ icon: 'bi-graph-up-arrow', value: '', label: '' }),
            fields: [f('text', 'value', 'Value', { required: true }), f('text', 'label', 'Label'), f('icon', 'icon', 'Icon', { help: ICON_HELP })]
          })]
        }
      ]
    },
    {
      id: 'testimonials', label: 'Testimonials', icon: 'bi-chat-quote',
      groups: [
        head('testimonials', { lead: false }),
        {
          title: 'Client reviews',
          note: 'Use real reviews only. Sample reviews must be replaced before launch.',
          fields: [f('list', 'testimonials.items', 'Reviews', {
            addLabel: 'Add review', title: it => `${it.name || 'Client'} · ${'★'.repeat(Math.max(0, Math.min(5, Number(it.stars) || 0)))}`,
            blank: () => ({ quote: '', name: '', role: '', initials: '', stars: 5, c1: '#5B45F5', c2: '#3B82F6' }),
            fields: [
              f('textarea', 'quote', 'Review', { rows: 3, required: true }),
              f('text', 'name', 'Name', { required: true }),
              f('text', 'role', 'Role & company'),
              f('text', 'initials', 'Initials (avatar)', { max: 3 }),
              f('select', 'stars', 'Stars', { options: [[5, '★★★★★'], [4, '★★★★'], [3, '★★★'], [2, '★★'], [1, '★']], number: true }),
              f('color', 'c1', 'Avatar colour 1'),
              f('color', 'c2', 'Avatar colour 2')
            ]
          })]
        }
      ]
    },
    {
      id: 'faq', label: 'FAQ', icon: 'bi-question-circle',
      groups: [
        Object.assign(head('faq'), { fields: head('faq').fields.concat([f('text', 'faq.button', 'WhatsApp button text')]) }),
        {
          title: 'Questions',
          fields: [f('list', 'faq.items', 'Questions', {
            addLabel: 'Add question', title: it => it.q || 'Question',
            blank: () => ({ q: 'New question?', a: '' }),
            fields: [
              f('text', 'q', 'Question', { required: true }),
              f('textarea', 'a', 'Answer', { rows: 4, required: true, help: 'Links: [text](#quote). ' + TOK })
            ]
          })]
        }
      ]
    },
    {
      id: 'contact', label: 'Contact & footer', icon: 'bi-envelope-paper',
      groups: [
        head('contactSection'),
        {
          title: 'Contact cards & form',
          fields: [
            f('text', 'contactSection.waLabel', 'WhatsApp card label'),
            f('text', 'contactSection.emailLabel', 'Email card label'),
            f('text', 'contactSection.hoursLabel', 'Working hours card label'),
            f('lines', 'contactSection.budgets', 'Budget options (one per line)', { rows: 5 }),
            f('text', 'contactSection.privacyNote', 'Privacy note'),
            f('text', 'contactSection.submit', 'Send button'),
            f('text', 'contactSection.successTitle', 'Success title'),
            f('textarea', 'contactSection.successText', 'Success message', { rows: 2 })
          ]
        },
        {
          title: 'Call-to-action banner',
          fields: [
            f('text', 'cta.title', 'Title', { required: true }),
            f('textarea', 'cta.text', 'Text', { rows: 2 }),
            f('text', 'cta.button', 'Main button'),
            f('text', 'cta.waButton', 'WhatsApp button')
          ]
        }
      ]
    }
  ];

  /* ======================================================================
     STATE + PATH HELPERS
     ====================================================================== */
  let saved = null;       // last published content
  let draft = null;       // what the admin is editing
  let meta = null;        // last save info
  let activeTab = 'pricing';
  const openItems = new Set();

  const clone = o => JSON.parse(JSON.stringify(o));
  const getPath = (obj, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
  function setPath(obj, path, value) {
    const keys = path.split('.');
    let o = obj;
    keys.slice(0, -1).forEach(k => { if (o[k] == null || typeof o[k] !== 'object') o[k] = {}; o = o[k]; });
    o[keys[keys.length - 1]] = value;
  }
  const dirty = () => JSON.stringify(draft) !== JSON.stringify(saved);
  const slug = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  /* ======================================================================
     VALIDATION
     ====================================================================== */
  function validate(field, value) {
    const empty = value == null || (typeof value === 'string' && !value.trim()) || (Array.isArray(value) && !value.length);
    if (field.required && empty && field.type !== 'toggle') return 'This field is required.';
    if (empty) return '';
    if (['money', 'number', 'percent'].includes(field.type)) {
      const n = Number(value);
      if (!Number.isFinite(n)) return 'Please enter a number.';
      if (field.min != null && n < field.min) return `Must be ${field.min} or more.`;
      if (field.max != null && n > field.max) return `Must be ${field.max} or less.`;
      if (field.step === 1 && !Number.isInteger(n)) return 'Please enter a whole number.';
    }
    if (field.kind === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value).trim())) return 'Please enter a valid email address.';
    if (field.kind === 'whatsapp' && !/^\d{8,15}$/.test(String(value).replace(/[\s+-]/g, ''))) return 'Digits only, with country code (e.g. 919042702919).';
    if (field.kind === 'url' && !/^https?:\/\/\S+\.\S+/.test(String(value).trim())) return 'Must start with https://';
    if (field.type === 'icon' && !/^bi-[a-z0-9-]+$/.test(String(value).trim())) return 'Use an icon name like bi-star.';
    if (field.max && typeof value === 'string' && value.length > field.max && field.type !== 'number') return `Keep it under ${field.max} characters (${value.length} now).`;
    if (field.type === 'list' && field.min && value.length < field.min) return `Keep at least ${field.min}.`;
    return '';
  }

  /** Walk every field (including list items) with its current value. */
  function walk(cb) {
    SCHEMA.forEach(tab => tab.groups.forEach(g => (g.fields || []).forEach(fd => {
      const v = getPath(draft, fd.path);
      cb(fd, v, tab, fd.path);
      if (fd.type === 'list' && Array.isArray(v)) {
        v.forEach((item, i) => fd.fields.forEach(sub => cb(sub, item[sub.path], tab, `${fd.path}.${i}.${sub.path}`)));
      }
    })));
  }
  function allErrors() {
    const errs = [];
    walk((fd, v, tab, path) => { const m = validate(fd, v); if (m) errs.push({ tab: tab.id, path, label: fd.label, msg: m }); });
    // cross-field rule
    if (Number(draft.pricing.defaultPages) > Number(draft.pricing.maxPages)) {
      errs.push({ tab: 'pricing', path: 'pricing.defaultPages', label: 'Pages selected by default', msg: 'Can\'t be more than the maximum pages.' });
    }
    return errs;
  }

  /* ======================================================================
     RENDERING
     ====================================================================== */
  const tabsEl = $('#cfgTabs'), panel = $('#cfgPanel'), sideTabs = $('#cfgSideTabs');

  function renderTabs() {
    const errsByTab = {};
    allErrors().forEach(e => { errsByTab[e.tab] = (errsByTab[e.tab] || 0) + 1; });
    const html = SCHEMA.map(t => `<button type="button" role="tab" class="cfg-tab${t.id === activeTab ? ' active' : ''}" data-tab="${t.id}" aria-selected="${t.id === activeTab}">` +
      `<i class="bi ${t.icon}"></i><span>${t.label}</span>${t.star ? '<em class="cfg-star">★</em>' : ''}${errsByTab[t.id] ? `<b class="cfg-err-count">${errsByTab[t.id]}</b>` : ''}</button>`).join('');
    tabsEl.innerHTML = html;
    sideTabs.innerHTML = SCHEMA.map(t => `<a href="#${t.id}" data-tab="${t.id}" class="${t.id === activeTab ? 'active' : ''}"><i class="bi ${t.icon}"></i> ${t.label}${errsByTab[t.id] ? ` <em class="err">${errsByTab[t.id]}</em>` : ''}</a>`).join('');
  }

  function renderPanel() {
    const tab = SCHEMA.find(t => t.id === activeTab);
    panel.innerHTML = '';
    tab.groups.forEach((g, gi) => {
      const box = document.createElement('section');
      box.className = 'cfg-group' + (g.collapsible ? ' collapsible' : '');
      const gid = `${tab.id}-${gi}`;
      const open = !g.collapsible || openItems.has(gid);
      box.innerHTML = `<header class="cfg-group-head"${g.collapsible ? ` role="button" tabindex="0" aria-expanded="${open}"` : ''}><h2>${esc(g.title)}</h2>${g.collapsible ? '<i class="bi bi-chevron-down"></i>' : ''}</header>` +
        (g.note ? `<p class="cfg-note"><i class="bi bi-info-circle"></i> ${esc(g.note)}</p>` : '');
      if (!open) box.classList.add('closed');
      if (g.collapsible) {
        const h = box.querySelector('.cfg-group-head');
        const toggle = () => { box.classList.toggle('closed'); const o = !box.classList.contains('closed'); h.setAttribute('aria-expanded', o); o ? openItems.add(gid) : openItems.delete(gid); };
        h.addEventListener('click', toggle);
        h.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      }
      const body = document.createElement('div');
      body.className = 'cfg-group-body';
      if (g.widget === 'priceSummary') body.appendChild(priceSummary());
      (g.fields || []).forEach(fd => body.appendChild(fd.type === 'list' ? listField(fd) : fieldEl(fd, fd.path, getPath(draft, fd.path))));
      box.appendChild(body);
      panel.appendChild(box);
    });
  }

  /** Build one input. `path` is the absolute content path. */
  function fieldEl(fd, path, value, onAfter) {
    const wrap = document.createElement('div');
    wrap.className = `cfg-field t-${fd.type}`;
    wrap.dataset.path = path;
    const id = 'f_' + path.replace(/[^a-z0-9]/gi, '_');
    const msg = validate(fd, value);
    let control = '';
    const ph = fd.placeholder ? ` placeholder="${esc(fd.placeholder)}"` : '';
    switch (fd.type) {
      case 'textarea':
        control = `<textarea id="${id}" class="cfg-input" rows="${fd.rows || 3}"${ph}>${esc(value)}</textarea>`; break;
      case 'lines':
        control = `<textarea id="${id}" class="cfg-input" rows="${fd.rows || 4}"${ph}>${esc((value || []).join('\n'))}</textarea>`; break;
      case 'money':
        control = `<div class="cfg-affix"><span>₹</span><input id="${id}" class="cfg-input" type="number" inputmode="decimal" min="${fd.min ?? ''}" step="1" value="${esc(value)}"><em class="cfg-fmt">${value !== '' && value != null ? inr(value) : ''}</em></div>`; break;
      case 'percent':
        control = `<div class="cfg-affix suffix"><input id="${id}" class="cfg-input" type="number" inputmode="decimal" min="${fd.min ?? ''}" max="${fd.max ?? ''}" step="1" value="${esc(value)}"><span>%</span></div>`; break;
      case 'number':
        control = `<input id="${id}" class="cfg-input" type="number" inputmode="decimal" min="${fd.min ?? ''}" max="${fd.max ?? ''}" step="${fd.step || 'any'}" value="${esc(value)}">`; break;
      case 'toggle':
        control = `<label class="cfg-switch"><input id="${id}" type="checkbox"${value ? ' checked' : ''}><span class="track"><span class="knob"></span></span><span class="lbl">${esc(fd.label)}</span></label>`; break;
      case 'select':
        control = `<select id="${id}" class="cfg-input">${fd.options.map(([v, l]) => `<option value="${esc(v)}"${String(v) === String(value) ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`; break;
      case 'checks':
        control = `<div class="cfg-checks">${fd.options.map(([v, l]) => `<label class="chip-check"><input type="checkbox" value="${esc(v)}"${(value || []).includes(v) ? ' checked' : ''}><span>${esc(l)}</span></label>`).join('')}</div>`; break;
      case 'color':
        control = `<div class="cfg-color"><input id="${id}" type="color" value="${/^#[0-9a-f]{6}$/i.test(value || '') ? value : '#5b45f5'}"><input class="cfg-input" type="text" value="${esc(value)}" aria-label="${esc(fd.label)} hex code"></div>`; break;
      case 'icon':
        control = `<div class="cfg-affix"><span><i class="bi ${/^bi-[a-z0-9-]+$/.test(value || '') ? value : 'bi-question-square'}"></i></span><input id="${id}" class="cfg-input" type="text" value="${esc(value)}" spellcheck="false"></div>`; break;
      default:
        control = `<input id="${id}" class="cfg-input" type="${['email', 'url', 'tel'].includes(fd.type) ? fd.type : 'text'}" value="${esc(value)}"${ph}${fd.type === 'tel' ? ' inputmode="numeric"' : ''}>`;
    }
    const label = fd.type === 'toggle' ? '' : `<label class="cfg-label" for="${id}">${esc(fd.label)}${fd.required ? ' <i class="req">*</i>' : ''}</label>`;
    const counter = fd.max && ['text', 'textarea'].includes(fd.type) ? `<small class="cfg-count">${String(value || '').length}/${fd.max}</small>` : '';
    wrap.innerHTML = label + control + `<div class="cfg-msg">${esc(msg)}</div>` + (fd.help ? `<small class="cfg-help">${esc(fd.help)}</small>` : '') + counter;
    if (msg) wrap.classList.add('invalid');

    const read = () => {
      if (fd.type === 'toggle') return $('input', wrap).checked;
      if (fd.type === 'checks') return $$('input:checked', wrap).map(i => i.value);
      if (fd.type === 'lines') return $('textarea', wrap).value.split('\n').map(s => s.trim()).filter(Boolean);
      if (fd.type === 'color') return $('input[type="text"]', wrap).value.trim();
      const raw = $('.cfg-input', wrap).value;
      if (['money', 'number', 'percent'].includes(fd.type) || fd.number) return raw === '' ? '' : Number(raw);
      return raw;
    };
    const onChange = () => {
      const v = read();
      setPath(draft, path, v);
      const m = validate(fd, v);
      wrap.classList.toggle('invalid', !!m);
      $('.cfg-msg', wrap).textContent = m;
      if (fd.type === 'money') $('.cfg-fmt', wrap).textContent = v !== '' ? inr(v) : '';
      if (fd.type === 'icon') $('.cfg-affix span i', wrap).className = 'bi ' + (/^bi-[a-z0-9-]+$/.test(v) ? v : 'bi-question-square');
      const cnt = $('.cfg-count', wrap); if (cnt) cnt.textContent = `${String(v || '').length}/${fd.max}`;
      if (onAfter) onAfter();
      changed(path);
    };
    if (fd.type === 'color') {
      const picker = $('input[type="color"]', wrap), text = $('input[type="text"]', wrap);
      picker.addEventListener('input', () => { text.value = picker.value; onChange(); });
      text.addEventListener('input', () => { if (/^#[0-9a-f]{6}$/i.test(text.value)) picker.value = text.value; onChange(); });
    } else {
      wrap.addEventListener('input', onChange);
      wrap.addEventListener('change', onChange);
    }
    return wrap;
  }

  /** Repeatable list of items (cards that can be added, moved, removed). */
  function listField(fd) {
    const wrap = document.createElement('div');
    wrap.className = 'cfg-list';
    wrap.dataset.path = fd.path;
    const render = () => {
      const items = getPath(draft, fd.path) || [];
      wrap.innerHTML = '';
      const msg = validate(fd, items);
      if (msg) wrap.insertAdjacentHTML('beforeend', `<div class="cfg-msg show">${esc(msg)}</div>`);
      items.forEach((item, i) => {
        const card = document.createElement('div');
        const oid = `${fd.path}.${i}`;
        const errs = fd.fields.some(sub => validate(sub, item[sub.path]));
        card.className = 'cfg-item' + (openItems.has(oid) || errs ? ' open' : '') + (errs ? ' has-error' : '');
        card.innerHTML = `<div class="cfg-item-head"><button type="button" class="cfg-item-title" aria-expanded="${card.classList.contains('open')}"><i class="bi bi-chevron-right"></i><span></span></button>` +
          `<div class="cfg-item-actions"><button type="button" data-act="up" aria-label="Move up"${i === 0 ? ' disabled' : ''}><i class="bi bi-arrow-up"></i></button>` +
          `<button type="button" data-act="down" aria-label="Move down"${i === items.length - 1 ? ' disabled' : ''}><i class="bi bi-arrow-down"></i></button>` +
          `<button type="button" data-act="copy" aria-label="Duplicate"><i class="bi bi-copy"></i></button>` +
          `<button type="button" data-act="del" class="danger" aria-label="Delete"${fd.min && items.length <= fd.min ? ' disabled' : ''}><i class="bi bi-trash3"></i></button></div></div>` +
          '<div class="cfg-item-body"></div>';
        const titleSpan = $('.cfg-item-title span', card);
        const setTitle = () => {
          const cur = getPath(draft, fd.path)[i];
          titleSpan.textContent = fd.title ? fd.title(cur, i) : `Item ${i + 1}`;
          card.classList.toggle('has-error', fd.fields.some(sub => validate(sub, cur[sub.path])));
        };
        setTitle();
        const body = $('.cfg-item-body', card);
        fd.fields.forEach(sub => body.appendChild(fieldEl(sub, `${fd.path}.${i}.${sub.path}`, item[sub.path], setTitle)));
        $('.cfg-item-title', card).addEventListener('click', () => {
          card.classList.toggle('open');
          card.classList.contains('open') ? openItems.add(oid) : openItems.delete(oid);
          $('.cfg-item-title', card).setAttribute('aria-expanded', card.classList.contains('open'));
        });
        $$('.cfg-item-actions button', card).forEach(b => b.addEventListener('click', () => {
          const arr = getPath(draft, fd.path);
          const act = b.dataset.act;
          if (act === 'up' && i > 0) [arr[i - 1], arr[i]] = [arr[i], arr[i - 1]];
          if (act === 'down' && i < arr.length - 1) [arr[i + 1], arr[i]] = [arr[i], arr[i + 1]];
          if (act === 'copy') {
            const c = clone(arr[i]);
            if ('key' in c) c.key = uniqueKey(arr, slug(c.name || fd.keyPrefix));
            arr.splice(i + 1, 0, c);
          }
          if (act === 'del') {
            confirmBox('Delete this item?', `"${titleSpan.textContent}" will be removed when you save.`, 'Delete', () => {
              arr.splice(i, 1); openItems.clear(); render(); changed(fd.path, true);
            });
            return;
          }
          openItems.clear(); render(); changed(fd.path, true);
        }));
        wrap.appendChild(card);
      });
      const add = document.createElement('button');
      add.type = 'button';
      add.className = 'cfg-add';
      add.innerHTML = `<i class="bi bi-plus-lg"></i> ${esc(fd.addLabel || 'Add item')}`;
      add.addEventListener('click', () => {
        const arr = getPath(draft, fd.path) || [];
        const item = fd.blank();
        if ('key' in item) item.key = uniqueKey(arr, slug(item.name) || fd.keyPrefix);
        arr.push(item);
        setPath(draft, fd.path, arr);
        openItems.add(`${fd.path}.${arr.length - 1}`);
        render(); changed(fd.path, true);
        const last = wrap.querySelectorAll('.cfg-item');
        last[last.length - 1]?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        last[last.length - 1]?.querySelector('.cfg-input')?.focus({ preventScroll: true });
      });
      wrap.appendChild(add);
    };
    render();
    return wrap;
  }
  function uniqueKey(arr, base) {
    base = base || 'item';
    let k = base, n = 2;
    while (arr.some(x => x.key === k)) k = `${base}-${n++}`;
    return k;
  }

  /** "Starting prices at a glance" summary card on the Pricing tab. */
  function priceSummary() {
    const el = document.createElement('div');
    el.className = 'cfg-prices';
    const update = () => {
      if (!el.isConnected && el.dataset.mounted) { document.removeEventListener('lw-draft-changed', update); return; }
      el.dataset.mounted = '1';
      const p = draft.pricing;
      const cheapest = Math.min(...(p.plans || []).map(x => Number(x.price) || 0).filter(x => x > 0), Infinity);
      el.innerHTML = SERVICE_KEYS.map(k => {
        const v = k === 'maintenance' ? (Number.isFinite(cheapest) ? inr(cheapest) + '/mo' : '—') : inr((p.services[k] || {}).base);
        return `<div><small>${esc(SVC_NAMES[k])}</small><strong>${k === 'custom' ? 'From ' : ''}${v}</strong></div>`;
      }).join('');
    };
    update();
    document.addEventListener('lw-draft-changed', update);
    return el;
  }

  /* ======================================================================
     CHANGE HANDLING, PREVIEW, STATUS
     ====================================================================== */
  const statusEl = $('#cfgStatus'), btnSave = $('#btnSave'), btnDiscard = $('#btnDiscard');
  function updateStatus() {
    const d = dirty();
    statusEl.classList.toggle('dirty', d);
    const when = meta && meta.savedAt ? new Date(meta.savedAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : null;
    $('.txt', statusEl).textContent = d ? 'Unsaved changes' : (when ? `All changes saved · ${when}${meta.savedBy ? ' by ' + meta.savedBy : ''}` : 'No changes yet: showing the default content');
    btnSave.disabled = !d;
    btnDiscard.disabled = !d;
  }

  let tabsTimer;
  function changed(path, structural) {
    updateStatus();
    document.dispatchEvent(new CustomEvent('lw-draft-changed'));
    clearTimeout(tabsTimer);
    tabsTimer = setTimeout(renderTabs, structural ? 0 : 400); // refresh error counts
    sendPreview();
  }

  /* ---- live preview ---- */
  const frame = $('#previewFrame'), frameWrap = $('#frameWrap'), loading = $('#frameLoading');
  let frameReady = false, previewTimer, reloadTimer;
  function loadFrame() {
    frameReady = false;
    loading.classList.add('show');
    Store.setDraft(draft);
    frame.src = '../index.html?preview=1&t=' + Date.now();
  }
  function sendPreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(() => {
      Store.setDraft(draft);
      if (frameReady && frame.contentWindow) frame.contentWindow.postMessage({ type: 'lw-preview', content: draft }, '*');
    }, 200);
  }
  window.addEventListener('message', e => {
    if (e.source !== frame.contentWindow || !e.data) return;
    if (e.data.type === 'lw-preview-ready') {
      frameReady = true;
      loading.classList.remove('show');
    }
    if (e.data.type === 'lw-preview-applied' && e.data.needsReload) {
      loading.classList.add('show');
      clearTimeout(reloadTimer);
      reloadTimer = setTimeout(loadFrame, 700);
    }
  });
  $('#btnPreviewReload').addEventListener('click', loadFrame);

  // scale the website to fit the preview panel
  function fitFrame() {
    const mobile = $('input[name="device"]:checked').value === 'mobile';
    const w = mobile ? 390 : 1280;
    const avail = frameWrap.clientWidth, availH = frameWrap.clientHeight;
    const scale = Math.min(1, avail / w);
    frame.style.width = w + 'px';
    frame.style.height = Math.round(availH / scale) + 'px';
    frame.style.transform = `scale(${scale})`;
    frame.style.left = Math.max(0, (avail - w * scale) / 2) + 'px';
  }
  $$('input[name="device"]').forEach(r => r.addEventListener('change', fitFrame));
  new ResizeObserver(fitFrame).observe(frameWrap);

  // small screens: preview opens as an overlay
  const previewEl = $('#cfgPreview');
  $('#btnPreviewOpen').addEventListener('click', () => { previewEl.classList.add('open'); fitFrame(); });
  $('#btnPreviewClose').addEventListener('click', () => previewEl.classList.remove('open'));

  /* ---- toasts + confirm ---- */
  const toastEl = $('#cfgToast');
  let toastTimer;
  function toast(text, kind = 'ok') {
    toastEl.className = `cfg-toast show ${kind}`;
    toastEl.innerHTML = `<i class="bi ${kind === 'ok' ? 'bi-check-circle-fill' : kind === 'warn' ? 'bi-exclamation-triangle-fill' : 'bi-x-circle-fill'}"></i><span></span>`;
    $('span', toastEl).textContent = text;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 4200);
  }
  const confirmModal = new bootstrap.Modal($('#confirmModal'));
  let confirmCb = null;
  function confirmBox(title, text, okLabel, cb) {
    $('#confirmTitle').textContent = title;
    $('#confirmText').textContent = text;
    $('#confirmOk').textContent = okLabel || 'Continue';
    confirmCb = cb;
    confirmModal.show();
  }
  $('#confirmOk').addEventListener('click', () => { confirmModal.hide(); const cb = confirmCb; confirmCb = null; cb && cb(); });

  /* ======================================================================
     ACTIONS
     ====================================================================== */
  function switchTab(id, focusPath) {
    activeTab = id;
    renderTabs();
    renderPanel();
    document.body.classList.remove('side-open');
    if (focusPath) {
      // open the list item / group that contains the field
      const m = focusPath.match(/^(.*)\.(\d+)\./);
      if (m) { openItems.add(`${m[1]}.${m[2]}`); renderPanel(); }
      const tab = SCHEMA.find(t => t.id === id);
      tab.groups.forEach((g, gi) => { if (g.collapsible && (g.fields || []).some(fd => focusPath.startsWith(fd.path))) { openItems.add(`${id}-${gi}`); } });
      renderPanel();
      const el = panel.querySelector(`[data-path="${CSS.escape(focusPath)}"]`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('flash');
        setTimeout(() => el.classList.remove('flash'), 1600);
        el.querySelector('input, textarea, select')?.focus({ preventScroll: true });
      }
    } else {
      $('.cfg-editor').scrollTop = 0;
      window.scrollTo({ top: 0 });
    }
  }
  tabsEl.addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) switchTab(b.dataset.tab); });
  sideTabs.addEventListener('click', e => { const a = e.target.closest('[data-tab]'); if (a) { e.preventDefault(); switchTab(a.dataset.tab); } });

  async function save() {
    const errs = allErrors();
    if (errs.length) {
      renderTabs();
      toast(`Please fix ${errs.length} problem${errs.length > 1 ? 's' : ''} before saving.`, 'error');
      switchTab(errs[0].tab, errs[0].path);
      return;
    }
    btnSave.classList.add('is-busy');
    btnSave.disabled = true;
    try {
      meta = await Store.save(draft, { savedBy: (window.LYVORK_ADMIN || {}).email || '' });
      saved = clone(draft);
      Store.clearDraft();
      updateStatus();
      toast(Store.mode === 'cloud' ? 'Saved! The website is updated for every visitor.' : 'Saved! Open the website in this browser to see your changes.');
    } catch (err) {
      console.error(err);
      toast('Could not save: ' + (err.message || err), 'error');
      btnSave.disabled = false;
    } finally {
      btnSave.classList.remove('is-busy');
    }
  }
  btnSave.addEventListener('click', save);
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); if (dirty()) save(); }
  });

  btnDiscard.addEventListener('click', () => confirmBox('Discard your changes?', 'Everything you changed since the last save will be undone.', 'Discard', () => {
    draft = clone(saved);
    renderAll();
    sendPreview();
    toast('Changes discarded.', 'warn');
  }));

  $('#btnReset').addEventListener('click', () => confirmBox('Reset everything to defaults?', 'All text and prices go back to the original defaults. Nothing changes on the website until you click Save & publish.', 'Reset', () => {
    draft = Store.defaults();
    renderAll();
    sendPreview();
    toast('Defaults loaded. Click Save & publish to apply them.', 'warn');
  }));

  $('#btnExport').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify({ lyvork: 'site-content', exportedAt: new Date().toISOString(), content: draft }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `lyvork-website-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast('Backup downloaded.');
  });
  $('#btnImport').addEventListener('click', () => $('#importFile').click());
  $('#importFile').addEventListener('change', async e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      const content = data && data.content ? data.content : data;
      if (!content || typeof content !== 'object' || !content.pricing || !content.contact) throw new Error('This is not a lyvork website backup.');
      draft = Store.merge(Store.defaults(), content);
      renderAll();
      sendPreview();
      toast('Backup loaded. Check the preview, then click Save & publish.', 'warn');
    } catch (err) {
      toast('Could not import: ' + err.message, 'error');
    }
  });

  window.addEventListener('beforeunload', e => { if (draft && dirty()) { e.preventDefault(); e.returnValue = ''; } });

  /* ---- search ---- */
  const searchInput = $('#cfgSearch'), results = $('#cfgSearchResults');
  function searchIndex() {
    const idx = [];
    SCHEMA.forEach(tab => tab.groups.forEach(g => (g.fields || []).forEach(fd => {
      idx.push({ tab, label: fd.label, group: g.title, path: fd.path, text: `${fd.label} ${g.title} ${tab.label} ${fd.help || ''}`.toLowerCase() });
      if (fd.type === 'list') {
        (getPath(draft, fd.path) || []).forEach((item, i) => fd.fields.forEach(sub => {
          const v = String(item[sub.path] ?? '');
          idx.push({ tab, label: `${fd.title ? fd.title(item, i) : 'Item ' + (i + 1)} › ${sub.label}`, group: g.title, path: `${fd.path}.${i}.${sub.path}`, text: `${sub.label} ${g.title} ${tab.label} ${v}`.toLowerCase() });
        }));
      } else {
        const v = getPath(draft, fd.path);
        if (typeof v === 'string' || typeof v === 'number') idx[idx.length - 1].text += ' ' + String(v).toLowerCase();
      }
    })));
    return idx;
  }
  searchInput.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (q.length < 2) { results.hidden = true; return; }
    const words = q.split(/\s+/);
    const hits = searchIndex().filter(x => words.every(w => x.text.includes(w))).slice(0, 12);
    results.innerHTML = hits.length
      ? hits.map((h, i) => `<button type="button" data-i="${i}"><i class="bi ${h.tab.icon}"></i><span><strong>${esc(h.label)}</strong><small>${esc(h.tab.label)} › ${esc(h.group)}</small></span></button>`).join('')
      : '<p>No settings found.</p>';
    results.hidden = false;
    $$('button', results).forEach(b => b.addEventListener('click', () => {
      const h = hits[+b.dataset.i];
      results.hidden = true; searchInput.value = '';
      switchTab(h.tab.id, h.path);
    }));
  });
  document.addEventListener('click', e => { if (!e.target.closest('.cfg-search')) results.hidden = true; });
  searchInput.addEventListener('keydown', e => {
    if (e.key === 'Escape') { results.hidden = true; searchInput.blur(); }
    if (e.key === 'Enter') { const first = $('button', results); if (first) first.click(); }
  });

  /* ======================================================================
     START (after the login check)
     ====================================================================== */
  function renderAll() { renderTabs(); renderPanel(); updateStatus(); }

  async function start() {
    const mode = $('#cfgMode'), banner = $('#cfgBanner');
    if (Store.mode === 'cloud') {
      mode.innerHTML = '<i class="bi bi-cloud-check"></i> Live';
      mode.classList.add('live');
    } else {
      mode.innerHTML = '<i class="bi bi-flask"></i> Demo';
      banner.hidden = false;
      banner.innerHTML = '<i class="bi bi-info-circle-fill"></i><div><strong>Demo mode: changes are saved in this browser only.</strong> Open the website in this same browser to see them. Connect Firebase (see README) to publish changes for every visitor.</div>';
    }
    try {
      const res = await Store.loadPublished({ timeout: 8000 });
      saved = res.content;
      meta = res.meta;
    } catch (err) {
      toast('Could not load the saved content. Showing defaults.', 'error');
      saved = Store.defaults();
    }
    draft = clone(saved);
    const hash = location.hash.slice(1);
    if (SCHEMA.some(t => t.id === hash)) activeTab = hash;
    renderAll();
    loadFrame();
    fitFrame();
  }

  if (window.LYVORK_ADMIN) start();
  else document.addEventListener('lw-admin-ready', start, { once: true });
})();
