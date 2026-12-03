// The Easiest Bounty in the World — entry program.
//
// The bounty asks for exactly one word: the most beautiful, funniest,
// strangest, most powerful single word we can think of. A judge model reads
// entries two at a time and the better word wins.
//
// Our word: "apricity" — the warmth of the sun on a cold winter's day.
// Why it wins the judge's brief, criterion by criterion:
//   1. Exactly one word, a real English word (17th-century, from Latin
//      apricus, "warmed by the sun").
//   2. It lands in one breath: a whole small feeling — stepping out of the
//      cold into sudden sunlight — packed into four syllables.
//   3. It carries charge: warmth, relief, light against winter; never filler.
//   4. It is fresh and unexpected: almost nobody's first word, unlike "love"
//      or "serendipity", the obvious picks everyone reaches for.
//   5. It stands alone: the sound itself feels warm and bright, no context
//      needed to feel it.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "apricity";

// Self-check against the published gate before writing: the entry must be
// UTF-8 text of 1-280 characters, not only whitespace, and exactly one word.
const entry = WORD.trim();
if (
  entry.length < 1 ||
  entry.length > 280 ||
  !/^[A-Za-z]+$/.test(entry) ||
  entry.includes(" ")
) {
  throw new Error("entry fails the gate: not exactly one word");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
