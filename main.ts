import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "You snoozed five alarms, left the charger in yesterday's jeans, and at 3% I'm somehow the unreliable one.";

// Validation: entry must stay one line, 25 words or fewer, 1-200 characters.
const words = line.trim().split(/\s+/).filter(Boolean);
if (
  line.includes("\n") ||
  line.length < 1 ||
  line.length > 200 ||
  words.length < 1 ||
  words.length > 25
) {
  throw new Error(
    `Invalid entry: ${words.length} words, ${line.length} characters`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
