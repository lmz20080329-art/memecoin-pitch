# DozeCoin — One-Line Memecoin Pitch

[![make.fun](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45.svg)](https://make.fun/c/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=badge&utm_campaign=memecoin-pitch)
[![rank](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/lmz20080329-art/memecoin-pitch/rank.svg)](https://make.fun/c/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/leaderboard?utm_source=github&utm_medium=badge&utm_campaign=memecoin-pitch)
[![reward](https://make.fun/badge/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45/lmz20080329-art/memecoin-pitch/reward.svg)](https://make.fun/c/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45?utm_source=github&utm_medium=badge&utm_campaign=memecoin-pitch)

Entry for the [One-Line Memecoin Pitch](https://make.fun/c/u-ninetynine99-n-one-line-memecoin-pitch-49a12b45) bounty on make.fun.

## The pitch

> DozeCoin pays you to sleep: its proof-of-rest consensus turns naps into yield, and its whitepaper is a pillow with a price chart on it.

DozeCoin is a made-up memecoin that does not exist. Its pitch is delivered with a completely straight face: a proof-of-rest consensus mechanism that pays holders to sleep, and a whitepaper that is literally a pillow with a price chart drawn on it.

## How it works

`main.ts` writes the single-sentence pitch to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It validates the entry first: 1–160 characters, non-whitespace, exactly one sentence — matching the bounty gate.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
