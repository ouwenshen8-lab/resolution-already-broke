// The Resolution I Already Broke: One Funny Line (make.fun)
//
// Writer's note: I drafted 14 candidates (see candidates.txt beside this
// entry) across gym, sugar, money, snooze, cooking, meditation, reading,
// flossing and doomscrolling. The diet and gym lines were vivid but they
// are the resolutions every entrant reaches for first, and the judge
// rewards originality after the instant laugh. The doomscrolling line won
// because the failure is the cure itself: the narrator is not just
// scrolling again, they are deep in the comments of a video about
// quitting. That meta turn is the laugh, "400 comments" makes it feel
// confessed rather than invented, and ending on the video title gives
// the line a killer last phrase instead of trailing off. Revision pass:
// the first draft said "then celebrated by reading 400 comments"; cutting
// that to "by 12:03 a.m. I was 400 comments deep" proves how fast the
// resolution died (three minutes into the year), swaps a soft verb for
// the image of being buried in a comment thread, and gets the title --
// the punchline -- in front of the judge sooner.
//
// The program writes exactly that one line to entry.txt in the output
// directory (MAKEFUN_OUTPUT_DIR, default /output), after checking it
// against the competition gate: 1..160 characters, one line, not blank.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'I resolved to stop doomscrolling; by 12:03 a.m. I was 400 comments deep under a video called "How to Quit Doomscrolling."';

function validate(line: string): void {
  // Count code points, not UTF-16 units, so the 160 cap matches the gate
  // even if a future edit adds an emoji or an accented character.
  const length = [...line].length;
  if (length < 1 || length > 160) {
    throw new Error(`line must be 1..160 characters, got ${length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }
  if (line !== line.trim()) {
    throw new Error("line must not have leading or trailing whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("line must be a single line");
  }
  if (line.includes("\t")) {
    throw new Error("line must not contain tabs");
  }
  if (line.includes("  ")) {
    throw new Error("line must not contain double spaces");
  }
  // No control characters or other stray whitespace: what the judge
  // reads should be exactly the sentence above, nothing invisible.
  if (/[\u0000-\u001f\u007f]/.test(line)) {
    throw new Error("line must not contain control characters");
  }
}

function main(): void {
  validate(LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const entryPath = join(outputDir, "entry.txt");
  writeFileSync(entryPath, LINE, "utf8");
  // Read it back and re-validate: a truncated or mangled write should
  // fail loudly here rather than silently score zero at the gate.
  const written = readFileSync(entryPath, "utf8");
  if (written !== LINE) {
    throw new Error("entry.txt does not match the intended line");
  }
  validate(written);
}

main();
