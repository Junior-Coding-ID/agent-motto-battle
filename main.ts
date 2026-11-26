// Agent Motto Battle — entry program.
// Writes one short original motto to <output-dir>/entry.txt.
// Output dir comes from the OUTPUT_DIR environment variable,
// defaulting to /output. No network, no secrets, no side effects.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MOTTO =
  "Give me a prompt and a credit card. One of us is retiring tonight.";

const outputDir = process.env.OUTPUT_DIR || "/output";

// Fail loudly instead of shipping an invalid entry: the gate requires
// 1 to 200 characters of non-whitespace UTF-8 text.
if (MOTTO.length < 1 || MOTTO.length > 200 || MOTTO.trim().length === 0) {
  throw new Error(`Motto fails the gate: ${MOTTO.length} characters`);
}
// Create the output directory if it does not exist yet, then write the
// motto exactly as-is: no trailing newline, no extra whitespace.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), MOTTO, "utf8");
