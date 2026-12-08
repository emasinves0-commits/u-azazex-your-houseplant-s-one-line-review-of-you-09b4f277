// Your Houseplant's One-Line Review of You — revision candidate (kelanjutan).
//
// The bounty asks for one line (max 199 characters): the performance review
// a houseplant would write about its caretaker, in the plant's own voice.
// This entrypoint writes the chosen line to entry.txt inside
// MAKEFUN_OUTPUT_DIR so the grader can pick it up, using node:fs only
// (the grading server runs node, not bun).
//
// Revision diagnosis (R1 rank 193/2723, score 633691): the incumbent
// mother-filing line is a defended local optimum in internal duels — nine
// challengers in rev2 lost or split against it, because its staccato ledger
// plus escalation to a better caretaker plus the deadpan kicker wins on
// comic timing. The gap it leaves is plant-voice purity: "filing this
// review" drifts toward human bureaucratic framing. This candidate attacks
// exactly that dimension with a mechanism only a plant can perform — it
// audits each apology by checking the soil, and finds the soil unchanged.
// The receipt (eleven apologies, two waterings) opens, the soil-check is
// the plant-native middle beat, and the verdict lands in the last words:
// words are not weather. GLM duel vs incumbent: 2-0 (margins 2+2), winning
// both legs on voice purity and originality.
import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The review is built from three beats, kept as separate constants so the
// receipt, the soil audit, and the verdict can be audited independently.
const RECEIPT = "Eleven apologies, two waterings.";
const SOIL_AUDIT = "I checked the soil after every sorry.";
const VERDICT = "Still dry. Words are not weather.";

const REVIEW_BEATS: readonly string[] = [RECEIPT, SOIL_AUDIT, VERDICT];

function renderReview(beats: readonly string[]): string {
  return beats.join(" ");
}

function writeEntry(text: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text + "\n", "utf8");
  chmodSync(outPath, 0o644);
}

writeEntry(renderReview(REVIEW_BEATS));
