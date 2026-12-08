// One-Line Memecoin Pitch: DozeCoin
// Writes one sentence (<=160 chars, per the sealed gate) to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "DozeCoin pays you to sleep: its proof-of-rest consensus turns naps into yield, and its whitepaper is a pillow with a price chart on it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard: the sealed gate requires 1-160 chars of non-whitespace UTF-8 text,
// exactly one sentence. Fail loudly instead of writing an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`Entry is ${ENTRY.length} chars; gate requires 1-160.`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (ENTRY.split(".").filter((p) => p.trim().length > 0).length !== 1) {
  throw new Error("Entry must be exactly one sentence.");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
