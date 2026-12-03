// One Line Only: Your Cat's Honest Review of You
// Writes exactly one line — the honest review a cat would give its human —
// to /output/entry.txt. The gate requires UTF-8 text of 1 to 120 characters,
// not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Five stars for the warm laptop, one star for the locked bathroom door — the 3am zoomies are non-negotiable, human.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW + "\n", "utf8");
