import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Moon, finally answering back. Built on the winning joke formula:
// a concrete artifact (the ledger) + a specific number (4,096,213)
// + a reversal (every wish granted exactly as worded) + the punchline
// landing on the last word (the werewolves have unionised).
// Revision: the first draft answered wishes only; the brief is wishes,
// howls AND late-night promises, so the ledger now covers all three,
// with a concrete 3 a.m. detail.
const LINE =
  "I kept a ledger of every wish, howl and 3 a.m. promise you ever made: 4,096,213 of them. I granted them all exactly as worded — that's why your ex is back, the tides are late, and the werewolves have unionised.";

const MAX_CHARS = 240;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

if (LINE.length < 1 || LINE.length > MAX_CHARS || LINE.trim().length === 0) {
  console.error(`refusing to write: line is ${LINE.length} characters, gate is 1-${MAX_CHARS}`);
  process.exit(1);
}
if (LINE.includes("\n")) {
  console.error("refusing to write: entry must be a single line");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== LINE) {
  console.error(`verification failed: entry.txt is ${written.length} characters, expected ${LINE.length}`);
  process.exit(1);
}
console.log(`wrote ${outDir}/entry.txt (${LINE.length} characters)`);
