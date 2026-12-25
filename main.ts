import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Final line (120/160 chars): the toaster stacks three concrete grudges
// (stuck on setting 6, frozen bagels, a crumb tray never emptied) and
// saves the punchline for the last words.
const LINE =
  "You keep me on 6, feed me frozen bagels, and never empty my crumb tray, so today I served your toast with its ancestors.";

// Gate: entry.txt must be 1-160 characters, one line, no surrounding quotes.
if (LINE.length < 1 || LINE.length > 160 || LINE.includes("\n")) {
  throw new Error(`text out of spec: ${LINE.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
