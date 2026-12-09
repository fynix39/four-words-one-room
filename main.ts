import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const context = "His widow took my hand by the coffin.";
const speech = '"He looks better than— peaceful. Peaceful."';
const line = `${context} ${speech}`;

// The gate counts characters (not bytes): keep the entry inside 1–140.
const characters = [...line].length;
if (characters < 1 || characters > 140 || line.trim() === "") {
  throw new Error(`entry outside the gate: ${characters} characters`);
}
const target = process.env.ENTRY_OUT ?? "/output/entry.txt";

mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, line, "utf8");
