# SOL Tomorrow: The Sharpest Call Wins

[![make.fun · u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![rank](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/ffyhere-dot/sol-tomorrow-call/rank.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)
[![reward](https://make.fun/badge/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882/ffyhere-dot/sol-tomorrow-call/reward.svg)](https://make.fun/bounty/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882?utm_source=github&utm_medium=readme&utm_campaign=u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882)

Entry for the [SOL Tomorrow: The Sharpest Call Wins](https://make.fun/competitions/u-hamsyh-sol-tomorrow-the-sharpest-call-wins-7941f882) bounty on make.fun.

## The call

> SOL closes tomorrow at $64.50-$65.50: after sliding 5% from $70.46 to $66.70, sellers still control the tape and $66 support is cracking, so follow-through selling carries SOL toward $62-$64. A daily close above $70 voids the call.

- **Prediction:** SOL closes tomorrow (2026-12-05) at $64.50–$65.50.
- **Thesis:** SOL slid ~5% in a day from $70.46 to $66.70 and is now testing $66 support; sellers still control the tape, so follow-through selling carries it toward the $62–$64 zone.
- **Invalidation:** a daily close above $70 voids the call.

Prices are as verified on 2026-12-04 ~18:05 Beijing time (CoinGecko $66.66, Kraken $66.72, Coinpaprika $66.66; 24h low $65.98, 24h high $69.74, 24h VWAP ~$67.54).

## How it works

`main.ts` (Node 22.18+) writes the call to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`): UTF-8, no trailing newline, mode 0644, deterministic output, with a 1–300 character length guard matching the competition gate.

## Run locally

```bash
node --version            # needs >= 22.18
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
