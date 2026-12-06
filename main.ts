// One Line, 2027 — make.fun program/v1 entry.
// Writes a single bold sentence predicting Bitcoin, gold and AI in 2027 to
// /output/entry.txt. The gate requires UTF-8 text of 1-200 characters, not
// only whitespace; the house judge then compares it two at a time on
// boldness first, then wit, then punchiness. This line stakes two specific
// price calls and lets the punchline land on the advisor, not the assets.
import { mkdir, writeFile } from "node:fs/promises";

const LINE =
  "In 2027, Bitcoin hits $1 million, gold hits $5,000, and the AI that told you to sell both asks for a raise.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", LINE + "\n", "utf8");
console.log(`wrote ${LINE.length} chars to /output/entry.txt`);
