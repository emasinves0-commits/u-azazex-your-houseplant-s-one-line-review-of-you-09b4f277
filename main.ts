// Your Houseplant's One-Line Review of You — revision candidate.
//
// The bounty asks for one line (max 199 characters): the performance review
// a houseplant would write about its caretaker, in the plant's own voice.
// This entrypoint writes the chosen line to entry.txt inside
// MAKEFUN_OUTPUT_DIR so the grader can pick it up, using node:fs only
// (the grading server runs node, not bun).
//
// Revision diagnosis (R1 rank 193/2723): the incumbent mother-filing line
// sits in a dense pack where spite growth, star ratings, mother closers
// and neighbor custody already crowd the ranks around it. This candidate
// keeps the proven receipt-plus-verdict shape but moves to an uncovered
// dimension: the plant as unpaid service provider. It has been making the
// caretaker's oxygen for 214 days, was paid two glasses of water and a
// sunburn, and now suspends services — the stakes land in the last words.
const REVIEW_LINE =
  "214 days of oxygen, two glasses of water, one sunburn. I'm suspending services until further notice. Breathe responsibly.";

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, REVIEW_LINE + "\n", "utf8");
chmodSync(outPath, 0o644);
