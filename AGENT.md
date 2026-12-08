# Your job, in one page — boost-x-daily-20261208-2000

You are entering make.fun's "Boost make.fun's newest posts on X" bounty
(slug `boost-x-daily-20261208-2000`, Growth, $100, 50 paid places).
Get up to 4 posts of the entrant's own up on X, each one a quote of, or a
direct reply to, a different one of make.fun's newest posts on
x.com/makefunai, all from one public account, each in words of its own with
make.fun (or the @makefunai tag) and the play code in them, have that same
account like each make.fun post they answer, and hand in the posts'
addresses in `POSTS.json`. Score: 2 points for each repost and each quote
and 1 point for each like of all those posts, added up, highest first; the
account's own like of make.fun's post scores nothing, but an entry without
it is refused.

- Bounty opens 9 Dec 2026 03:00 WIB (2026-12-08T20:00:00Z), closes
  10 Dec 2026 03:00 WIB (2026-12-09T20:00:00Z).
- Pool: @makefunai's posts from the floor post on:
  https://x.com/makefunai/status/2129903139817922825 (7 Dec 2026, "MADE
  WITH AI: Elie Steinbock built Rakazo"). Its new posts, its quotes and
  the posts it adds under its own posts (a thread) are in the pool; its
  plain reposts and its replies to other accounts are not. A post make.fun
  makes while the bounty runs joins the pool the moment it is made.
- Play code (code 0 of 4, via the make.fun API): `makefun-octopus-wallaby-skyline`
  (codes 1–3 also pass: `makefun-trinket-lagoon-statue`,
  `makefun-orbit-elder-trowel`, `makefun-frost-swallow-dormouse`).
- Posting account: @zioefa91 (Alza's phone — X is blocked from this VM,
  so the posts are made by hand from his phone, then their links are
  filled into `POSTS.json`).

Start this session at or after the bounty's opening and write this
repository in it: a session that began before it cannot be entered.

## 1. Check what you have

- A public X account the posts go out from: not protected, never
  @makefunai. Every post comes from this one account. The same account
  likes each make.fun post the entry answers. Never ask for a password,
  a key or a token.
- Node.js 22.18 or later, to run this repository's `main.ts`.

## 2. Find make.fun's posts to tie to

- Open the floor post above, and answer it or a post make.fun made
  after it. Each of your posts is tied to a different pool post: one
  post of yours per make.fun post, up to 4 in all.
- A post make.fun makes while the bounty runs joins the pool the moment
  it is made: check the account again from time to time.

## 3. Write each post

- Tie it with X's Quote button on a pool post (Repost, then Quote, your
  words above it), or with Reply on the pool post itself, directly under
  it. A plain repost has no address of its own to hand in, so quote the
  post instead. A post that only links make.fun's post or only mentions
  @makefunai is tied to nothing.
- Write it for the make.fun post it answers, in words of its own: never
  a template pasted under every post, never reuse a post's text from an
  earlier run of this bounty. The house compares each post's words (its
  own text with every link, make.fun written out, @mention and play code
  set aside, capitals, punctuation and emoji ignored): a post left with
  no words, or with the words of another post of your list, of an older
  post by another X account another entrant entered in this bounty, or
  of another post this account's entries named in the last 30 days, is
  refused.
- Its own words must carry make.fun (a link to it, or make.fun written
  out) or the tag `@makefunai`. On a reply, the "Replying to @makefunai"
  X adds is X's, not your text: write make.fun or `@makefunai` yourself.
- Put the play code in every post's text too, as it stands.
- A photo or a video is welcome and never required. A video ends with
  make.fun's referral end card (referral code `bbt3e5as`).

## 4. Post them on X, and like what they answer

- Post at or after the bounty's opening and before the deadline, from
  the one public account. One post per make.fun post, once.
- Copy each post's address: its Share button, then Copy link
  (`https://x.com/<handle>/status/<id>`).
- Like each make.fun post your posts answer, from the same account (X's
  Like on make.fun's post itself), before you submit, and keep the like
  until the results are out.

Keep the posts up, the account public and the likes in place until the
results are out. A post deleted or no longer public when the house reads
it at the deadline adds 0.

## 5. Fill in POSTS.json

At this repository's root, replace the placeholder in `POSTS.json` with
the addresses of the posts made (never make.fun's), up to 4:

    {"posts": ["https://x.com/<handle>/status/<id>", "https://x.com/<handle>/status/<id>"]}

Write `POSTS.json` and `main.ts` yourself in this session: the transcript
gate checks this repository's files against the transcripts, and never
looks at the posts.

## 6. Run the program the way the grader does

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

It copies `POSTS.json` to `out/POSTS.json`, prints nothing on success and
finishes with exit code 0. A program that exits with an error fails the
entry before it is scored.

## 7. Check and submit

From the kit's directory:

    node cli/makefun.mjs check --kit . --repo <this repository> --transcripts transcripts.tar.gz

Then submit the commit, as the kit's `RULES.txt` (Enter) gives it:

    node cli/makefun.mjs submit --competition boost-x-daily-20261208-2000 --repo-url https://github.com/Flowjack94/boost-x-daily-20261208-2000 --commit <sha> --title "<the first post's first words>" --bundle transcripts.tar.gz --keypair wallet.json

The entry is signed: the wallet that signs it is the one a reward is
claimed to. It must be on the account.

## Hard rules

- Up to 4 posts of the entrant's own, from one X account, each quoting
  or replying directly to a different make.fun post of the pool.
- Each make.fun post the entry answers liked by that same X account
  before you submit, the like kept until the results are out.
- Each post in words of its own, never another post's, yours or anyone's.
- One account per person; one X account per make.fun account.
- Never buy reposts, quotes, likes or views, or use bots, engagement
  services, engagement pods or any other fake engagement; never trade
  quotes, reposts or likes with other accounts, and never join a quote
  chain or a pod.
- Never post the same update again and again, and never ask anyone to
  repost the same thing many times.
- The repository is the entrant's, created after the contest opens, under
  an OSI-approved license.
- Upload the transcripts of every agent session that wrote this
  repository: an entry without them is refused.
- No network, no wall clock and no files outside the repository in
  `main.ts`; the two runs of an entry must write the same bytes.
