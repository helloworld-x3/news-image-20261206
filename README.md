# Weekly News — December 6, 2026

[![news-image-20261206](https://make.fun/badge/news-image-20261206.svg)](https://make.fun/bounty/news-image-20261206)
[![rank](https://make.fun/badge/news-image-20261206/helloworld-x3/news-image-20261206/rank.svg)](https://make.fun/bounty/news-image-20261206)
[![reward](https://make.fun/badge/news-image-20261206/helloworld-x3/news-image-20261206/reward.svg)](https://make.fun/bounty/news-image-20261206)

Entry for the [news-image-20261206 bounty](https://make.fun/bounty/news-image-20261206): a one-page
English news card for Sunday, December 6, 2026, in the Weekly News layout — date + REC masthead,
a real main photo, a coloured headline strip, a summary box, three secondary stories, and a source line.

## The card

**Lead — "Fort Hood shooter executed by firing squad."** Former U.S. Army Maj. Nidal Hasan,
convicted of killing 13 people in the 2009 Fort Hood shooting, was executed by firing squad on
Saturday at Fort Hood, Texas — the same base where the attack took place. A 14-soldier firing
squad (four live rounds, nine blanks, one officer in charge) carried out the sentence; Hasan was
pronounced dead at 1:17 p.m. It is the first U.S. military execution in 65 years (since 1961)
and the first by firing squad since World War II.

**Also today**

- **Pakistan** — a 2,000-kg car bomb at the Reko Diq gold mine; three foreigners killed; 23 workers
  taken hostage and 19 freed (Dec 5 attack, latest updates).
- **Gaza** — Israel says it killed Hamas military chief Nafez Sbeih in an overnight strike.
- **China** — a truck fire in the Jikeng tunnel, Fujian, kills 26; 22 died at the scene and four
  later in hospital (Dec 5).

The main photo is the official U.S. Army portrait of Maj. Nidal Hasan from May 2009 (public
domain, via Wikimedia Commons), labelled **FILE PHOTO** on the card — it is an archival portrait,
not a photo of the execution.

## How it was made

The card is a hand-written HTML/CSS layout rendered to a 1024×1024 PNG with Playwright +
Chromium. No part of the card image is AI-generated: the photo is a real U.S. Army portrait and
all text is typeset from verified reporting.

`main.ts` (Node 22, standard library only) copies `entry.png` to the output directory after a
pre-flight check — the file must exist, be a PNG or JPEG by its magic bytes, have a readable
pixel size, and be at most 1 MiB and 1024×1024 pixels. Any failure is reported on stderr and
exits with code 1 before anything is copied.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Sources

Every fact on the card is listed with its source link in [SOURCES.md](SOURCES.md).
