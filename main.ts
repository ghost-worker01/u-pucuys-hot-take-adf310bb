import { writeFileSync, mkdirSync } from "node:fs";

// Hot Take entry (u-pucuys-hot-take-adf310bb): one controversial-but-true
// sentence on AI coding agents, no hedging, 134 characters.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(
  outDir + "/entry.txt",
  "The real product of a coding agent isn't code; it's a 1,400-line diff your team merges at midnight and debugs in production on Monday.",
  "utf8"
);
