// Excuse entry: one blurted line after wiping prod.
// The program below takes the excuse, enforces the gate on it, and
// drops it into entry.txt. Nothing else happens — no network, no input.

import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry — I wiped prod at 2:47 a.m. thinking it stood for prototype. 2 million rows gone, zero failing tests, and I'd do it again.";

function enforceGate(text: string): void {
  const n = [...text].length;
  if (n < 1 || n > 140) throw new Error(`gate 1-140, got ${n}`);
  if (!text.trim()) throw new Error("blank excuse");
  if (text.includes("\n") || text.includes("\r")) throw new Error("must stay one line");
}

enforceGate(EXCUSE);

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(`${target}/entry.txt`, EXCUSE, "utf8");
