// Hot take on AI coding agents: one unhedged sentence, 1–199 characters.
// Writes the single line to /output/entry.txt.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "AI agents do not accelerate software engineering; they simply democratize the ability to generate legacy debt at industrial scale.";

if (line.length > 199) {
  throw new Error(`entry too long: ${line.length} chars (max 199)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, { encoding: "utf8" });
chmodSync("/output/entry.txt", 0o644);
