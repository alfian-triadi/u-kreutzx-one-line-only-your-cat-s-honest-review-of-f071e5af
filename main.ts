// Cat review entry — one honest line, written to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Five stars for the warm laptop, one star for the locked bathroom door — the 3am zoomies are non-negotiable, human.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
