/* ============ storage adapter ============
   This is the entire "backend client" for the app. Everything else in
   js/app.js talks to window.storage.get/set and never knows or cares
   whether that's Supabase or localStorage underneath.

   To swap backends later (e.g. a different BaaS, or your own API),
   this is the only file you touch — app.js and index.html don't change.

   Table expected in Supabase (see README):
     prep_progress
       key         text primary key
       value       text
       updated_at  timestamptz default now()
     Row Level Security: off (fine for a private, two-person household app)
*/
(function () {
  const cfg = window.LITTLE_SPOON_CONFIG || {};
  const hasSupabase = !!(cfg.SUPABASE_URL && cfg.SUPABASE_ANON_KEY);

  if (hasSupabase) {
    const BASE = cfg.SUPABASE_URL.replace(/\/$/, '') + '/rest/v1/prep_progress';
    const headers = {
      "apikey": cfg.SUPABASE_ANON_KEY,
      "Authorization": "Bearer " + cfg.SUPABASE_ANON_KEY,
      "Content-Type": "application/json"
    };

    window.storage = {
      async get(key) {
        const r = await fetch(`${BASE}?key=eq.${encodeURIComponent(key)}&select=value`, { headers });
        if (!r.ok) throw new Error('Supabase get failed: ' + r.status);
        const rows = await r.json();
        return rows[0] ? { key, value: rows[0].value } : null;
      },
      async set(key, value) {
        const r = await fetch(BASE, {
          method: "POST",
          headers: { ...headers, "Prefer": "resolution=merge-duplicates" },
          body: JSON.stringify({ key, value, updated_at: new Date().toISOString() })
        });
        if (!r.ok) throw new Error('Supabase set failed: ' + r.status);
        return { key, value };
      },
      async delete(key) {
        const r = await fetch(`${BASE}?key=eq.${encodeURIComponent(key)}`, {
          method: "DELETE", headers
        });
        return { key, deleted: r.ok };
      },
      async list(prefix = '') {
        const r = await fetch(`${BASE}?key=like.${encodeURIComponent(prefix)}*&select=key`, { headers });
        const rows = r.ok ? await r.json() : [];
        return { keys: rows.map(x => x.key), prefix };
      }
    };
    console.info('[Little Spoon] storage: Supabase (shared across devices)');
  } else {
    // Fallback: per-device only. See js/config.js to enable Supabase.
    window.storage = {
      async get(k)    { return { key: k, value: localStorage.getItem(k) }; },
      async set(k, v) { localStorage.setItem(k, v); return { key: k, value: v }; },
      async delete(k) { localStorage.removeItem(k); return { key: k, deleted: true }; },
      async list(p = '') { return { keys: Object.keys(localStorage).filter(k => k.startsWith(p)), prefix: p }; }
    };
    console.info('[Little Spoon] storage: localStorage (this device only) — add keys in js/config.js to share across devices');
  }
})();
