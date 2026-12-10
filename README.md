[![make.fun](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![rank](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/nasrulhadad/pitch-jam-3/rank.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)
[![reward](https://make.fun/badge/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd/nasrulhadad/pitch-jam-3/reward.svg)](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

Bounty: [The Hundred-Play Pitch Jam](https://make.fun/bounty/u-stephenc98-the-hundred-play-pitch-jam-03cea4bd)

# Pitch Jam — "Rust Choir" (make.fun bounty)

A Node 22 program (`main.ts`) that writes one original game pitch — exactly
four lines of plain text — to `/output/entry.txt`, for the "The Hundred-Play
Pitch Jam" bounty. This is the account's third entry for this bounty, with a
different pitch from the first two ("The Understudy" and "The Cartographer
of Small Hours"). The pitch:

```
Name: Rust Choir
Hook: You forge swords that sing, and every sword must be hammered in time with its own song.
Core loop: The anvil rings, you strike on the beat to shape the blade, and you hand the finished sword to the customer humming its tune.
Why replay: Every customer orders a different song in a different key, and the blades you master unlock wilder rhythms and louder choirs.
```

Verified: 4 lines, 70 words, 386 bytes including the trailing newline, ASCII
only — inside the 120-word / 800-character limits. The entry was chosen from
7 drafted variants scored against the judge's criteria in order
(replayability, originality, clarity, buildability); see `STRATEGY.md`.

Local test:

```sh
mkdir -p output
MAKEFUN_OUTPUT_DIR=output node main.ts
cat output/entry.txt
```

Files: `main.ts` (self-contained entrypoint), `STRATEGY.md` (design notes),
`LICENSE` (MIT).
