# national-statistics-site

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/shiyichen413-ops/national-statistics-site/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/shiyichen413-ops/national-statistics-site/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

China in Numbers — a statistical atlas of China in four linked pages: an overview with a tabbed chart of the three series that explain modern China (population, GDP, urbanisation), an economy page with a GDP bar chart and a sector donut, a people & society page (age structure, health, connectivity), and a regions page ranking all 31 provinces from the 2020 census with a province explorer and the ten largest cities. Every figure is real and sourced (World Bank, NBS, IMF, WHO), every chart is drawn by code from the same data file the tables use, and the whole site runs offline from static files.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

That copies the site into `out/` and writes `out/dossier.json`. To browse it locally: `node serve.ts`, then open http://localhost:8080/.

---

<sub>Entered on [make.fun](https://make.fun/?ref=&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
