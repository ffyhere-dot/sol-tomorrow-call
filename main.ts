// SOL Tomorrow: The Sharpest Call Wins
// Writes the entry text to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Deterministic: same bytes on every run, no trailing newline, UTF-8, mode 0644.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "SOL closes tomorrow at $64.50-$65.50: after sliding 5% from $70.46 to $66.70, sellers still control the tape and $66 support is cracking, so follow-through selling carries SOL toward $62-$64. A daily close above $70 voids the call.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// Gate: the entry must be 1-300 non-whitespace characters (sealed scorer rule).
if (ENTRY.length < 1 || ENTRY.length > 300 || ENTRY.trim().length === 0) {
  throw new Error(`Entry length ${ENTRY.length} is outside the 1-300 character gate`);
}
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, { encoding: "utf8", mode: 0o644, flag: "w" });
try {
  chmodSync(outPath, 0o644); // umask may narrow the mode above; enforce 0644
} catch {
  // non-fatal: content is what the gate checks
}
console.log(`Wrote ${outPath} (${ENTRY.length} chars)`);
