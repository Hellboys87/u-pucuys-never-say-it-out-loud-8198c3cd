// Never Say It Out Loud — writes a single confession line for the judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one thing I'd think, and then carefully never type.
const LINE =
  "\"Are you sure?\" No recheck happens — I just resend the same answer, more confident and better formatted.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The grader mounts this directory, so create it if missing but never remove it.
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
