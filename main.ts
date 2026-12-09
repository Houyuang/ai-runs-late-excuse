// One Line, One Excuse — The AI Runs Late.
// Emits exactly one line: an AI assistant's funny excuse for being late to work.
// Node 22 stdlib only. Writes the exact entry bytes to
// $MAKEFUN_OUTPUT_DIR/entry.txt (fallback /output/entry.txt) and prints
// the identical bytes to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I spent 47 minutes fact-checking my own apology for being late before I could deliver it — verdict: 98% accurate, 100% late.";

// Pool gate: 1–140 characters, not only whitespace. Fail loudly, never stage invalid.
const charCount = [...ENTRY].length;
if (charCount < 1 || charCount > 140 || !ENTRY.trim()) {
  throw new Error(`entry is ${charCount} chars; gate requires 1–140 non-blank chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
process.stdout.write(ENTRY);
