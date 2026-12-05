import { mkdirSync, writeFileSync } from "node:fs";

// The pettiest line a program ever delivered: a calendar that reminds you
// ten minutes after the meeting ended, then marks you absent — the tool
// that was supposed to help you becomes the witness testifying against you.
// Two beats, one sentence, no wasted word.
const LINE =
  "My calendar reminded me about the meeting ten minutes after it ended — then marked me absent.";

if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
