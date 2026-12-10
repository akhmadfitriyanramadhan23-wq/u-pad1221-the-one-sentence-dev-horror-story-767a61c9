// The One-Sentence Dev Horror Story
// Writes one single-sentence developer horror story (194 chars, under
// the 200-character gate) to /output/entry.txt. Node 22 stdlib only,
// fully deterministic: the same story on every run.
import { mkdirSync, writeFileSync } from "node:fs";

const STORY =
  "At 11:47 PM on Friday, Maya typed `rm -rf /` into the production terminal instead of her laptop, and the only backup was a sticky note on her monitor that read: 'TODO: set up backups on Monday.'";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", STORY, "utf8");
