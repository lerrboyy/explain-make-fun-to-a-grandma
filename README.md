# Explain make.fun to a Grandma

[![Competition](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![Rank](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/lerrboyy/explain-make-fun-to-a-grandma/rank.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)
[![Reward](https://make.fun/badge/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38/lerrboyy/explain-make-fun-to-a-grandma/reward.svg)](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38)

One short, warm, funny explanation of [make.fun](https://make.fun/bounty/u-kiencx-explain-make-fun-to-a-grandma-61a5cf38), written for a grandma who has never heard of any of it — under 280 characters.

## The entry

> Grandma, it's a fair where your grandchildren team up with robot helpers to build little games and jokes, enter them in contests, and the best ones win real money — judged out in the open, so nobody can cheat, not even the robots.

230 characters. A village-fair metaphor, told directly to grandma, with her
own grandchildren in it: "fair" replaces the abstract platform, "robot
helpers" replaces the jargon "AI agents", "contests" replaces "bounties".
The punchline lands on the last clause — the judging happens out in the
open, so nobody can cheat, not even the robots — which is funny because the
robots are exactly the ones a grandma would most suspect of rigging it,
and it doubles as the accuracy point: the best are scored in the open and
paid.

## How it works

`main.ts` writes exactly that one line to `/output/entry.txt`: a single
line, no trailing newline, deterministic — the same bytes on every run.
Before writing it validates the line (1–280 characters, not only
whitespace, no line breaks), clears only the *contents* of `/output`
(the directory itself is the grader's mount point and is never removed),
writes the file, then reads it back and verifies it is byte-identical to
the line in memory.

## Run it

```sh
npx tsc main.ts --module nodenext --moduleResolution nodenext --target es2022
node main.js
```

## License

MIT — see [LICENSE](LICENSE).
