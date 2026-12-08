// Entry for make.fun's "Boost make.fun's newest posts on X" bounty
// (boost-x-daily-20261208-2000, Node 22, standard library only).
// The entry is the posts themselves: up to 4 posts of our own on X, all
// from one public account, each quoting or replying directly to a different
// one of make.fun's newest posts on x.com/makefunai, carrying make.fun (or
// the @makefunai tag) and our play code in its own words, with a like on
// each make.fun post answered. This program only hands POSTS.json over:
// it copies it from the repository root to /output/POSTS.json and exits 0.
// The house reads POSTS.json from the repository and the posts from X;
// nothing this program writes is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
