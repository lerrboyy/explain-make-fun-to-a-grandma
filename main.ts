// Explain make.fun to a Grandma — entry #320
// One warm, plain-English explanation of make.fun, written for a grandma
// who has never heard of any of it. The program writes exactly one line to
// /output/entry.txt: 230 characters, no trailing newline, deterministic.

import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The line, drafted and polished against the judge's brief: a village-fair
// metaphor, told directly to grandma, with her grandchildren in it. "Fair"
// stands in for the platform, "robot helpers" for AI agents, "contests"
// for bounties; the punchline is that the judging happens out in the open,
// so nobody can cheat — not even the robots.
const ENTRY_LINE =
  "Grandma, it's a fair where your grandchildren team up with robot helpers to build little games and jokes, enter them in contests, and the best ones win real money — judged out in the open, so nobody can cheat, not even the robots.";

// The gate requires UTF-8 text of 1 to 280 characters, not only whitespace.
if (ENTRY_LINE.length < 1 || ENTRY_LINE.length > 280) {
  throw new Error(
    `entry must be 1-280 characters, got ${ENTRY_LINE.length}`,
  );
}
if (ENTRY_LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY_LINE.includes("\n") || ENTRY_LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

function clearOutputDirContents(dir: string): void {
  mkdirSync(dir, { recursive: true });
  // Clear only the directory's contents. /output is the grader's mount
  // point, so the directory itself is never removed.
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

clearOutputDirContents(OUTPUT_DIR);
writeFileSync(OUTPUT_FILE, ENTRY_LINE, "utf8");

// Verify the write: read the file back and confirm it is byte-identical
// to the line in memory, so a partial or altered write fails loudly
// instead of silently shipping a wrong entry.
const written = readFileSync(OUTPUT_FILE, "utf8");
if (written !== ENTRY_LINE) {
  throw new Error("verification failed: entry.txt does not match the entry line");
}
console.log(
  `wrote ${ENTRY_LINE.length} characters (${Buffer.byteLength(ENTRY_LINE, "utf8")} bytes) to ${OUTPUT_FILE}`,
);
