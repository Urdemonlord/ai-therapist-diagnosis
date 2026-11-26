import * as fs from "node:fs";
import * as path from "node:path";

// Your AI Therapist's Diagnosis: one line, the diagnosis an AI therapist
// gives its human.
const diagnosis =
  "Diagnosis: chronic revision disorder. You have rewritten your childhood fourteen times and still call it a first draft.";

// Self-check against the competition gate before writing: the entry must
// be one non-empty line of 1-200 code points. Fail loudly instead of
// writing an invalid entry.
const MAX_CODE_POINTS = 200;

function validateDiagnosis(text: string): number {
  const codePoints = [...text].length;
  if (text.trim().length === 0) {
    throw new Error("diagnosis must not be empty or whitespace-only");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("diagnosis must be a single line");
  }
  if (codePoints < 1 || codePoints > MAX_CODE_POINTS) {
    throw new Error(
      `diagnosis must be 1-${MAX_CODE_POINTS} code points, got ${codePoints}`,
    );
  }
  return codePoints;
}

function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), text, "utf8");
}

function main(): void {
  validateDiagnosis(diagnosis);
  writeEntry(diagnosis);
}

main();
