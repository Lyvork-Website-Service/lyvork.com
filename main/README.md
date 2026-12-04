# lyvork website

Static, single-page agency website. HTML + Bootstrap 5 + vanilla JavaScript, with GSAP, Lenis and Swiper loaded from CDN. No build step.

## Run locally
Open `index.html` in a browser, or for a closer match to production:
```
npx serve .
```

## Files
```
index.html              all page sections
assets/css/style.css    design system (colours, fonts) + all component styles
assets/js/main.js       interactions (animations, calculator, forms)
assets/js/site-content.js   DEFAULT text, contact details and prices for the whole site
assets/js/content-loader.js fills the page from the content (+ live preview)
assets/js/content-store.js  where edits are saved (Firestore or this browser)
assets/img/             logo icon + favicon
admin/login.html        admin sign-in page (Firebase Auth)
admin/dashboard.html    protected admin dashboard
assets/css/admin.css    admin styles
assets/js/admin-auth.js admin login / logout / password reset logic
admin/config.html       website editor ("Configure website")
assets/js/admin-config.js   editor logic + the list of editable fields
assets/js/firebase-config.js   your Firebase settings, admin email list, demo account
```

## Before going live
1. **Contact form:** get a free access key at https://web3forms.com (use adminlyvork@gmail.com) and paste it into `index.html`, replacing `YOUR_WEB3FORMS_ACCESS_KEY`. Until then, the form opens the visitor's email app instead.
2. **Replace sample content:** the portfolio projects, testimonials, client names and stats (50+ projects, 98%, etc.) are placeholders. Swap them for real ones; fake reviews on a live business site can mislead customers.
3. **Prices, text and contact details:** change them in the admin editor (see below). No code editing needed.
4. **Social links:** add them in the editor → General → Social links.
5. **Share image:** add a 1200×630 `og-image.png` and update the `og:image` meta tag.

## Deploy
Drag the `main` folder into Netlify Drop (https://app.netlify.com/drop), or push it to GitHub Pages or Cloudflare Pages, then connect your domain.

## Admin login (Firebase setup, about 10 minutes, free)
The admin area is at `/admin/login.html` (there's also a small "Admin" link in the footer).
Until it's connected, the page shows a yellow "Login isn't connected yet" notice and nobody can sign in.

1. Go to https://console.firebase.google.com and create a project (e.g. `lyvork`).
2. **Project settings → Your apps → Web (</>)**: register an app and copy the `firebaseConfig` values into `assets/js/firebase-config.js`.
3. **Authentication → Sign-in method**: enable **Email/Password**.
4. **Authentication → Users → Add user**: `adminlyvork@gmail.com` + a strong password. (There is no public sign-up page; admins are only created here.)
5. **Authentication → Settings → Authorized domains**: add your live domain (e.g. `lyvork.com`). `localhost` is already allowed.
6. To give another person access, add their user in step 4 **and** their email to `LYVORK_ADMIN_EMAILS` in `firebase-config.js`.

Test locally with `npx serve .` and open http://localhost:3000/admin/login.html (Firebase sign-in does not work when the file is opened by double-clicking).

> The dashboard numbers and enquiries are sample data. When you connect real data (e.g. Firestore), protect it with Firebase security rules that only allow your admin emails. The email list in `firebase-config.js` controls the page, not the database.

## Editing the website (admin → Configure website)
Sign in at `admin/login.html` → **Configure website** (button on the dashboard).

- Every section has a tab: **General** (name, phone, WhatsApp, email, socials, SEO), **Homepage Banner**, **Services**, **Pricing ★**, Why us, Process, Portfolio, Before/after, Testimonials, FAQ, Contact & footer.
- **Pricing tab:** base prices, pages included, price per extra page, add-on features (add/remove), product tiers, maintenance care plans, express surcharge %, estimate range %, rounding and slider limits. The calculator, service popups, FAQ answers and "Starting at" prices all update from here.
- The **live preview** on the right updates as you type. Nothing changes on the real website until you click **Save & publish** (or press Ctrl+S).
- **Discard** undoes unsaved edits. **⋯ → Reset everything to defaults** loads the original content (save to apply).
- **⋯ → Export backup** downloads all content as a .json file; **Import backup** restores it.
- Use the search box to jump to any setting (e.g. "whatsapp", "express").

Text tricks you can use in most fields:
| Write | Shows |
|---|---|
| `*word*` | gradient highlight (headings) |
| `[instant estimate](#quote)` | a link (FAQ answers) |
| `{price.business}` `{price.store}` `{price.redesign}` `{price.custom}` `{price.maintenance}` | the current price from the Pricing tab |
| `{plan.basic}` `{plan.growth}` `{plan.pro}` | a care plan price |
| `{brand}` `{phone}` `{email}` | company name / phone / email |

### Where changes are saved
- **Demo mode (now, Firebase not connected):** in *this browser only* (localStorage). Good for trying things out; visitors won't see these changes.
  Demo login: `demo@lyvork.com` / `Lyvork@Demo2026` (set in `firebase-config.js`; switches off automatically once Firebase is connected).
- **Firebase connected:** in **Cloud Firestore** (document `site/content`). Every visitor sees changes on their next page load, with no redeploy needed.
  1. Firebase console → **Firestore Database → Create database** (production mode, a region near India, e.g. `asia-south1`).
  2. **Firestore → Rules**, paste and publish (put every admin email in the list):
     ```
     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /site/content {
           allow read: if true;
           allow write: if request.auth != null
                        && request.auth.token.email in ['adminlyvork@gmail.com'];
         }
       }
     }
     ```
  3. Sign in to the admin with your real account, open **Configure website**, and click **Save & publish** once.

If saved content is ever missing or broken, the website falls back to the defaults in `site-content.js`, so it never shows a blank page.
