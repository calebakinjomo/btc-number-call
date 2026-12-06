import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin price call for 00:00 UTC on 8 December 2026.
// Deterministic: the entry text is a hardcoded constant, no network,
// no randomness, no date-based logic.
const ENTRY =
  "Bitcoin: $45,493 at 00:00 UTC on 8 December 2026. " +
  "After the 4 December flush to $42,000 wiped leveraged longs and the $40,924 low held on 5 December, " +
  "short-covering lifts price 5.4% from $43,152 back to the 4 December close of $45,493.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry length ${ENTRY.length} out of range 1-280`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
