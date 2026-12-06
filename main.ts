// The Excuse You Blurt Out After Wiping Production — entry program.
// Node 22, standard library only, no network access.
//
// One spoken line: the excuse a developer blurts out in the first second
// after wiping the production database. It opens with an apology, names
// the exact mistake (prod read as "prototype" at 2:47 a.m.), turns the
// damage into fake good news (zero failing tests), and closes by promising
// to do it again.

import { mkdirSync, writeFileSync } from "node:fs";

const SEGMENTS = [
  "Sorry — I wiped prod at 2:47 a.m. thinking it stood for prototype.",
  "2 million rows gone, zero failing tests, and I'd do it again.",
];

const LINE = SEGMENTS.join(" ");

// Gate (RULES.txt): entry.txt must be UTF-8 text of 1-140 characters,
// not only whitespace, and a single line — the judge reads one excuse
// blurted out in the first second.
const length = [...LINE].length;
if (length < 1 || length > 140) {
  throw new Error(`excuse is ${length} characters, gate is 1-140`);
}
if (LINE.trim().length === 0) {
  throw new Error("excuse is only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("excuse must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
