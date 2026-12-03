// One-Star Earth: An Alien's Verdict
// make.fun bounty u-hamsyh-one-star-earth-an-alien-s-verdict-c2801dd1
// Writes a one-star review of Earth by a disappointed alien tourist
// (at most two sentences, 1-250 chars) to /output/entry.txt.
// Node 22 stdlib only, no network, no input. Deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";

// The line (revised): the alien's specific grievance is Earth's idea
// of express transport — an airport shuttle that spends ninety
// minutes parked on a motorway while the driver calls it the scenic
// route. The revision adds one more logged detail a real traveller
// would file — the paid-for window seat overlooked a car park —
// which makes the complaint more specific and more deadpan without
// raising its voice, and the verdict still closes the review the
// way a real review site would print it.
const ENTRY =
  "One star: the 'express' airport shuttle spent ninety minutes parked on the motorway while the driver called it the scenic route, and my window seat overlooked a car park. Would not orbit again.";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 250) {
  throw new Error(`entry is ${chars} chars, must be 1-250`);
}
if (!ENTRY.trim()) throw new Error("entry is only whitespace");
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not start or end with whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
const sentences = ENTRY.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length > 2) {
  throw new Error(`entry has ${sentences.length} sentences, must be at most 2`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${chars} chars)`);
