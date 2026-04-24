# HairMNL · 2026 Hi-Fi Concept

A high-fidelity clickable prototype for a re-imagined **hairmnl.com**, including an architecture & feasibility note. Built with plain HTML, CSS, and React (via in-browser Babel) — no build step required.

## View it

- **Home / prototype:** `index.html`
- **Architecture & feasibility brief:** `architecture.html`

### Local preview

Because the prototype loads `.jsx` files as separate scripts, you need a local server (opening the file directly with `file://` will hit CORS errors).

```bash
# Python 3
python3 -m http.server 8000
# or
npx serve .
```

Then open http://localhost:8000.

### Deploy to GitHub Pages

1. Push this folder to a GitHub repo (at the root, or as the whole repo).
2. Repo → **Settings → Pages → Source: `main` branch / root → Save**.
3. In ~1 minute you'll get a live URL like `https://<you>.github.io/<repo>/`.

No build step. No Node. Just static files.

> Note: Pages serves HTML with spaces in URLs as `%20` — that's why the files are named `index.html` and `architecture.html` here.

## What's in the prototype

- **Home** — editorial hero, solutions strip, routine builder, best sellers, editorial split, journal, newsletter
- **Category / PLP** — issue-led hero, sticky filter bar, editorial interstitial between rows
- **Product / PDP** — duotone gallery, studio-pick expert note, variants, stock/ETA, ingredient tabs, reviews, "Pairs nicely", comparison table
- **Cart drawer** — free-ship progress, TOUSLED points, cross-sell
- **Journal** — editorial index
- **Diagnose** — 5-question consult that prescribes a routine

## Tweaks panel

Click the **Tweaks** toggle in the floating toolbar (bottom-right) to open the live-edit panel. You can switch:

- **Navigation** — 10 nav modes to compare (Mega-menu · Concern-first · Command bar · Diagnose-first · Minimal · Two-tier editorial · Left rail · Contextual chips · Mood-based · Top tabs)
- **Palette** — Blush · Sage · Sand · Lilac · Ink (dark)
- **Density** — Compact · Default · Roomy

Changes persist via `localStorage` and the `EDITMODE` block in `app.jsx`.

## File structure

```
index.html              main prototype entry
architecture.html       architecture / feasibility brief
app.jsx                 root, routing, tweaks
header.jsx              all 10 header variants
home.jsx                home-page composition
screens.jsx             PLP, PDP, cart, journal, etc.
quiz.jsx                Diagnose consult flow
atoms.jsx               shared UI primitives
data.js                 product / brand / journal seed data
styles/                 tokens, app, motion, responsive
fonts/                  brand OTF families + @font-face
assets/                 logos, icons, illustrations, patterns
```

## Stack (if you took this forward)

See `architecture.html` for the full brief. Short version: **Hydrogen (Remix) on Shopify Oxygen**, React Server Components for fast editorial rendering, Judge.me for reviews, Klaviyo for email/SMS, Limespot for product recs, ShopeePay / Maya / GCash as PH checkout rails. Estimated 14 weeks to launch.

## License

Concept work. Brand assets (logotype, OTF font files) are property of HairMNL.
