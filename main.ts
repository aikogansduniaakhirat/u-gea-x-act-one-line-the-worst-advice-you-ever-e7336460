import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The one line this entry confesses: the worst advice actually followed.
const LINE =
  "My first boss said reply-all is your friend. The CFO has now read my draft resignation about the CFO.";

// The gate takes UTF-8 text of 1 to 140 characters, not only white space,
// on a single line: fail loudly here rather than silently rank as invalid.
function gate(text: string): string {
  const oneLine = text.replace(/[\r\n]+/g, " ").trim();
  if (oneLine.length < 1 || oneLine.length > 140) {
    throw new Error(`entry.txt must be 1..140 chars, got ${oneLine.length}`);
  }
  return oneLine;
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const text = gate(LINE);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");

console.log(`wrote ${text.length} chars to ${join(outDir, "entry.txt")}`);
