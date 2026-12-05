// The Excuse You Blurt Out After Wiping Production
// A program/v1 entry: writes one spoken line — the excuse a developer
// blurts out in the first second after deleting the production database —
// to /output/entry.txt. Deterministic, no network, exits 0.

import { mkdirSync, writeFileSync } from "node:fs";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// The line, written in this session: the developer realises mid-sentence
// that the safety net was inside the thing just deleted.
const LINE =
  "Wait, the backups were in that database. The backups were IN that database.";

// Gate self-check (RULES.txt: UTF-8 text of 1 to 140 characters, not only
// white space, a single line). Fail loudly instead of writing bad output.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  throw new Error(`entry violates the gate: ${LINE.length} characters`);
}

// Create the output directory if needed, but never remove /output itself.
mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, LINE, "utf8");
