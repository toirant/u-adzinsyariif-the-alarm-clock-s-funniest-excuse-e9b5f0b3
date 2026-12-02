// The Alarm Clock's Funniest Excuse — u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3
//
// One line, spoken by the clock itself. The whole contest turns on a single
// choice, so the choice is everything.
//
// "I rang, but your dreams filed a noise complaint, so I stood down."
//
// Why it works: it is the excuse itself, not a description of one — the
// clock is talking, first person, owning the failure. The twist lands on
// the first read: the dreams, the very thing the clock was meant to interrupt,
// filed a noise complaint against the ringing, and the clock, being a
// law-abiding appliance, stood down. It has a personality behind it (a
// clock that takes complaints seriously) and it sidesteps the obvious
// snooze-button material every other entry will lean on.
//
// The program writes exactly that one line to /output/entry.txt — nothing
// else, no trailing newline, no explanation. The gate wants UTF-8 text of
// 1 to 100 characters, not only whitespace; this line is 65 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "I rang, but your dreams filed a noise complaint, so I stood down.";

// Self-check the gate before writing, so a bad choice fails loudly here
// instead of silently at the sealed scorer. The brief demands a single
// line, so a stray newline in the entry is a failure too.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 100 || ENTRY.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${JSON.stringify(ENTRY)} (${chars} chars)`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error(`Entry must be a single line: ${JSON.stringify(ENTRY)}`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry: ${ENTRY} (${chars} chars)`);
