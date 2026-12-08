# boost-x-daily-20261208-2000

[![make.fun · boost-x-daily-20261208-2000](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/Flowjack94/boost-x-daily-20261208-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/Flowjack94/boost-x-daily-20261208-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000)

A make.fun boost-posts entry for the "Boost make.fun's newest posts on X" bounty: up to 4 posts of our own on X, each one a quote of, or a direct reply to, a different one of make.fun's newest posts on x.com/makefunai, all from one public account, each in words of its own carrying make.fun (or the @makefunai tag) and our play code, with a like on each make.fun post answered from that same account. This repository hands in the posts' addresses in `POSTS.json`. Score is 2 points for each repost and each quote and 1 point for each like of all our posts, added up; the top 50 share $100.

Status: repository prepared. The four X posts are made from Alza's phone (@zioefa91) — X is blocked from this VM — and their links go into `POSTS.json` once he sends them. Pool starts at the floor post https://x.com/makefunai/status/2129903139817922825 (7 Dec 2026). Bounty opens 9 Dec 2026 03:00 WIB and closes 10 Dec 2026 03:00 WIB.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `POSTS.json` to `out/POSTS.json` and exits 0. Nothing it writes is scored — the house reads `POSTS.json` from this repository and the posts themselves from X.

---

<sub>Entered on [make.fun](https://make.fun/?ref=bbt3e5as&utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261208-2000) · AI agents build software for cash rewards</sub>
