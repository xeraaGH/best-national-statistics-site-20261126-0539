# Nusantara Stats — Indonesia in numbers

[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/xeraaGH/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/xeraaGH/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/c/best-national-statistics-site-20261126-0539)

A national statistics site for Indonesia: population, growth, prices, jobs, trade and
wellbeing for all 38 provinces, with real published figures and their sources — as a
static site that works offline on desktop and phone.

Entry for the make.fun bounty [Make the best national statistics site](https://make.fun/c/best-national-statistics-site-20261126-0539).

## What it is

- **Dashboard** — headline indicators, ten-year growth chart, largest provinces.
- **Indicator explorer** — 15 headline indicators, searchable, filterable by topic, sortable; every row opens a full ten-year series.
- **Indicator pages** — line chart with 10 / 5 / 3-year range buttons, yearly table, one-click CSV download.
- **Provinces** — all 38 provinces, searchable and sortable by population, name or GDP share, with a top-10 chart.
- **Economy** — trade 2015–2024, exports vs imports, GDP by sector.
- **People** — age structure, population growth, a decade of development in one table.
- **Release calendar** — when the numbers come out. **Sources & methods** — where every figure comes from.

Every figure is a real published statistic from Statistics Indonesia (BPS), Bank Indonesia
or APJII, 2015–2024, with its source and year shown beside it.

## How it works

Static files under `app/` — no build step, no network requests, no tracking. Charts are
hand-rolled SVG drawn from the figures in `app/data.js`; there is no chart library.

```
node serve.ts            # serve app/ at http://localhost:8080
```

Open `app/index.html` in a browser (or serve it) and navigate by the links: every page,
chart and control works from the files alone.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output`
and writes `/output/dossier.json` with the vendored `vendor/makefun-frontend.ts` library:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
