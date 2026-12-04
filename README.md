<!-- SUBMISSION NOTE: replace Sream2 and world-in-one-image-20261204 below with the real GitHub
     owner/repo before submitting (owner: Sream2; repo name to be decided,
     suggested: world-in-one-image-20261204). The repo_readme check requires
     the badge URLs to carry the entered owner and repository name.
     The referral code is already substituted. -->
# The World in One Page — 4 December 2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Sream2/world-in-one-image-20261204/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Sream2/world-in-one-image-20261204/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

**One image that sums up Friday, 4 December 2026.** A newspaper front page —
*The World in One Page* — built as HTML/CSS and rendered to a 1024×1024 PNG
so every headline stays crisp and readable.

![The World in One Page — 4 December 2026](entry.png)

## What's in the image

- **Lead story — Kyiv:** a third straight day of Russian strikes; a missile
  hits a Kyiv shopping centre. 33+ civilians killed in three days.
- **Where today happened:** a dotted world map (Natural Earth outlines,
  rasterized in `build-map.mjs`) pinning Kyiv, Hormuz, Gaza, Washington,
  Geneva, Sudan and Tianjin.
- **Hormuz:** tankers hit sea mines as the US blockade tightens; Brent
  touched $110.
- **Washington:** Nvidia chief Jensen Huang tells the Senate that computers
  with Nvidia chips were smuggled into China.
- **Climate:** the UN weather agency calls this the strongest El Niño since
  1950; November first topped +2 °C vs pre-industrial levels.
- **Markets strip:** Bitcoin $53,561 (−9.3%), gold $3,733, WTI $84.36,
  S&P 500 +0.06%, US 10-year 5.10% — plus today's US jobs report and the
  Dec 9 Fed decision (92% priced for +25 bp).
- **Gaza** winter storm floods 20,000 tents; **famine red alert** for Sudan,
  South Sudan and Somalia; **Kim Jong Un** ends his first state visit to
  China; **DeepSeek** gates its frontier open weights, ChatGPT Dots reach
  Plus, Google ships MedGemma 2.
- **Also today:** Nepal's glacier-flood toll reaches 5,366.

Facts were cross-checked against AP, Reuters, UN/WMO, Al Jazeera, NSA and
market reporting of 3–4 December 2026.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.png
```

`main.ts` (Node 22, standard library only) validates and copies `entry.png`
to the output directory — byte-identical on every run, no network.

## Rebuild the image

```sh
node build-map.mjs   # rasterize countries.geo.json into the dotted map in index.html
node render.mjs      # render index.html to entry.png with headless Chromium (playwright-core)
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=ab7ntqk4&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>
