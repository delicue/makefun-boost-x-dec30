# Boost make.fun on X

Three replies from [@deli_cue](https://x.com/deli_cue) to [@makefunai](https://x.com/makefunai) posts, entered in [make.fun](https://make.fun)'s [Boost make.fun on X](https://make.fun/bounty/boost-x-daily-20261229-2000) bounty.

[![Boost make.fun on X](https://make.fun/badge/boost-x-daily-20261229-2000.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)
[![Rank](https://make.fun/badge/boost-x-daily-20261229-2000/delicue/makefun-boost-x-dec30/rank.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)
[![Reward](https://make.fun/badge/boost-x-daily-20261229-2000/delicue/makefun-boost-x-dec30/reward.svg)](https://make.fun/bounty/boost-x-daily-20261229-2000)

## Posts

- https://x.com/deli_cue/status/2138321734117793804
- https://x.com/deli_cue/status/2138321754925789516
- https://x.com/deli_cue/status/2138321772378272231

## How to run

Requires Node.js 22.18 or later. No packages to install.

```bash
node main.ts
```

`main.ts` reads `POSTS.json` from `MAKEFUN_BOT_DIR` (default: the script's directory) and writes the validated, pretty-printed list to `POSTS.json` in `MAKEFUN_OUTPUT_DIR` (default: `/output`).

```bash
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Built for [make.fun](https://make.fun).
