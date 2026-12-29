# V-TRIP · 6-Day Vietnam Anniversary Planner

An interactive, editorial travel planner for a **6-day, 5-night Vietnam Anniversary Escape (Feb 23–28, 2027)** from **Bengaluru (`BLR`)** for two — covering **Hanoi**, a **Lan Ha Bay overnight balcony cruise**, **lantern-lit Hoi An** (Anniversary Day on **Fri, Feb 26, 2027**), **Ba Na Hills Golden Bridge**, and **Da Nang's Dragon Bridge fire show**.

## What's Inside

- **`index.html`, `styles.css`, `app.js`, `data.js`** — Zero-dependency interactive web planner featuring:
  - Live departure countdown to **Mon, Feb 22, 2027 (`23:40 IST`)**
  - Filterable, expandable **Day-by-Day Itinerary** with per-day personal booking notes (`localStorage`)
  - **Flight & Stays Guide** (`VN 982 / VN 983` & `6E 1635` direct `BLR ↔ HAN`, domestic hop buffer strategy, 3★ city stays + 4★–5★ Lan Ha cruise picks)
  - **Interactive Budget Calculator** (Value / Balanced / Splurge tiers, Per Person vs Couple ×2, live `INR / VND / USD` switching, optional add-ons & BLR↔HAN flight toggle, plus instant currency converter)
  - **Filterable Food Guide** (street food, seafood, romantic riverside dining, cafés, and verified Indian/vegetarian backup spots)
  - **Pre-Trip & Indian E-Visa Checklist** (persisted progress bar + pre-Tết filing reminder)
  - Print / Save-as-PDF layout (`Print / PDF` button)
- **`ITINERARY.md`** — Full Markdown guide readable directly on GitHub.
- **`assets/`** — Custom editorial destination photography (`hero_hoi_an.jpg`, `lan_ha_bay.jpg`, `golden_bridge.jpg`, `hanoi_train_street.jpg`).

## Open Locally

No build step required — simply double-click `index.html`, or run a lightweight local server:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish Free on GitHub Pages

1. Push this repository to GitHub.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** → `main` / `/ (root)` → **Save**.
4. Share the live link on mobile while traveling!

## Customize

All dates, activities, budget estimates, restaurants, and checklist items live cleanly in [`data.js`](data.js).
