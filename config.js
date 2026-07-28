/* ============ config ============
   The ONLY file that should differ between environments (local, dev, prod).
   The Supabase anon key is designed to be public — it's meant to sit in
   client-side code — so committing it here is fine. Row Level Security
   (or, for a two-person household app, simply not exposing anything
   sensitive in this table) is what actually protects the data, not
   secrecy of this key.

   Leave both blank to fall back to localStorage (see js/storage.js) —
   useful for local testing before Supabase is wired up.
*/
window.LITTLE_SPOON_CONFIG = {
  SUPABASE_URL: "",   // e.g. "https://xxxxxxxxxxxx.supabase.co"
  SUPABASE_ANON_KEY: ""  // Project Settings → API → anon public key
};
