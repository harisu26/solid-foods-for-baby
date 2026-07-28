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
  SUPABASE_URL: "https://umhbplvgxpzxbawuzprx.supabase.co",
  SUPABASE_ANON_KEY: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVtaGJwbHZneHB6eGJhd3V6cHJ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ3Njk0NTQsImV4cCI6MjEwMDM0NTQ1NH0.EbmdDdTrvVFC54nBiV0sHAjjrlVAnWxwa9dwnyO4vLw"
};
