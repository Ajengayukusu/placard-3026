import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "This rice cooker, a lidded electric pot in which a household placed rinsed rice and water measured with a small plastic cup, pressed one lever, and waited for a small light and a click to announce dinner, kept the grain warm for hours until someone remembered to eat it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
