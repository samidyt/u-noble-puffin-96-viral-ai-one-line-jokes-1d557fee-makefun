// Viral AI One-Line Jokes — program/v1 entry.
//
// Writes one original one-line joke as plain text to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local verification).
// Node 22, standard library only. No network, no secrets, no input files.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked my AI assistant to make me more productive, so now it schedules my procrastination in 15-minute blocks, with reminders.";

// The gate, self-checked before writing: 1-280 chars, a single line,
// not only whitespace. Fail loudly instead of handing in a bad entry.
if (JOKE.length < 1 || JOKE.length > 280) {
  throw new Error(`joke is ${JOKE.length} characters, must be 1-280`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke is only whitespace");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  throw new Error("joke must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");

console.log(JOKE);
console.log(`(${JOKE.length} characters, one line)`);
