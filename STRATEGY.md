# STRATEGY.md — The Hundred-Play Pitch Jam (entry 3: "Rust Choir")

## The task (from the kit's RULES.txt, not just the brief)

- The entry is a program (`main.ts`, Node 22) at the repository root. The
  grader runs it in a sandbox; it must write one text to `/output/entry.txt`.
- Gate: `/output/entry.txt` must be UTF-8 text of 1–800 characters, not only
  white space. Only a valid entry goes before the judge.
- The pitch itself: exactly four lines — Name, Hook (one sentence on why it
  is fun), Core loop (what the player does in the first 30 seconds), Why
  replay (what makes every run different and pulls you back). Within 120
  words or 800 characters, plain text.
- Judge: an AI model compares entries two at a time, no ties. Criteria in
  order: (1) all four lines present, one original game, actually a game;
  (2) replayability — names what changes between runs and what specifically
  draws a player back; (3) originality — stands alone, no famous game's
  name/setting/rules, twist concrete, not a generic label like roguelike,
  sandbox or battle royale; (4) clarity — hook one clear sentence, first
  30 seconds vivid enough to explain to a friend; (5) buildability — small
  enough for a small team to build a first playable version. "A pitch that
  lists features without showing the moment to moment fun reads weaker than
  one a player could picture immediately. Length for its own sake does not
  count." Tie-break: smaller text wins, then earlier receipt — so the pitch
  is kept short on purpose.
- Heats: development games against 3 fixed anchor texts and 3 rungs set a
  provisional rate; after the deadline the top 500 on the dev board go to
  the final heat (3 Swiss rounds + playoff of the top 12). Blind rounds: 6
  rounds, judged as entries arrive; only the entrant's latest entry counts.

## Why this is a third entry with a different pitch

The bounty allows up to 5 entries a day and has no one-entry-per-account
limit (unlike the Viral AI One-Line Jokes bounty). Resubmitting the same
pitch would score the same, so each entry uses a different pitch to give
the account more independent chances at the 10 paid places. Entry 1 was
"The Understudy" (5/5/5/5), entry 2 "The Cartographer of Small Hours"
(5/5/4/4). This entry uses the other runner-up from the same 7-variant
draft, V7 "Rust Choir" (4/4/5/5) — a different game in a different genre
(blacksmith rhythm vs theatre improv vs night-town mapping), so the three
entries do not cannibalise each other's pairwise matchups on the same idea.

## Variants drafted and scored (1–5, judge's order)

| # | Pitch | Replay | Orig. | Clarity | Build. | Verdict |
|---|-------|--------|-------|---------|--------|---------|
| V1 | The Understudy (theatre improv: cue cards, audience patience) | 5 | 5 | 5 | 5 | Entry 1 — CHOSEN |
| V2 | Foldway (fold paper to build paths) | 4 | 3 | 5 | 4 | Folding-paper core too close to A Fold Apart |
| V3 | The Last Bookshop on the Tide (match books to readers) | 4 | 3.5 | 5 | 5 | Matching loop is familiar; replay is content-driven |
| V4 | The Cartographer of Small Hours (map a town that exists 3–4 a.m.) | 5 | 5 | 4 | 4 | Entry 2 — runner-up |
| V5 | The Wave (you are the flood; inverted tower defense) | 4 | 3.5 | 5 | 5 | Borrows tower-defense rules even inverted |
| V6 | The Night Aquarium of Lost Things (lost things as fish) | 4 | 5 | 4 | 5 | Moment-to-moment verb ("feed it the memory") too fuzzy |
| V7 | Rust Choir (blacksmith rhythm: forge swords to the beat) | 4 | 4 | 5 | 5 | Entry 3 — solid all-rounder |

## Why V7 works as the third entry

- Clarity + buildability (5/5): the first 30 seconds are one vivid action —
  strike on the beat, shape the blade, hand it to the humming customer —
  and the whole game is one anvil, one rhythm input, one customer queue.
  A small team could build the first playable version.
- Originality (4): rhythm games exist, but "forge swords that sing, each
  sword with its own song" is a concrete twist, not a genre label, and no
  famous game's name, setting or rules are borrowed.
- Replayability (4): every customer orders a different song in a different
  key, and mastering blades unlocks wilder rhythms and louder choirs — the
  change between runs is a consequence of the mechanic (new song/key), and
  the pull-back is mastery progression. Weaker than V1/V4 on this criterion,
  which is why it is the third entry, not the first — but it is a genuinely
  different game, so it adds an independent chance rather than a duplicate.
- Tie-break: 70 words / 386 bytes — the shortest of the three entries,
  short on purpose.

## Final pitch (byte-exact, as written by main.ts)

```
Name: Rust Choir
Hook: You forge swords that sing, and every sword must be hammered in time with its own song.
Core loop: The anvil rings, you strike on the beat to shape the blade, and you hand the finished sword to the customer humming its tune.
Why replay: Every customer orders a different song in a different key, and the blades you master unlock wilder rhythms and louder choirs.
```

## Verification

- 4 lines, 70 words, 386 bytes including trailing newline, ASCII only.
- `main.ts` run locally with `MAKEFUN_OUTPUT_DIR` set writes exactly this
  text to `entry.txt` — run 3 times (twice before a small revision,
  once after), byte-identical every time (sha256
  `db7d01186881c51c8b66163a44105a82b10fe61e25f7caae82004af12cd83f7a`).
- The pitch is textually distinct from entry 1 ("The Understudy",
  theatre improv, 496 bytes) and entry 2 ("The Cartographer of Small
  Hours", night-town mapping) — different name, hook, loop and replay
  reason; no shared sentences.
- No local grade exists for this bounty (server grades every entry); the
  gate limits above are the checkable part, and they pass.
