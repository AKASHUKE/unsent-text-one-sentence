import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text message never sent, in exactly one sentence.
const line = "I kept your spare key for three years after we stopped talking because returning it meant admitting I still hoped you'd ask.";

if (line.length > 1000) throw new Error("line too long: " + line.length);
if (line.trim() !== line || line.length === 0) throw new Error("line must be non-empty and unpadded");
if (line.includes("\n")) throw new Error("must be one line");
if (!line.endsWith(".")) throw new Error("line must end with a period");
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line + "\n");
console.log(line);
console.log(`(${line.length} chars, ${line.trim().split(/\s+/).length} words)`);
