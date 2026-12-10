import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence (154 characters, max 160): tomorrow's SOL call for 11 Dec
// 2026. Long to $64.50 on short covering: shorts twice failed to break the
// $58.88 low (9-10 Dec range $58.88-$63.27; SOL ~$62.05, +3.5% in 24h),
// and with BTC reclaiming $50,224 (+5.9%), their cover buying drives SOL
// through its $63.27 seven-day high. One direction, one catalyst, one
// checkable level. No links, no wallet addresses.
const SENTENCE =
  "SOL closes 11 Dec at $64.50 as shorts who twice failed to break $58.88 cover into BTC's reclaim of $50,224, driving SOL through its $63.27 seven-day high.";

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

// Gate self-check: the sealed scorer requires UTF-8 text of 1 to 160
// characters, not only whitespace. Refuse to write an invalid entry.
if (SENTENCE.length < 1 || SENTENCE.length > 160 || SENTENCE.trim().length === 0) {
  throw new Error(`Sentence is ${SENTENCE.length} characters; gate requires 1 to 160.`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${outFile}`);
