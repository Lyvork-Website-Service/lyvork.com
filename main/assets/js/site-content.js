/* ==========================================================================
   lyvork: DEFAULT website content
   Everything the admin can edit lives here. The admin editor
   (admin/config.html) saves changes on top of these defaults, so this file
   only needs editing if you want to change the factory defaults.

   Text tips (used by the website when rendering):
     *word*            → gradient highlight         e.g. "that *grow* your"
     [text](#quote)    → link                        e.g. "use the [estimate](#quote)"
     {price.business}  → live price from Pricing     also {price.store} {price.redesign}
                         {price.custom} {plan.basic} {plan.growth} {plan.pro}
     {phone} {email} {brand}
   ========================================================================== */
window.LYVORK_DEFAULT_CONTENT = {
  version: 1,

  seo: {
    title: 'lyvork — Websites, Online Stores & Custom Tech for Growing Businesses',
    description: 'lyvork designs and builds fast, modern business websites, online stores, redesigns and custom technology solutions for growing businesses in India and worldwide.'
  },

  brand: {
    name: 'lyvork',
    footerAbout: 'Modern websites, online stores and custom technology for growing businesses. Designed and built in India.',
    copyright: 'All rights reserved.',
    crafted: 'Crafted with ♥ in India'
  },

  contact: {
    phoneDisplay: '+91 90427 02919',
    whatsapp: '919042702919',
    email: 'adminlyvork@gmail.com',
    hours: 'Mon–Sat · 9 AM – 8 PM IST',
    location: 'India · Serving clients worldwide',
    waGreeting: "Hi {brand}! I'd like to discuss a website."
  },

  social: { instagram: '', linkedin: '', x: '', facebook: '' },

  nav: { cta: 'Start a project' },

  hero: {
    showBadge: true,
    badge: 'Available for new projects',
    badgeCta: 'Book a free call',
    line1: 'We build websites',
    line2: 'that *grow* your',
    line3: 'business.',
    typedLabel: 'We do',
    typedWords: ['Business Websites', 'Online Stores', 'Website Redesigns', 'Website Maintenance', 'Custom Tech Solutions'],
    lead: '{brand} designs and builds fast, beautiful websites and online stores for growing businesses, from the first sketch to launch day and beyond.',
    cta1: 'Get an instant quote',
    cta2: 'See our work',
    rating: '4.9/5',
    trust: 'Trusted by 50+ growing businesses'
  },

  marquee: {
    label: 'Built with modern, reliable technology',
    items: ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap', 'React', 'Next.js', 'WordPress', 'Shopify', 'WooCommerce', 'Node.js', 'Razorpay', 'Firebase', 'Cloudflare', 'Figma']
  },

  services: {
    eyebrow: 'What we do',
    title: 'Everything your business needs *online.*',
    lead: "Five focused services, one team. Click any card to see what's included, timelines and starting prices.",
    items: {
      business: {
        title: 'Business Website',
        navLabel: 'Business Website',
        short: 'A professional, mobile-first website that builds trust and turns visitors into enquiries.',
        tags: ['Responsive', 'SEO-ready', 'WhatsApp chat'],
        tagline: 'Your 24/7 digital storefront',
        desc: 'A professional, mobile-first website that tells your story, builds trust and turns visitors into enquiries. Ideal for clinics, consultants, restaurants, schools, agencies and local businesses.',
        features: ['Up to 5 custom-designed pages', 'Looks great on mobile, tablet & desktop', 'Contact form, WhatsApp chat & click-to-call', 'Google Maps, reviews & social links', 'On-page SEO + Google Analytics setup', 'Free SSL and 1 month of support'],
        benefit: 'Customers check you online before they call. A professional website makes you the obvious choice and keeps working while you sleep.',
        exampleName: 'Ayur Wellness Clinic',
        exampleResult: '+64% appointment enquiries in 3 months',
        priceLabel: '',
        time: '7–10 days'
      },
      store: {
        title: 'Online Store / E-commerce',
        navLabel: 'Online Store',
        short: 'Sell 24/7 with a fast store, secure checkout and UPI, card and net-banking payments.',
        tags: ['Razorpay / UPI', 'Inventory', 'Orders'],
        tagline: 'Sell online, get paid instantly',
        desc: 'A complete online shop with product catalogue, cart, secure checkout and UPI / card / net-banking payments, easy for you to manage and easy for customers to buy from.',
        features: ['Product catalogue with categories & search', 'Cart, checkout & order tracking', 'UPI, cards & net banking via Razorpay', 'Inventory, coupons & shipping rules', 'Order alerts on email & WhatsApp', 'Simple admin panel + training session'],
        benefit: 'A store that never closes lets you reach customers far beyond your city, without the rent of a second shop.',
        exampleName: 'Urban Threads',
        exampleResult: '₹4.2 lakh in sales in the first 60 days',
        priceLabel: '',
        time: '2–3 weeks'
      },
      redesign: {
        title: 'Redesign Existing Website',
        navLabel: 'Redesign',
        short: 'Turn an outdated, slow site into a modern, fast experience without losing your SEO.',
        tags: [],
        tagline: 'Same business, brand-new first impression',
        desc: 'We turn outdated, slow or hard-to-use websites into modern, fast and conversion-focused experiences, while keeping your content and Google rankings safe.',
        features: ['Full UX & speed audit of your current site', 'Fresh modern design that fits your brand', 'Content migration & SEO-safe redirects', 'Mobile-first rebuild', 'Typically 3× faster loading', 'Before / after performance report'],
        benefit: 'Visitors judge a website in a fraction of a second. A redesign makes that moment work for you, not against you.',
        exampleName: 'Kumar & Co. Chartered Accountants',
        exampleResult: 'Load time 6.2s → 1.4s, bounce rate down 41%',
        priceLabel: '',
        time: '7–14 days'
      },
      maintenance: {
        title: 'Website Maintenance',
        navLabel: 'Maintenance',
        short: 'Backups, security, updates and content changes, handled for you every month.',
        tags: [],
        tagline: 'We look after it, you run your business',
        desc: 'Regular updates, backups, security monitoring and content changes keep your website fast, safe and up to date without you lifting a finger.',
        features: ['Daily backups & 24/7 uptime monitoring', 'Security updates & malware scans', 'Monthly content updates included', 'Speed & SEO health checks', 'Priority support on WhatsApp', 'Monthly website health report'],
        benefit: 'A neglected website quietly loses customers through broken pages, slow loading and security issues. Maintenance prevents all of that.',
        exampleName: 'GreenLeaf Organics',
        exampleResult: '99.98% uptime over 12 months',
        priceLabel: '',
        time: 'Starts in 24 hours'
      },
      custom: {
        title: 'Custom Technology Solution',
        navLabel: 'Custom Tech',
        short: 'Booking systems, dashboards, portals, automations and integrations built around the way your business actually works.',
        tags: ['Web apps', 'Dashboards', 'APIs', 'Automation'],
        tagline: 'Software shaped around how you work',
        desc: 'Booking systems, dashboards, customer portals, automations and integrations, built specifically for your business processes instead of forcing you into off-the-shelf tools.',
        features: ['Requirement workshop & solution design', 'Web apps, portals & admin dashboards', 'Integrations: payments, CRM, WhatsApp, email', 'Workflow automation', 'Secure cloud hosting', 'Documentation & full handover'],
        benefit: 'Stop fighting spreadsheets and copy-paste work. The right tool gives your team hours back every week.',
        exampleName: 'FleetTrack Logistics Dashboard',
        exampleResult: 'Saved the team 15+ hours every week',
        priceLabel: '',
        time: '3–8 weeks'
      }
    }
  },

  /* ---------------- PRICING (used by the calculator, service popups and {price.*} tokens) ---------------- */
  pricing: {
    services: {
      business: { label: 'Business Website', option: 'Business Website', base: 14999, included: 5, perUnit: 1500, unit: 'pages' },
      store: { label: 'Online Store', option: 'Online Store', base: 34999, included: 8, perUnit: 1500, unit: 'pages' },
      redesign: { label: 'Website Redesign', option: 'Redesign', base: 11999, included: 5, perUnit: 1200, unit: 'pages' },
      maintenance: { label: 'Website Maintenance', option: 'Maintenance' },
      custom: { label: 'Custom Solution', option: 'Custom Solution', base: 49999, included: 3, perUnit: 6000, unit: 'modules' }
    },
    features: [
      { key: 'payments', name: 'Online payments (UPI)', short: 'Online payments (UPI)', icon: 'bi-credit-card', price: 5000, includedInStore: true, preselected: false },
      { key: 'booking', name: 'Booking / appointments', short: 'Booking / appointments', icon: 'bi-calendar-check', price: 7000, includedInStore: false, preselected: false },
      { key: 'blog', name: 'Blog / news section', short: 'Blog / news', icon: 'bi-journal-text', price: 4000, includedInStore: false, preselected: false },
      { key: 'multilang', name: 'Multi-language', short: 'Multi-language', icon: 'bi-translate', price: 6000, includedInStore: false, preselected: false },
      { key: 'seo', name: 'Advanced SEO package', short: 'Advanced SEO', icon: 'bi-search', price: 5000, includedInStore: false, preselected: false },
      { key: 'branding', name: 'Logo & branding kit', short: 'Logo & branding', icon: 'bi-palette', price: 4999, includedInStore: false, preselected: false },
      { key: 'content', name: 'Professional copywriting', short: 'Copywriting', icon: 'bi-pencil-square', price: 3999, includedInStore: false, preselected: false },
      { key: 'whatsapp', name: 'WhatsApp chat integration', short: 'WhatsApp chat', icon: 'bi-whatsapp', price: 1499, includedInStore: false, preselected: true }
    ],
    products: [
      { label: 'Up to 50', price: 0 },
      { label: '50 – 250', price: 8000 },
      { label: '250+', price: 18000 }
    ],
    productsLineLabel: 'Larger product catalogue',
    plans: [
      { key: 'basic', name: 'Basic', lineName: 'Basic care plan', price: 1999, desc: 'Backups, security, 2 updates/mo', popular: false },
      { key: 'growth', name: 'Growth', lineName: 'Growth care plan', price: 3999, desc: '+ SEO checks, 6 updates/mo', popular: true },
      { key: 'pro', name: 'Pro', lineName: 'Pro care plan', price: 6999, desc: 'Unlimited updates, priority support', popular: false }
    ],
    maxPages: 25,
    defaultPages: 5,
    expressPct: 25,
    rangePct: 15,
    roundTo: 500,
    note: 'This is an estimate. We confirm the final price after a free 15-minute call. GST extra if applicable.'
  },

  why: {
    eyebrow: 'Why {brand}',
    title: 'Small team. *Big results.*',
    lead: 'You work directly with the people who design and build your site. No middlemen, no templates passed off as custom, no surprise invoices.',
    points: [
      { icon: 'bi-phone', title: 'Mobile-first design', text: "Most of your customers are on phones, so that's where we design first." },
      { icon: 'bi-search', title: 'SEO-ready from day one', text: 'Clean code, fast pages and proper meta tags help you get found on Google.' },
      { icon: 'bi-currency-rupee', title: 'Transparent ₹ pricing', text: 'Clear quotes up front. You know exactly what you pay for.' },
      { icon: 'bi-key', title: 'You own everything', text: 'Domain, code, content and accounts are all in your name.' }
    ],
    stats: [
      { icon: 'bi-trophy', value: 50, suffix: '+', label: 'Projects delivered', bar: 85 },
      { icon: 'bi-emoji-smile', value: 98, suffix: '%', label: 'Client satisfaction', bar: 98 },
      { icon: 'bi-stopwatch', value: 7, suffix: ' days', label: 'Average launch time', bar: 70 },
      { icon: 'bi-headset', value: 24, suffix: '/7', label: 'Monitoring & support', bar: 100 }
    ],
    scores: [
      { value: 98, label: 'Performance' },
      { value: 100, label: 'Accessibility' },
      { value: 100, label: 'Best practices' },
      { value: 100, label: 'SEO' }
    ],
    scoresNote: 'Typical Google Lighthouse scores on {brand} sites'
  },

  process: {
    eyebrow: 'How we work',
    title: 'From idea to launch in *5 clear steps.*',
    lead: "A simple, transparent process. You always know what's happening and what's next.",
    steps: [
      { icon: 'bi-chat-dots', time: 'Day 1', title: 'Discuss', text: 'A free 15-minute call to understand your business, your customers and your goals. You get a clear quote within 24 hours.' },
      { icon: 'bi-palette', time: 'Day 2–4', title: 'Design', text: 'We design the look and layout of your site. You review it, ask for changes, and approve before any code is written.' },
      { icon: 'bi-code-slash', time: 'Day 4–10', title: 'Build', text: 'We build a fast, secure, responsive site and share a live preview link so you can follow progress.' },
      { icon: 'bi-rocket-takeoff', time: 'Launch day', title: 'Launch', text: 'Domain, hosting, SSL, Google Analytics and Search Console are all set up. Your site goes live.' },
      { icon: 'bi-arrow-repeat', time: 'Ongoing', title: 'Grow & maintain', text: 'Updates, backups, improvements and support on WhatsApp, so your website keeps working for you.' }
    ]
  },

  work: {
    eyebrow: 'Selected work',
    title: "Projects we're *proud of.*",
    projects: [
      { name: 'Ayur Wellness Clinic', categories: ['business'], catLabel: 'Business website', desc: 'Calm, trustworthy website with online appointment booking for an Ayurveda clinic.', result: '+64% appointment enquiries', resultIcon: 'bi-graph-up-arrow', mock: 'site', c1: '#0E9F6E', c2: '#84CC16' },
      { name: 'Urban Threads', categories: ['store'], catLabel: 'Online store', desc: 'Fashion store with UPI checkout, size guides and WhatsApp order updates.', result: '₹4.2L sales in 60 days', resultIcon: 'bi-graph-up-arrow', mock: 'store', c1: '#EC4899', c2: '#8B5CF6' },
      { name: 'Kumar & Co. Chartered Accountants', categories: ['redesign'], catLabel: 'Redesign', desc: 'A dated 2012 website rebuilt into a modern, fast and credible firm profile.', result: 'Load time 6.2s → 1.4s', resultIcon: 'bi-speedometer2', mock: 'profile', c1: '#1E3A8A', c2: '#3B82F6' },
      { name: 'GreenLeaf Organics', categories: ['store'], catLabel: 'Online store', desc: 'Organic grocery store with subscriptions, pincode delivery checks and coupons.', result: '38% repeat customers', resultIcon: 'bi-arrow-repeat', mock: 'shop', c1: '#16A34A', c2: '#1EBBE8' },
      { name: 'FleetTrack Logistics', categories: ['custom'], catLabel: 'Custom solution', desc: 'Live delivery dashboard that replaced five spreadsheets for a logistics team.', result: '15+ hours saved every week', resultIcon: 'bi-clock', mock: 'dashboard', c1: '#5B45F5', c2: '#1EBBE8' },
      { name: 'Little Steps Play School', categories: ['business', 'redesign'], catLabel: 'Business · Redesign', desc: 'Bright, parent-friendly school website with an online admission enquiry form.', result: '3× admission enquiries', resultIcon: 'bi-graph-up-arrow', mock: 'site', c1: '#F59E0B', c2: '#EF4444' }
    ]
  },

  redesign: {
    eyebrow: 'Redesign, visualised',
    title: 'Drag to see the *difference.*',
    lead: 'The same business, before and after a {brand} redesign. Visitors decide whether to trust you in under a second.',
    stats: [
      { icon: 'bi-speedometer2', value: '6.2s → 1.4s', label: 'Page load time' },
      { icon: 'bi-arrow-down-right', value: '−41%', label: 'Bounce rate' },
      { icon: 'bi-graph-up-arrow', value: '3.2×', label: 'Client enquiries' }
    ]
  },

  testimonials: {
    eyebrow: 'Client love',
    title: "Don't just take *our word for it.*",
    items: [
      { quote: '{brand} understood exactly what our clinic needed. The new website looks premium, loads instantly, and our appointment enquiries have nearly doubled.', name: 'Dr. Priya Raman', role: 'Founder, Ayur Wellness Clinic', initials: 'PR', stars: 5, c1: '#5B45F5', c2: '#3B82F6' },
      { quote: 'We went from taking orders in Instagram DMs to a full online store with UPI payments in under three weeks. Orders now come in while we sleep.', name: 'Arjun Mehta', role: 'Co-founder, Urban Threads', initials: 'AM', stars: 5, c1: '#EC4899', c2: '#8B5CF6' },
      { quote: 'Our old website was honestly embarrassing. The redesign is clean and fast, and clients actually compliment it now.', name: 'Suresh Kumar', role: 'Partner, Kumar & Co.', initials: 'SK', stars: 5, c1: '#1E3A8A', c2: '#3B82F6' },
      { quote: 'The maintenance plan is worth every rupee. Any change I need gets done the same day. I just send a message on WhatsApp.', name: 'Fathima Nasreen', role: 'Owner, GreenLeaf Organics', initials: 'FN', stars: 5, c1: '#16A34A', c2: '#1EBBE8' },
      { quote: 'The custom dashboard replaced five spreadsheets. Our operations team saves hours every single week.', name: 'Karthik Subramanian', role: 'Operations Head, FleetTrack Logistics', initials: 'KS', stars: 5, c1: '#5B45F5', c2: '#1EBBE8' },
      { quote: 'Parents find us on Google now. Admission enquiries through the website have tripled this year.', name: 'Meena Iyer', role: 'Director, Little Steps Play School', initials: 'MI', stars: 5, c1: '#F59E0B', c2: '#EF4444' }
    ]
  },

  quote: {
    eyebrow: 'Instant estimate',
    title: 'What will my website *cost?*',
    lead: 'Choose what you need and see a price range right away. No sign-up and no obligation.',
    waButton: 'Send this estimate on WhatsApp',
    emailButton: 'Email it to us'
  },

  faq: {
    eyebrow: 'FAQ',
    title: 'Questions? *Answered.*',
    lead: "Can't find what you're looking for? Message us. We usually reply within a couple of hours.",
    button: 'Ask on WhatsApp',
    items: [
      { q: 'How long does it take to build a website?', a: "Most business websites go live in 7–10 days. Online stores take 2–3 weeks, and custom solutions take 3–8 weeks depending on scope. If you're in a hurry, express delivery is available." },
      { q: 'How much does a website cost?', a: 'Business websites start at {price.business}, online stores at {price.store} and redesigns at {price.redesign}. Use the [instant estimate](#quote) above to get a price range for exactly what you need.' },
      { q: 'Do I own my website and domain?', a: "Yes, 100%. Your domain, hosting account, code and content are registered in your name. You're never locked in with us." },
      { q: 'Will my website work well on mobile phones?', a: 'Every {brand} site is designed mobile-first and tested on phones, tablets and desktops across Chrome, Safari, Edge and Firefox.' },
      { q: 'Can I update the website myself?', a: 'Yes. We can add a simple editor so you can change text, images and products yourself. Or pick a maintenance plan and just send us your changes on WhatsApp.' },
      { q: 'Do you help with domain, hosting and business email?', a: 'Yes. We set up your domain, hosting, SSL certificate and a professional email address such as you@yourbrand.in.' },
      { q: 'What are the payment terms?', a: 'Usually 50% to start and 50% before launch. We accept UPI, bank transfer and cards. Maintenance plans are billed monthly.' }
    ]
  },

  contactSection: {
    eyebrow: 'Contact',
    title: "Let's build something *great together.*",
    lead: "Tell us a little about your project. We'll reply within 24 hours with ideas and a clear quote.",
    waLabel: 'WhatsApp (fastest)',
    emailLabel: 'Email',
    hoursLabel: 'Working hours',
    budgets: ['Under ₹15,000', '₹15,000 – ₹35,000', '₹35,000 – ₹75,000', '₹75,000+', 'Not sure yet'],
    privacyNote: 'We never share your details.',
    submit: 'Send message',
    successTitle: 'Message sent!',
    successText: "Thanks for reaching out. We'll get back to you within 24 hours, usually much sooner."
  },

  cta: {
    title: 'Ready to grow your business online?',
    text: 'Get a free consultation and a clear, fixed quote within 24 hours.',
    button: 'Start your project',
    waButton: 'WhatsApp us'
  }
};
