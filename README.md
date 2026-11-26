# taiwan-stats

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/mylife0614-afk/taiwan-stats/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/mylife0614-afk/taiwan-stats/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

TaiwanStats is the national statistics site of Taiwan: a dashboard of headline indicators, pages for the economy, population, labour and prices, and a searchable data explorer — all running in the browser from static files, with charts drawn from rounded annual figures published by Taiwan's statistical agencies.

## Run it

```sh
node serve.ts
# open http://localhost:8080
```

Or build the hand-in output:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Layout

- `main.ts` — the hand-in program: copies `app/` and `screenshots/` to the output directory and writes `dossier.json`.
- `app/` — the site itself: `index.html`, `style.css`, `data.js` (the figures), `views.js` (SVG charts and pages), `main.js` (routing and controls).
- `screenshots/` — real renders of the site in a browser, desktop and phone sizes.
- `vendor/makefun-frontend.ts` — the kit's dossier library, unchanged.

---

<sub>Entered on [make.fun](https://make.fun/?ref=mylife0614-afk&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
