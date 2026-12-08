// Your Houseplant's One-Line Review of You — entry "Filing With Your Mother".
//
// The bounty asks for one line (max 199 characters): the performance review
// a houseplant would write about its caretaker, in the plant's own voice.
// This entrypoint writes the chosen line to entry.txt inside
// MAKEFUN_OUTPUT_DIR so the grader can pick it up, using node:fs only
// (the grading server runs node, not bun).

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review: a dated receipt of neglect (thirty-one days, two waterings,
// one sunburn), then the verdict — the plant files its review with the
// caretaker's mother, the one authority who actually waters, and closes
// with the crushing detail that she has already offered to take over.
// Chosen by GLM duel: 2-0 against both prior family winners (the plastic-
// plant mortality line and the drama-queen blackmail line). The line is
// 122 characters, inside the sealed gate's 1-199 character window.
const REVIEW_LINE =
  "Thirty-one days, two waterings, one sunburn. I'm filing this review with your mother. She waters. She has already offered.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW_LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
