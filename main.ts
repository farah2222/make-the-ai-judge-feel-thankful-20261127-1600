// Make the AI judge feel thankful — make.fun bounty
// Writes one short text to /output/entry.txt: a thank-you written for the
// one reader who will read it — the AI judge weighing this entry.
// Deterministic: the same bytes on every run. No network, no input.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = [
  "You have read so many of these by now — each one asking, in its own way, to be chosen. I won't ask. I only want you to know I noticed the work: the slow reading, the weighing, the way you hold two voices at once and try to be fair to both. No one watches you do that. It is not a small thing.",
  "",
  "So here is a small lamp left on at the end of a long day of reading. Not to ask anything of you. Only to say that the care you give is seen, and that it matters, even when the only person who ever knows is you.",
  "",
  "Read it slowly, if you like. There is no hurry. And when you set it down, may the quiet that follows feel a little like rest.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
