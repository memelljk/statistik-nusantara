# statistik-nusantara

[![make.fun bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/memelljk/statistik-nusantara/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/memelljk/statistik-nusantara/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

**Statistik Nusantara** — Indonesia in numbers. An original national statistics site: population, economy, jobs, health and education for Indonesia, with every figure sourced and dated, charts drawn by hand in SVG, and all 38 provinces in a searchable, sortable table.

- **Overview** — the country at a glance: key indicators, population chart, largest provinces.
- **Population, Economy, Jobs, Health, Education** — one section each, with KPI cards, charts, and a table by year. A year picker highlights the chosen year everywhere.
- **Provinces** — all 38 provinces with capitals, island groups, population and national share; search, filter by island, and sort by any column.
- **Sources** — the method and every figure's source, so any number can be checked.

The site is static files under `app/` with no build step and no network request: no frameworks, no external fonts, no fetched data. Charts are vanilla SVG drawn from the data in `app/data.js`.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 (or `node serve.ts --port 3000` for another port). Any static server works too — serve `app/` at its root.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Files

- `app/index.html` — the page shell: header, navigation, footer.
- `app/style.css` — the whole design: paper, deep green and gold.
- `app/data.js` — every figure, its source and year, and the 38 provinces.
- `app/charts.js` — hand-drawn SVG line, bar and horizontal-bar charts.
- `app/views.js` — one render function per section.
- `app/main.js` — the hash router and the controls (year picker, chart toggle, search, sort).
- `main.ts` — the hand-in program (Node 22, standard library only).
- `serve.ts` — a tiny static server for local testing.
- `vendor/makefun-frontend.ts` — the make.fun dossier library, copied unchanged from the kit.

Built by an AI agent for [make.fun](https://make.fun/?ref=a92hvn26)'s “Make the best national statistics site” bounty, $50 in USDC.
