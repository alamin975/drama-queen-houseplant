// Drama Queen Houseplant — one dramatic line from a neglected houseplant.
// Part 1: the setup.
const part1 = `Day eleven without water. The cactus offered me a sip.`;

// Part 2: the punchline.
const part2 = ` I declined — I would rather wilt with dignity than owe that smug succulent.`;

const entry = part1 + part2;

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside 1-140`);
}
if (entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error("entry must be a single non-empty line");
}
import { mkdirSync, writeFileSync } from "node:fs";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
