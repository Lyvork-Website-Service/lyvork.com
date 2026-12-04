/* ==========================================================================
   lyvork admin: Firebase settings
   1. Go to https://console.firebase.google.com → create a project
   2. Project settings → "Your apps" → add a Web app → copy the config below
   3. Authentication → Sign-in method → enable "Email/Password"
   4. Authentication → Users → "Add user" for each admin
   These values are safe to publish (Firebase protects accounts on its side);
   the admin passwords are never stored in this file.
   ========================================================================== */
window.LYVORK_FIREBASE_CONFIG = {
  apiKey: 'YOUR_API_KEY',
  authDomain: 'YOUR_PROJECT.firebaseapp.com',
  projectId: 'YOUR_PROJECT_ID',
  appId: 'YOUR_APP_ID'
};

/* Only these email addresses can open the admin dashboard. */
window.LYVORK_ADMIN_EMAILS = [
  'adminlyvork@gmail.com'
];

/* ---------------------------------------------------------------------------
   DEMO ADMIN ACCOUNT (for testing only)
   Works ONLY while the Firebase settings above are still placeholders.
   As soon as real Firebase settings are added, this is ignored automatically.
   Anyone can read this file, so never put a real password here.
   To turn demo mode off completely, set: window.LYVORK_DEMO_ADMIN = null;
   --------------------------------------------------------------------------- */
window.LYVORK_DEMO_ADMIN = {
  email: 'demo@lyvork.com',
  password: 'Lyvork@Demo2026'
};
