import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "$46,180 on Friday: Tuesday's flush to $43,675 washed out leveraged longs; short-covering in thin year-end liquidity lifts BTC back over Monday's $45,740 close.";

// The gate only accepts an entry of 1 to 160 characters; fail loudly
// instead of handing in a line that would be scored invalid.
if (entry.length === 0 || entry.length > 160) {
  console.error(
    `entry is ${entry.length} characters; it must be between 1 and 160`,
  );
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, entry + "\n", "utf8");

// Read the file back and confirm what landed on disk is exactly the
// entry we meant to submit, so a truncated or mangled write is caught
// here rather than by the grader.
const written = readFileSync(entryPath, "utf8");
if (written !== entry + "\n") {
  console.error(`entry.txt does not match the entry: ${JSON.stringify(written)}`);
  process.exit(1);
}
