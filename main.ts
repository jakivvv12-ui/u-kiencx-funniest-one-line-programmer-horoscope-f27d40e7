import { mkdirSync, writeFileSync } from "node:fs";

const entry = "Virgo: on Thursday, a 'tiny config change' will smile through standup, then leave wearing your weekend.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, entry, "utf8");
