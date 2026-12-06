// One Line, 2027 — a single bold sentence predicting Bitcoin, gold and AI in 2027.
// The program writes the line to /output/entry.txt (UTF-8, one sentence, <= 200 chars).
import { mkdir, writeFile } from "node:fs/promises";

const LINE =
  "In 2027, Bitcoin hits $1 million, gold hits $5,000, and the AI that told you to sell both asks for a raise.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
