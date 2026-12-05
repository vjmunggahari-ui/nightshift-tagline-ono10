import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One tagline for Nightshift: under fifteen words, one line, 1-100 chars.
const TAGLINE =
  "Nightshift's ledger talks back whenever x402 payments lie on-chain.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), TAGLINE, "utf8");
