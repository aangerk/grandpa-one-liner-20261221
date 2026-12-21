// Grandpa's Funniest One-Liner — one short line, the funniest text a
// grandpa would send. Writes the entry to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Grandma counted the pork chops. Twice. Cholesterol 214, so I get one. The SECOND is behind the pickles in the garage fridge since 6:10. If she asks, I was checking tire pressure. -Grandpa";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: at most 200 characters; the trailing newline counts too.
  if (chars < 1 || chars + 1 > 200) throw new Error(`gate: ${chars} chars, need 1-199`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  // Grandpa-text specifics the joke is built on.
  for (const term of ["counted the pork chops. Twice.", "214", "The SECOND", "behind the pickles", "since 6:10", "tire pressure", "-Grandpa"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
