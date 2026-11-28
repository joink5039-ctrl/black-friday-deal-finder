# black-friday-deal-finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/joink5039-ctrl/black-friday-deal-finder/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/joink5039-ctrl/black-friday-deal-finder/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A Black Friday deal finder with 40 real deals, each verified on 28 November 2026: Apple AirPods Pro 3 at $149 (was $249) on Amazon, a Hisense 98-inch QLED TV at $799.99 (was $2,499.99) at Best Buy, Beats Studio Pro at $99 (was $299) at Walmart, a Nintendo Switch 2 bundle at $499, a Dyson V9 at $270 (was $600), a Toshiba 100-inch Mini-LED TV at $1,699.99, a MacBook Air M5 at $999 (was $1,299), and more from Amazon, Walmart, Best Buy and Target across audio, TV, laptops, gaming, phones, wearables, smart home, kitchen and toys. Every deal shows the store, the sale price, the usual price, the saving, when the price was checked and where it was read, and links out to the store. Search it, filter by category, or sort by biggest discount, biggest dollar saving, or lowest price; the top 5 picks are listed up front. The site is fully static (no network requests, no build step) and works on desktop and phone.

## Run it

```sh
cd app && python3 -m http.server 8080
```

Then open http://localhost:8080. `main.ts` (Node 22) copies `app/` and `screenshots/` to `/output` and writes `dossier.json`: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=ydeheee2&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
