// Funniest Error Message for Real Life Wins — make.fun entry
// Writes a single-sentence error message (<=25 words, realistic error
// code) for an everyday human problem to /output/entry.txt.
//
// The joke: the washing machine loses exactly one sock, every time,
// and the dryer — the only other suspect — denies all knowledge.
// Error code ERR_SOCK_404 (0x00000404) reads like a real system
// diagnostic: 404 = not found, which is exactly what the sock is.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

export const ENTRY =
  "ERR_SOCK_404 (0x00000404): Washing machine completed cycle with one sock unaccounted for; the missing sock has been escalated to the dryer, which denies all knowledge.";

export function wordCount(text: string): number {
  return text.split(/\s+/).filter(Boolean).length;
}

export function validate(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 180) {
    problems.push(`length ${text.length} chars, must be 1-180`);
  }
  if (wordCount(text) > 25) {
    problems.push(`word count ${wordCount(text)}, must be <= 25`);
  }
  if (!text.trim()) problems.push("entry is blank");
  // Exactly one sentence: a single terminal period, no other
  // sentence-ending punctuation anywhere in the text.
  const terminators = (text.match(/[.!?]/g) ?? []).length;
  if (terminators !== 1 || !text.endsWith(".")) {
    problems.push(`sentence terminators ${terminators}, must be exactly 1`);
  }
  return problems;
}

function main(): void {
  const problems = validate(ENTRY);
  if (problems.length > 0) {
    throw new Error(`entry failed validation: ${problems.join("; ")}`);
  }

  // The grader reads /output/entry.txt; also mirror it next to the
  // repo so a local run can be eyeballed without root access. The
  // mirror is best-effort: in the grading sandbox the repo tree may be
  // read-only, and a failed mirror must never fail the graded run.
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  try {
    const here = dirname(new URL(import.meta.url).pathname);
    mkdirSync(join(here, "output"), { recursive: true });
    writeFileSync(join(here, "output", "entry.txt"), ENTRY, "utf8");
  } catch {
    // Mirror failed (e.g. read-only checkout in the sandbox): ignore.
  }

  console.log(`entry (${ENTRY.length} chars, ${wordCount(ENTRY)} words):`);
  console.log(ENTRY);
}

main();
