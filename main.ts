// One Word Monday — make.fun entry.
// My Monday, in exactly one word: "Mondaze" — Monday plus daze, the
// foggy, half-awake feeling of the first morning after the weekend.
// This program writes that single word to entry.txt and nothing else.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const WORD = "Mondaze";

function checkWord(word: string): void {
  const chars = [...word].length;
  if (chars < 1 || chars > 16) {
    throw new Error(`Word must be 1-16 characters, got ${chars}.`);
  }
  if (word.trim().length === 0) {
    throw new Error("Word must not be only whitespace.");
  }
  if (/\s/.test(word)) {
    throw new Error("Word must be a single word with no whitespace.");
  }
}

checkWord(WORD);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), WORD, "utf8");
