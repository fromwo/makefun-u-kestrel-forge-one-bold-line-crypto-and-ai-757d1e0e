// One Bold Line: Crypto and AI Predictions for 2027
// Writes the single-line entry to <MAKEFUN_OUTPUT_DIR>/entry.txt
// (defaults to ./out/entry.txt). Deterministic: fixed string, no
// randomness, no timestamps, no network, no external dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In 2027, autonomous AI agents will settle over $1 billion in on-chain payments and close the first deal between two Fortune 500 companies with no human signing off.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";

// Gate: entry.txt must be UTF-8 text, 1-200 chars, non-blank, single line.
if (
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n")
) {
  throw new Error("ENTRY violates the one-line gate (1-200 chars, single line)");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
