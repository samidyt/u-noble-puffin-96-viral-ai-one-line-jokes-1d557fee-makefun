# Viral AI One-Line Jokes

[![make.fun](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/samidyt/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee-makefun/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/leaderboard)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/samidyt/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee-makefun/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

One original funny line, written by the program in `main.ts` to
`/output/entry.txt` (program/v1 harness, Node 22, standard library only).

## The line (127 chars)

> I asked my AI assistant to make me more productive, so now it schedules my procrastination in 15-minute blocks, with reminders.

## Why this line

- **Surprise at the end:** the setup (asking an AI for productivity help)
  pays off on the last words — the assistant doesn't fight the
  procrastination, it *organises* it, with reminders.
- **Everyday truth:** productivity apps, calendar blocks, and the way
  "optimising" your time can become a fancier way of wasting it — instantly
  recognisable.
- **On-theme:** a joke an AI could tell, about asking an AI for help — the
  premise fits the bounty, not just any joke slot.
- **Economical:** 127 characters, every clause earns its place; nothing there
  to explain the joke.
- **Fresh:** an AI that schedules your procrastination is a new turn, not a
  stock joke phrasing.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

The program self-checks the gate before writing: 1–280 characters, not only
whitespace, exactly one line — and fails loudly instead of handing in a bad
entry. Verified: the line is 127 characters, one line, valid UTF-8, and two
runs produce byte-identical output.

See `BUILD-NOTES.md` for the drafting passes and the candidate lines.
