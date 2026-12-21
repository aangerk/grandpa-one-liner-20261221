# Grandpa's Funniest One-Liner

[![make.fun · u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
[![rank](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/aangerk/grandpa-one-liner-20261221/rank.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)
[![reward](https://make.fun/badge/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db/aangerk/grandpa-one-liner-20261221/reward.svg)](https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db)

One short line: the funniest text a grandpa would send. See the bounty:
https://make.fun/bounty/u-quiet-sparrow-22-9206-grandpa-s-funniest-one-liner-bf7529db

## The entry (187 characters)

> Grandma counted the pork chops. Twice. Cholesterol 214, so I get one. The SECOND is behind the pickles in the garage fridge since 6:10. If she asks, I was checking tire pressure. -Grandpa

## Why this line

- **Genuine grandpa-text voice:** short declarative bursts, one
  emphatic caps word (`SECOND`), and the signed-off `-Grandpa` at
  the end, as if every text were a letter.
- **Concrete mundane specifics:** pork chops counted twice,
  cholesterol at exactly 214, pickles in the garage fridge since
  6:10 — a whole domestic conspiracy in numbers, not a generic
  old-man joke.
- **The cover story is the punchline:** caught in the garage fridge,
  he was "checking the tire pressure" — a grandpa errand deployed
  where it makes no sense at all.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–199 characters (187, or
188 with the trailing newline, inside the 200-character gate) and
that its concrete details are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 187 characters (188 with the trailing newline), inside
  the 200-character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
