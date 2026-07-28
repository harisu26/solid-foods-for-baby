# Little Spoon 🥄

A private baby-food planner: ingredients with two prep methods, a daily/weekly
feeding schedule, a Sunday batch-prep checklist, and a stage-by-stage journey view.

**Educational information only — not medical advice.** Your pediatrician's advice
always wins, especially with eczema or a family history of food allergy.

---

## Stack

Zero build step. One static HTML file, vanilla JS, no dependencies, no bundler.
Fonts come from Google Fonts; everything else is local. That is deliberate — it
means this thing still works in five years with no maintenance.

```
little-spoon/
├── index.html          markup only — no inline logic
├── manifest.json       PWA — enables "Add to Home Screen"
├── icon-192.png
├── icon-512.png
├── favicon-32.png
├── js/
│   ├── config.js        Supabase URL + key — the only file that differs per environment
│   ├── storage.js        the "backend client" — Supabase, falls back to localStorage
│   └── app.js             everything else: data, filters, sheet, checklist UI
└── data/
    ├── babychildfooddatabase.xlsx   source of truth (271 foods)
    └── foods.json                   machine-readable export
```

**Why split this way:** the backend (Supabase) is already a separately deployed
service — it lives on Supabase's infrastructure, not Vercel's. `js/storage.js`
is the thin client that talks to it. Everything in `js/app.js` only ever calls
`window.storage.get/set` and has no idea whether that's Supabase or
localStorage underneath. That means:
- Swapping backends later = edit `storage.js` only.
- Changing environments (dev vs prod Supabase project) = edit `config.js` only.
- UI changes = edit `app.js` or `index.html`, never touch storage code.

Load order in `index.html` matters: `config.js` → `storage.js` → `app.js`.
Each one depends on the one before it having already run.

---

## Run locally

Open `index.html` in a browser. That's it.

For an exact match to production (`fetch()` of `foods.json` will not work over
`file://` because of CORS), serve it:

```bash
python3 -m http.server 8000
# → http://localhost:8000
```

---

## Deploy

### GitHub Pages
Settings → Pages → Source: *Deploy from a branch* → `main` / `/ (root)` → Save.
Live in ~60s at `https://<user>.github.io/little-spoon/`.

⚠️ Free GitHub Pages requires a **public** repo. Fine for the current content.
Move to Vercel before adding anything personal (baby's name, weights, reaction logs).

### Vercel
`vercel --prod` from the repo root, or import the repo at vercel.com.
Works with a private repo and supports password protection.

---

## Add to home screen

Both phones, once each:

- **iOS Safari** — Share → Add to Home Screen
- **Android Chrome** — ⋮ → Add to Home screen / Install app

Launches full-screen with no browser chrome. This is the point of `manifest.json`.

---

## Storage

`js/storage.js` checks `js/config.js` on load:

- **Blank config** → falls back to `localStorage`. Per-browser, per-device —
  two phones means two separate checklists. Fine for local testing, not for
  the real thing.
- **Config filled in** → talks to Supabase over its REST API. Same key
  (`prep-checklist-v2`), same JSON blob, now shared between every device that
  opens the site.

### Turning on shared state

1. In Supabase: **Table Editor** → **New Table** → name it `prep_progress`.
   Columns: `key` (`text`, Primary Key), `value` (`text`), `updated_at`
   (`timestamptz`, default `now()`).
2. Turn **RLS off** on that table (Settings tab within the table editor) —
   unnecessary complexity for a private two-person app.
3. **Project Settings → API** → copy the **Project URL** and **anon public key**.
4. Paste both into `js/config.js`:
   ```javascript
   window.LITTLE_SPOON_CONFIG = {
     SUPABASE_URL: "https://xxxxxxxxxxxx.supabase.co",
     SUPABASE_ANON_KEY: "eyJhbGciOi..."
   };
   ```
5. Commit and push. Vercel redeploys automatically. Open the site — the
   browser console will print `storage: Supabase (shared across devices)`
   if it worked, or `storage: localStorage` if the config is still blank.

The anon key is meant to be public client-side — that's how Supabase's anon
key is designed to work — so committing it to the repo is fine as long as
RLS (or, here, just not storing anything sensitive in this table) is your
actual line of defense, not secrecy of the key itself.

### Optional next step: realtime sync

Right now both phones read Supabase on page load but won't see a change made
on the *other* phone until they reload. Supabase supports realtime
subscriptions if you want a tick on one phone to appear on the other without
a refresh — worth doing once the basic wiring is confirmed working.

---

## Data

`data/foods.json` — 271 foods exported from the spreadsheet.

| Field | Notes |
|---|---|
| `earliestAgeMonths` | `6, 9, 12, 18, 24, 36, 48` — `null` when `avoid` is true |
| `allergens` | array, split from the source's `Milk/Egg` style strings |
| `allergenVaries` | source marked `*` or `varies` — check the product label |
| `iron` | `Low` / `Med` / `High` |
| `prep` | three age bands: `6-8m`, `9-12m`, `12m-3y` |
| `safety` | choking / preparation warning |

Quick shape check:

```bash
python3 -c "import json;d=json.load(open('data/foods.json'));print(d['meta']['count'],'foods',len(d['categories']),'categories')"
```

### Regenerating after editing the spreadsheet

The xlsx is the source of truth. After editing it, re-run the exporter
(see the conversation that produced this repo, or write `scripts/build-foods.py`
so it lives in version control).

---

## Roadmap

1. **Wire up `foods.json`** — the app hardcodes 19 curated ingredients; the JSON has 271.
   Keep the curated 19 as the featured stage foods (they have the rich purée/finger-food
   steps the spreadsheet lacks) and add `foods.json` as a searchable reference tab
   filtered by `earliestAgeMonths`.
2. **Stage switcher** — replace the hardcoded "6–8 months" pill with a control that
   drives which prep band (`6-8m` / `9-12m` / `12m-3y`) is shown. This is what stops
   the app expiring at 8 months.
3. **Allergen tracker** — the spreadsheet already has a tab for it. Introduced date,
   tolerated yes/no, notes. Highest-value feature after sync.
4. **Shared state** — see "Turning on shared state" above; this is the
   change that makes it genuinely a two-person app instead of two separate ones.
5. **Realtime sync** — see "Optional next step" above.
6. **Offline** — add a service worker so it opens in the kitchen with bad wifi.
