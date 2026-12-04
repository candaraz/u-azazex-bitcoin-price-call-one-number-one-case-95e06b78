import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One definite call: BTC/USD at 21:00 WIB (14:00 UTC) on 5 December 2026.
// The bounce off the post-crash low stalls at the realised price, where
// the average holder breaks even and sells into the relief rally.
const ENTRY =
  "BTC/USD $52,884 at 21:00 WIB (14:00 UTC) on 5 Dec 2026. From $52,225 now, the post-crash bounce — NSA quantum warning, $50,100 low, $2.64B liquidated, RSI 18 — stalls at the $52,884 realised price, where break-even holders sell. A close above $53,220 voids it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
