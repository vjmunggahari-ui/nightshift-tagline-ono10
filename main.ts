import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One tagline for Nightshift: under fifteen words, one line, 1-100 chars.
const TAGLINE =
  "Nightshift counts every x402 agent payment on-chain, and corrects its numbers in public.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), TAGLINE, "utf8");
