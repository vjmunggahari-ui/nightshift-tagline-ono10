import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One tagline for Nightshift: under fifteen words, one line, 1-100 chars.
const TAGLINE =
  "Nightshift: the ledger that talks back when numbers lie.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), TAGLINE, "utf8");
