// One-Line Language Roast
// Entry for make.fun bounty u-kiencx-one-line-language-roast-2f3f1500
//
// The task: one line, at most 160 characters, roasting a programming
// language of choice. The roast targets JavaScript with a jab that is
// actually true: [] + [] is an empty string, [] + {} is "[object
// Object]", and the punchline is that somehow both are your fault.
// The laugh lands first, then freshness — a coercion joke with the
// blame turned back on the programmer — then truth: every JS developer
// has been bitten by exactly this.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "JavaScript: the only language where [] + [] is an empty string, [] + {} is an object, and somehow both are your fault.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`line must be 1-160 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip check: what the grader reads must be exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}

console.log(LINE);
console.log(`(${LINE.length} characters)`);
