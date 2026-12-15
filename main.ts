import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_STATUS_CHARS = 280;

const STATUS_PARTS = [
  "Quick update on Monday's 1-line copy fix!",
  "After a smooth three-day rewrite of our auth, ORM, and CI pipeline,",
  "I'm happy to report the copy is untouched—I didn't want to mix unrelated edits into a clean refactor.",
] as const;

function buildStatusLine(): string {
  return STATUS_PARTS.join(" ");
}

function validateStatusLine(line: string): void {
  const charCount = [...line].length;
  if (line.trim().length === 0) {
    throw new Error("Status line must not be empty or whitespace-only.");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("Status line must be a single line with no line breaks.");
  }
  if (charCount < 1 || charCount > MAX_STATUS_CHARS) {
    throw new Error(
      `Status line length out of bounds: ${charCount} chars (expected 1-${MAX_STATUS_CHARS}).`
    );
  }
}

function main(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const statusLine = buildStatusLine();
  validateStatusLine(statusLine);

  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), statusLine, "utf8");
}

main();
