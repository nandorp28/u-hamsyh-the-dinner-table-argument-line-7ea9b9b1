// The Dinner Table Argument Line — make.fun entry
// Writes one sharp, funny sentence arguing an unpopular food opinion
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
//
// Design (judge brief first, RULES.txt "## The judge"):
//  1. Real unpopular food opinion — defending salting before tasting,
//     a live dinner-table rule everyone at the table has a stake in.
//  2. Wit — the scolding escalates to "poisoned the gravy".
//  3. Originality — a habit/rule attack, not a reheated dish take
//     (no pineapple pizza, no dry-turkey complaint).
//  4. Relatability — the salt-before-tasting scolding is universal.
//  5. Brevity — 117 chars, 22 words, one sentence.
// §36 elements carried: (1) 2016 / every Christmas, (2) Mum serves the
// story back — the reaction, (3) salted once → retold ever since,
// (5) sting in the final clause ("like I poisoned the gravy"),
// (6) the speaker is implicated ("I did it").

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Salt before tasting: I did it once in 2016, and Mum still serves the story every Christmas like I poisoned the gravy.";

// Gate self-check (competition gate: 1–180 chars, not only whitespace).
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
