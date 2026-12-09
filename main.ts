import { mkdirSync, writeFileSync } from "node:fs";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT = `Sorry I'm late. My mechanic started my car and said "listen." That was 40 minutes ago. He's crying. It has his dad's exact cough.`;

if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 140) {
  throw new Error(`ENTRY_TEXT must be 1-140 characters inclusive; got ${ENTRY_TEXT.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");

// Read the file back and confirm it matches what we meant to write.
const readBack = readFileSync(join(outputDir, "entry.txt"), "utf8");
if (readBack !== ENTRY_TEXT) {
  throw new Error("entry.txt does not match ENTRY_TEXT after writing");
}
