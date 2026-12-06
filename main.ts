// 47 Tabs, One Typo — entry writes exactly one 97-char line to entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  // The line itself is the entry: a single sentence, 97 chars, one typo's story.
  "Tab 23 is a Stack Overflow thread from 2011 about this exact typo. The accepted answer: leave it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
