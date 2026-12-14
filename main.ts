import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You snoozed five alarms, left the charger in yesterday's jeans, and at 3% I'm somehow the unreliable one.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
