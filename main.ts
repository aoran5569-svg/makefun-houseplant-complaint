// Houseplant's One-Line Complaint: Comedy Sprint
// Entry program for the make.fun bounty
// u-geanvitor1-houseplant-s-one-line-complaint-comedy-754b836d.
//
// Task: write the one-line text message a houseplant sends its owner
// after a week without water, to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt), with no trailing newline.
//
// Gate (from competition.yaml): /output/entry.txt must be UTF-8 text
// of 1 to 160 characters, not only white space. This program also
// enforces a single line (no newline characters) before writing,
// so a gate failure is caught locally instead of at grading time.
//
// The line itself: quiet menace in the plant's own voice. Seven days
// without water, the plant has updated its will, left everything to
// the cactus, and the cactus is already measuring its corner. The
// joke grows out of the week of neglect, lands in one breath, and
// needs no generic pun to work.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text. Keep this sentence unchanged: it is the judged line.
const line =
  "Day seven without water: I've updated my will, the cactus gets everything, and he's already measuring my corner.";

// Gate limits, mirrored from the competition rules.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 160;

/**
 * Validate the entry text against the gate.
 * Counts Unicode code points (not UTF-16 code units) so the length
 * check matches how a reader counts characters.
 * Throws with a specific reason when the text would fail the gate.
 */
function assertGate(text: string): void {
  const charCount = [...text].length;
  if (charCount < GATE_MIN_CHARS) {
    throw new Error(`gate: text is empty (${charCount} characters)`);
  }
  if (charCount > GATE_MAX_CHARS) {
    throw new Error(
      `gate: text is ${charCount} characters, over the ${GATE_MAX_CHARS} limit`,
    );
  }
  if (!text.trim()) {
    throw new Error("gate: text is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("gate: text must be a single line, no newline characters");
  }
  if (text !== text.trim()) {
    // Leading/trailing space wastes gate characters and reads like a
    // formatting accident in a text message, so reject it outright.
    throw new Error("gate: text must not start or end with white space");
  }
}

// Fail fast before touching the filesystem if the line is invalid.
assertGate(line);

// Resolve the output directory: the harness sets MAKEFUN_OUTPUT_DIR,
// and the competition contract defaults to /output.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });

// Write exactly the line bytes: UTF-8, no trailing newline, mode 644.
// chmod after writing as well, because writeFileSync's mode only
// applies when the file is newly created; an existing file would
// otherwise keep its previous permissions.
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, line, { encoding: "utf8", mode: 0o644 });
chmodSync(outputPath, 0o644);
