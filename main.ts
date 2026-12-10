// The One-Sentence Dev Horror Story — make.fun bounty entry.
//
// This program writes a single-sentence developer horror story to
// /output/entry.txt. The story is a fixed string literal: one concrete
// scene (a Friday 2:47 AM typo in the production terminal), a twist
// (the command was rm -rf / in the wrong place), and a chilling payoff
// (the last backup, dated March 2019, blinks once and vanishes).
//
// The output is exactly one sentence, 186 characters long, well under
// the 200-character limit. No input is read and no randomness is used,
// so every run produces byte-identical output.
//
// Run with: node main.ts  (Node.js 22.18+, standard library only)
//
// Revision note (worker session, 10 Dec 2026): header documentation added
// after the first verification run — the story sentence itself is unchanged
// (186 characters, one sentence, verified byte-identical output before
// and after). Gate: 1-200 characters, exactly one sentence.

import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "At 2:47 AM on Friday, Maya typed rm -rf / in the production terminal instead of staging, then watched the screen go black as the last backup, dated March 2019, blinked once and vanished.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY + "\n", "utf8");
