// Entry for the make.fun bounty "One-Line Memecoin Pitch".
// The program prints one invented memecoin pitch into /output/entry.txt.
// Node 22, no network, same output on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "$RECEIPT: the only coin backed by every expense report you were too lazy to file, now trading at the exact value of your unclaimed mileage.";

function checkPitch(text: string): void {
  // The bounty caps the pitch at 160 characters, so refuse to write a pitch
  // the sealed scorer would throw out instead of guessing.
  if (text.length > 160) {
    throw new Error(`pitch is ${text.length} chars, over the 160-char cap`);
  }
  // One pitch means one line. A newline in the middle would split it into
  // two texts and the scorer would see something else entirely.
  if (text.includes("\n")) {
    throw new Error("pitch must be a single line");
  }
  // The pitch should read like a person wrote it, so keep em dashes, en
  // dashes and stacked semicolons out of it and fail here if one slips in.
  if (/[\u2014\u2013;]/.test(text)) {
    throw new Error("pitch must not contain an em dash, en dash or semicolon");
  }
  if (text.trim().length === 0) {
    throw new Error("pitch must not be blank");
  }
}

checkPitch(PITCH);

// The grader calls the program with no arguments, so it writes to /output.
// Passing a directory is only for checking the output locally.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
