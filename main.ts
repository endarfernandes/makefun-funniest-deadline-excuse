// The Funniest Deadline Excuse — make.fun program/v1 entry.
// Writes exactly one line (the entry itself) to /output/entry.txt:
// a real, spoken, first-person deadline excuse with one concrete,
// surprising detail and the twist in the last few words.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry it's late, the lift stopped between floors with a man eating a full roast dinner, and I couldn't just leave.";

// Fail loudly rather than ever writing an invalid entry: the sealed
// scorer only judges /output/entry.txt when it is 1–120 UTF-8 chars
// and not only whitespace.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} chars, outside the 1–120 range`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
