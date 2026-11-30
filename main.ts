// One-Line Language Roast — Lua.
// Writes the entry line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22, standard library only. No network, no clock, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Lua arrays start at 1, so a programmer's first bug in Lua is counting to zero out of habit.";

// The gate: 1 to 160 characters, counted in code points (so an emoji
// counts once), and not only whitespace. No trailing newline is written.
const chars = [...LINE].length;
if (chars < 1 || chars > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${chars} characters, outside the 1-160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
