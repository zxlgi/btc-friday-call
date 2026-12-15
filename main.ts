import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "$46,180 on Friday: Tuesday's flush to $43,675 washed out leveraged longs; short-covering in thin year-end liquidity lifts BTC back over Monday's $45,740 close.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
