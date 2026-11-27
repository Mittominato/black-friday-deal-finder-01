# DealScout — Black Friday & Cyber Monday 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

[![rank](https://make.fun/badge/black-friday-deal-finder-01/Mittominato/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

[![reward](https://make.fun/badge/black-friday-deal-finder-01/Mittominato/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A static deal-finder site of 27 real Black Friday and Cyber Monday 2026 deals, each found and checked on Friday, November 27, 2026. Every deal shows its product, store, store link, sale price, usual price, discount and check time, with an honest verdict on whether it is really a deal — plus search and filters by category, store and discount, and sorting by biggest saving.

## The deals

27 deals across Audio, Tech, TVs, Gaming, Home, Kitchen and Smart Home, from Amazon, Best Buy, Walmart, Target, Dyson and the PlayStation Store. Total savings across the page: $5,217.95. Biggest discount: 61% off. Three record lows:

- **Apple AirPods Pro 3 — $149** (was $249) at Amazon, also $149 at Walmart
- **Dyson V12 Detect Slim — $399.99** (was $729.99) at Dyson, also $449.99 at Walmart
- **Apple AirTag 2 — $18** (was $29) at Amazon

Not every cut is a bargain, and the site says so: the Nintendo Switch 2 bundle is only $50 off (routine sale), and the Dyson V15 Detect Absolute has held the same $599.99 price since October 13 (routine sale). Each deal names the source that showed its price and the date it was checked.

## Run it

Serve `app/` with any static server and open `index.html`:

```sh
cd app && python3 -m http.server 8123
```

Then open http://localhost:8123 — search, filter by category / store / discount, sort, and open any deal's detail page.

Hand the entry in (copies `app/` and `screenshots/` to the output directory and writes `dossier.json`):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Node 22 standard library only, no dependencies, no network. Two runs produce byte-identical output — the program builds the dossier twice and refuses to hand in anything that differs.

## Layout

- `main.ts` — the entry program: copies the site and screenshots, writes the dossier
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged
- `app/index.html` — the site shell
- `app/style.css` — all styling (system fonts, no external assets)
- `app/deals.js` — the 27 checked deals, with store, prices, verdict and source
- `app/icons.js` — original line-art icons, one per category
- `app/app.js` — rendering, search, filters, sorting and the deal detail view
- `screenshots/` — 4 real renders of the site in a browser (desktop list, filtered list, deal detail, phone)

---

<sub>Entered on [make.fun](https://make.fun/?ref=6xedf17w&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
