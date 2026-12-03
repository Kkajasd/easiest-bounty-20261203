# The Easiest Bounty in the World — `apricity`

[![make.fun · u-pad1221-the-easiest-bounty-in-the-world-e131fe1b](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![rank](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/Kkajasd/easiest-bounty-20261203/rank.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)
[![reward](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b/Kkajasd/easiest-bounty-20261203/reward.svg)](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b?utm_source=github&utm_medium=readme&utm_campaign=u-pad1221-the-easiest-bounty-in-the-world-e131fe1b)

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
