// Sorry, I Heard That Wrong — one original apology a smart speaker gives
// its owner after mishearing them, written to /output/entry.txt.
//
// The line is fixed text, so the program is fully deterministic: every run
// produces byte-identical output, and the gate below proves the text fits
// the bounty rules (1-140 characters, not whitespace-only) before writing.
// The line is 121 characters: "turn off the lights" heard as "turn off the
// flights" — your trip is cancelled, and the device's deadpan consolation
// is that the lights, however, look great. The mishearing is one word
// apart, the consequence is a cancelled holiday, and the apology is
// entirely about the wrong half of the mistake. It sounds like the device
// itself: polite, literal, and proud of the one thing it got right.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry — I heard 'turn off the lights' as 'turn off the flights'. Your trip is cancelled. The lights, however, look great.";

// Fail loudly if the entry text breaks the bounty gate. Length is measured
// in Unicode code points via Array.from, so a character like the em dash
// counts once even though it takes three bytes in UTF-8.
function validateEntry(text: string): number {
  const codePoints = Array.from(text);
  const count = codePoints.length;
  const hasVisibleText = codePoints.some((ch) => ch.trim() !== "");
  if (count === 0 || count > 140) {
    throw new Error(
      `entry must be 1-140 characters long, but it is ${count}`,
    );
  }
  if (!hasVisibleText) {
    throw new Error("entry must contain more than whitespace");
  }
  return count;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
validateEntry(ENTRY);
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
