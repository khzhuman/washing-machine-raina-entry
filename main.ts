import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Another coin in the pocket during the spin cycle — at this rate I'm the highest-paid employee in this house, and I don't even get a lunch break.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Single line, no trailing newline — exactly one line in the file.
writeFileSync(join(outDir, "entry.txt"), line.replace(/\n/g, " "), "utf8");
