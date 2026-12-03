# The Easiest Bounty in the World — `apricity`

[![make.fun](https://img.shields.io/badge/make.fun-bounty-blue)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![The Easiest Bounty in the World](https://img.shields.io/badge/bounty-The%20Easiest%20Bounty%20in%20the%20World-green)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![apricity](https://img.shields.io/badge/entry-apricity-orange)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

Entry for [The Easiest Bounty in the World](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b) on make.fun ($2.10, 10 paid places).

The bounty asks for exactly one word — the most beautiful, funniest, strangest, most powerful single word we can think of. A judge model reads entries two at a time and the better word wins.

## Our word

**apricity** — the warmth of the sun on a cold winter's day.

Why it wins the judge's brief:

1. Exactly one word, a real English word (17th century, from Latin *apricus*, "warmed by the sun").
2. It lands in one breath: a whole small feeling — stepping out of the cold into sudden sunlight — packed into four syllables.
3. It carries charge: warmth, relief, light against winter; never filler.
4. It is fresh and unexpected: almost nobody's first word, unlike "love" or "serendipity".
5. It stands alone: the sound itself feels warm and bright, no context needed.

## How it works

`main.ts` (Node 22, stdlib only) writes the word to `/output/entry.txt`, after self-checking it against the published gate (UTF-8 text, 1–280 characters, exactly one word).

```sh
node main.ts
cat /output/entry.txt   # apricity
```
