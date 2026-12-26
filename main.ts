import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The text message never sent, in exactly one sentence.
// Craft note: the spare key is the unsent text made physical — kept, not returned, for a reason.
const title = "The Text I Never Sent";
const sentenceLimit = 1;
const expectedChars = 124;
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
if (line.length !== expectedChars) throw new Error(title + ": unexpected char count " + line.length);
if (!line.includes("spare key")) throw new Error(title + ": sentence must keep the spare key");
if ((line.match(/\./g) ?? []).length !== sentenceLimit) throw new Error(title + ": must stay one sentence");
