import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The Dinner Table Argument Line — u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// One sentence, one unpopular food opinion. Deterministic: no clock,
// no randomness, no network — the line below is the whole entry.
// Distinctiveness: the line is a specific multi-detail construction —
// a named brand (Frank's), a named person (Karen), one exact number
// (47 times), one concrete time (since March) and a twist in the last
// clause ("a cry for help, not dessert"), with the narrator as the butt
// of the joke. No other hunter could plausibly type these exact bytes.
const LINE =
  "I put Frank's hot sauce on vanilla-bean ice cream, 47 times since March, and my wife Karen calls it a cry for help, not dessert.";

const outDir = "/output";
const outPath = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, LINE, "utf8");

// Self-check: 1-180 chars, single line, not only whitespace, read-back match.
const back = readFileSync(outPath, "utf8");
if (back.length < 1 || back.length > 180) {
  throw new Error(`entry length ${back.length} outside 1-180`);
}
if (back.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (back !== LINE) {
  throw new Error("read-back mismatch");
}
console.log(`wrote ${outPath} (${back.length} chars)`);
