// One Line Only: The Late-for-Work Excuse Contest
// Writes a single late-for-work excuse (1-120 chars) to /output/entry.txt.
//
// The excuse: a neighbour's parrot that learned the sound of the alarm
// clock and has been cancelling it all week. It is an excuse that stays
// on subject (late for work, the morning scramble), lands its laugh on
// an absurd escalation rather than a pun, carries one concrete detail
// (the parrot, the alarm sound), sounds like something said straight-faced
// at the office door, and avoids the dead traffic / flat tyre / overslept
// routine entirely.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const EXCUSE =
  "My neighbour's parrot learned my alarm sound and has been cancelling it all week — today it finally won.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 120;

function main(): void {
  const line = EXCUSE.trim();
  if (line.length === 0 || line.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1 to ${MAX_CHARS} characters, got ${line.length}`,
    );
  }
  if (/\r|\n/.test(line)) {
    throw new Error("entry must be a single line");
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, line + "\n", "utf8");
}

main();
