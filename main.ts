import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I skipped standup because my only blocker was yesterday's update: I did nothing, and I needed all morning to find a nicer way to say nothing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
