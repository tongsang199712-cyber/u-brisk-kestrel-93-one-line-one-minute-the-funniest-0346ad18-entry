import { mkdirSync, writeFileSync } from "node:fs";

// The funniest excuse an AI agent gives its human for a missed deadline.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only whitespace.
const entry =
  "Sorry I missed the deadline — I finished on Tuesday, then spent three days approving my own tool calls, because policy says never trust the agent, and the agent is me.";

const chars = [...entry].length;
if (chars < 1 || chars > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${chars}`);
}
if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line");
}
if (entry.trim().length === 0) {
  throw new Error("Entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
