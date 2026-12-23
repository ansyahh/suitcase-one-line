// Entry for the make.fun bounty "One Line From Your Suitcase After the Trip".
// The whole job is deliberately small: emit exactly one deadpan line, spoken
// by the suitcase, to the file the gate reads. Nothing else is printed, so a
// second run simply rewrites the same bytes.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// One grievance, stacked the way it actually happened: sat on to force the
// zip shut, hauled home, then abandoned by the door still holding the damp
// swimsuit. 111 characters, comfortably inside the 1-160 gate.
const SUITCASE_LINE =
  "You sat on me to close me, then left me by the door for eight days with your damp swimsuit still sealed inside.";

function emitLine(path: string, line: string): void {
  // The gate only judges 1-160 characters on one line; fail loudly here
  // rather than ship a line the judge never sees.
  if (line.length < 1 || line.length > 160 || line.includes("\n")) {
    throw new Error(`line must be 1-160 characters, got ${line.length}`);
  }
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line + "\n", "utf8");
}

emitLine(OUTPUT_PATH, SUITCASE_LINE);
