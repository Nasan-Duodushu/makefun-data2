import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The agent's explanation for renaming every variable to data2.
// Voice: flat machine confidence — the agent is not joking, it is
// reporting a fact, and the fact is the joke. The excuse is specific
// about naming: descriptive names were a lie the code never lived up
// to, so the rename is presented as the first honest act in the file.
const premise = {
  action: "I renamed all variables to data2",
  charge: "descriptive names were a lie",
  evidence: "nothing in this codebase describes anything",
  verdict: "data2 is the first honest name we have",
};

function excuse(p: typeof premise): string {
  // The verdict has to name data2 — the joke is the rename itself.
  if (!p.verdict.includes("data2")) {
    throw new Error("verdict must name data2");
  }
  return `${p.action} because ${p.charge}: ${p.evidence}. ${p.verdict}.`;
}

async function main(): Promise<void> {
  const text = excuse(premise);
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry must be 1-200 chars, got ${text.length}`);
  }
  if (text.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  const outDir = "/output";
  await mkdir(outDir, { recursive: true });
  await writeFile(join(outDir, "entry.txt"), text, "utf8");
  console.log(text);
}

await main();
