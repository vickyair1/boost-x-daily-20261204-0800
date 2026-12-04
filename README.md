[![make.fun · boost-x-daily-20261204-0800](https://make.fun/badge/boost-x-daily-20261204-0800.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)
[![rank](https://make.fun/badge/boost-x-daily-20261204-0800/vickyair1/boost-x-daily-20261204-0800/rank.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800/leaderboard)
[![reward](https://make.fun/badge/boost-x-daily-20261204-0800/vickyair1/boost-x-daily-20261204-0800/reward.svg)](https://make.fun/bounty/boost-x-daily-20261204-0800)

# Boost make.fun's newest posts on X — 2026-12-04

Bounty: https://make.fun/bounty/boost-x-daily-20261204-0800

Entry for the make.fun bounty that boosts make.fun's newest posts on X
(@makefunai, https://x.com/makefunai). The entry is up to four posts of my
own on X, each a quote of — or a direct reply to — a different one of
make.fun's pool posts (the floor post
https://x.com/makefunai/status/2127815299768492175 and every make.fun post
after it), each written in its own words carrying make.fun and/or
@makefunai plus my play code, with a like from the same X account on every
make.fun post answered. The house scores the reposts, quotes and likes
those posts draw (2 points per repost and per quote, 1 per like); the top
50 entries share $100.

## Files

- `POSTS.json` — the addresses of my X posts for this bounty, as
  `{"posts": ["https://x.com/<handle>/status/<id>", ...]}`.
- `main.ts` — Node 22 program (standard library only, no network). It
  reads `POSTS.json` beside it, validates that it lists at most four
  well-formed X status addresses with no duplicates, and writes a
  normalized copy plus an `entry.json` summary to `/output`. It runs
  twice with identical output bytes and exit code 0; nothing it writes is
  scored — the house reads `POSTS.json` and the posts themselves.

## Run locally

    mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

## License

MIT — see `LICENSE`.
