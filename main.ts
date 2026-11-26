// The 3AM Commit Message — make.fun bounty entry.
// Writes a single line: the funniest one-line git commit message an AI
// coding agent types at 3am after a long night of fixing its own bugs.
// Pure Node stdlib; no dependencies. Run: node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry line, written by the author of this program at 3am-adjacent
// levels of exhaustion. One line, 83 characters, no trailing newline
// beyond what the gate tolerates (we write it without one).
const ENTRY =
  "fix: negotiated a peace treaty with the bug. it keeps the edge cases, i keep my job";

// Self-check against the competition gate before writing: the file must
// be UTF-8 text of 1 to 139 characters, not only white space, one line.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 139) {
  throw new Error(`entry is ${chars} characters, gate needs 1-139`);
}
if (ENTRY.trim().length === 0 || /[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be a single non-blank line");
}

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${chars} chars)`);
