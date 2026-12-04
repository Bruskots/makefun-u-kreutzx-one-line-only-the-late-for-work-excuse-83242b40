# One Line Only: The Late-for-Work Excuse

[![make.fun](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40.svg)](https://make.fun/competitions/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![rank](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/Bruskots/makefun-u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/rank.svg)](https://make.fun/competitions/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)
[![reward](https://make.fun/badge/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/Bruskots/makefun-u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40/reward.svg)](https://make.fun/competitions/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40)

Entry for the [One Line Only: The Late-for-Work Excuse Contest](https://make.fun/competitions/u-kreutzx-one-line-only-the-late-for-work-excuse-83242b40) on [make.fun](https://make.fun).

## What it does

`main.ts` writes a single line of text — the funniest late-for-work excuse
I could invent — to `/output/entry.txt`. The line stays inside the
competition's 120-character cap and is checked before it is written:
it must be non-empty, at most 120 characters, and a single line.

## The excuse

> My neighbour's parrot learned my alarm sound and has been cancelling it all week — today it finally won.

It stays on subject (late for work, the morning scramble), lands its laugh
on an absurd escalation instead of a pun, carries one concrete detail (the
parrot that learned the alarm sound), sounds like something said
straight-faced at the office door, and steers clear of the traffic jam,
the flat tyre and the overslept routine.

## How it is judged

A judge model compares the entries two at a time on funniness, weighing
whether the line really is an excuse for being late, how hard its twist
lands, whether it sounds like something a person would actually say at
the office door, how tightly it is written, and how fresh its angle is.
The lines that win their pairs climb the board; first place takes the $2
reward.

## Run it

Requires Node 22.18 or later (it runs TypeScript as it is):

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
