// Your Phone at 3%: A One-Line Comedy Contest — entry writer.
//
// The joke, in the phone's own voice:
//
//   Setup:  "I've been at 3% for an hour."
//           Everyone knows this phone. It should have died forty
//           minutes ago, yet here it is, still glowing, still
//           taking notifications. The phone reports this the way
//           a lighthouse keeper reports weather: calmly, as a
//           simple fact about its working conditions.
//
//   Turn:   "You're the one who's been living dangerously."
//           The panic was never the phone's. The owner has spent
//           that same hour doing mental arithmetic — maps or
//           messages, torch or taxi, one photo or none — rationing
//           a battery like water in a desert, while the phone
//           itself felt nothing at all. So the accusation flips:
//           the daredevil in this relationship is the human, who
//           walked out of the house, chargerless, and has been
//           improvising ever since.
//
// That reversal is why the line is built as two short sentences
// rather than one long one. The first sentence is flat and
// factual; the pause at the full stop lets the reader supply
// their own hour of anxiety; the second sentence then hands
// that anxiety back to them, labelled as recklessness. The
// guards below protect exactly that structure: the calm report
// must come first, the accusation second, and nothing — no
// link, no extra clause, no trailing decoration — may dilute
// the hand-off.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I've been at 3% for an hour. You're the one who's been living dangerously.";

function fail(reason: string): never {
  throw new Error(`entry line rejected: ${reason}`);
}

function validate(line: string): void {
  // Contest envelope: one line, 1–140 characters.
  if (line.length < 1 || line.length > 140) {
    fail(`length ${line.length} is outside 1-140`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    fail("line must be a single line, with no line breaks");
  }
  if (line !== line.trim()) {
    fail("line must not have leading or trailing whitespace");
  }
  if (/\t| {2,}/.test(line)) {
    fail("line must use single spaces only, no tabs or double spaces");
  }
  // Printable ASCII only: no emoji, no smart quotes, nothing that
  // could render differently on the judging page than it does here.
  if (!/^[\x20-\x7e]+$/.test(line)) {
    fail("line must be printable ASCII only");
  }

  // Nothing promotional may ride along: no links, no handles,
  // no wallet addresses in either common shape.
  if (/https?:\/\/|www\.|\.(com|net|org|io|fun|xyz)\b/i.test(line)) {
    fail("line must not contain a link");
  }
  if (/@\w/.test(line)) {
    fail("line must not contain a handle");
  }
  if (/0x[0-9a-fA-F]{20,}/.test(line) || /\b[1-9A-HJ-NP-Za-km-z]{32,}\b/.test(line)) {
    fail("line must not contain a wallet address");
  }

  // Two-sentence structure: a calm report, a full stop, then the
  // accusation. Exactly two sentence-ending periods, and the
  // second one must be the final character so the punch word
  // lands last with nothing after it.
  const periods = [...line].filter((ch) => ch === ".").length;
  if (periods !== 2) {
    fail(`expected exactly two sentences, found ${periods} periods`);
  }
  if (!line.endsWith("dangerously.")) {
    fail("line must end on the punch word: dangerously.");
  }
  const [setup, turn, ...rest] = line.split(". ");
  if (rest.length !== 0 || setup === undefined || turn === undefined) {
    fail("line must split into exactly two sentences");
  }
  if (setup !== "I've been at 3% for an hour") {
    fail("setup sentence drifted from the finalised wording");
  }
  if (turn !== "You're the one who's been living dangerously.") {
    fail("turn sentence drifted from the finalised wording");
  }

  // Key phrases must appear in story order: the battery level,
  // the impossible duration, the pointed finger, the verdict.
  // If any of these moved, the reversal would arrive before the
  // reader had felt the hour of anxiety it depends on.
  const beats = ["3%", "for an hour", "You're the one", "living dangerously"];
  let cursor = -1;
  for (const beat of beats) {
    const at = line.indexOf(beat);
    if (at === -1) fail(`missing key phrase: ${beat}`);
    if (at <= cursor) fail(`key phrase out of order: ${beat}`);
    cursor = at;
  }

  // Voice checks: the phone speaks in first person, addresses
  // the owner in second person, and keeps the contractions that
  // make it sound unbothered rather than formal.
  if (!line.startsWith("I've ")) fail("phone must open in first person");
  if (!turn.startsWith("You're ")) fail("accusation must address the owner");
  const contractions = [...line].filter((ch) => ch === "'").length;
  if (contractions !== 3) {
    fail(`expected three contractions, found ${contractions}`);
  }

  // Battery-reading guard: the percent sign is the premise of the
  // joke, so it may appear exactly once and only glued directly
  // to the 3 — "3 %", "30%", or a second percentage anywhere
  // would quietly change the phone's impossible battery level
  // while every other structural check still passed.
  const percentCount = [...line].filter((ch) => ch === "%").length;
  if (percentCount !== 1) {
    fail(`expected exactly one percent sign, found ${percentCount}`);
  }
  if (!line.includes("3%")) {
    fail("percent sign must sit immediately after the 3");
  }

  // Word budget: fourteen words is the whole performance. More
  // would explain the joke; fewer would lose the hour.
  const words = line.split(" ");
  if (words.length !== 14) {
    fail(`expected 14 words, found ${words.length}`);
  }
  if (words.some((word) => word.length === 0)) {
    fail("empty word from stray spacing");
  }
}

validate(LINE);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");

// Write the line exactly as validated — no trailing newline is
// added, so the file content and the contest entry are the same
// bytes, character for character.
const expected = Buffer.from(LINE, "utf8");
writeFileSync(outputPath, expected);

// Read it back and compare byte for byte. A one-line contest is
// judged on the file, not on our intentions, so the program
// only reports success once the bytes on disk are proven to be
// the bytes that passed validation.
const onDisk = readFileSync(outputPath);
if (!onDisk.equals(expected)) {
  fail(
    `read-back mismatch: wrote ${expected.length} bytes, ` +
      `read ${onDisk.length} bytes from ${outputPath}`,
  );
}

console.log(`Wrote ${outputPath} (${expected.length} bytes):`);
console.log(onDisk.toString("utf8"));
