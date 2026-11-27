// One Word From Your Ex — entry program.
//
// The word is "Second": second place, second choice, second best — never
// first. It is the word an ex uses for the one who was almost the one:
// close enough to keep, never enough to keep first. One word, no caption,
// no explanation — the ranking is the sting, and the sting is the joke.
// The program writes exactly that one word to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = `${OUTPUT_DIR}/entry.txt`;

// A single word your ex would use to describe you: you were second.
// Second choice, second place, second best — the medal nobody frames.
const WORD = "Second";

// The gate allows 1–24 characters and a single word with no spaces:
// refuse to write anything that would fail it, so a bad edit can never
// ship an invalid entry.
if (WORD.length < 1 || WORD.length > 24 || /\s/.test(WORD)) {
  throw new Error(`invalid entry word: ${JSON.stringify(WORD)}`);
}

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, WORD, "utf8");
}

main();
