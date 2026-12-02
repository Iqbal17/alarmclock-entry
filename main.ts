/**
 * The Alarm Clock's Funniest Excuse — make.fun entry (program/v1).
 *
 * The program writes ONE line to $MAKEFUN_OUTPUT_DIR/entry.txt
 * (falling back to /output/entry.txt): the funniest one-line excuse an
 * alarm clock gives for failing to wake its owner. The line must BE the
 * excuse itself, spoken by the clock in first person — not a description
 * of one. At most 100 characters, single line, UTF-8.
 *
 * DECISION RECORD — candidate excuse lines, weighed against the judge's
 * criteria (genuine excuse from the clock > joke lands on first read >
 * clock's own personality > fresh take on snooze material > punch in cap):
 *
 * 1. "I rang. You mumbled 'five more minutes' in your sleep, so I took
 *    it as a direct order." (86 chars)
 *    VERDICT: REJECTED (pass 2). The literal-obedience twist is solid,
 *    but the punch ("took it as a direct order") reads dry and formal —
 *    it explains the joke instead of landing it, and "five more minutes"
 *    is the most obvious snooze phrase in the book.
 *
 * 2. "I rang at 7, but your dream had a snooze button too, and you hit
 *    that one first." (80 chars)
 *    VERDICT: KEPT (pass 2 pick). The dream itself having a snooze button
 *    is a genuinely fresh, surreal twist on snooze material — no other
 *    entry can claim the same image — and the punch ("you hit that one
 *    first") lands in one breath with the clock blameless and smug.
 *    Tighter than pass 1 by 6 chars, and the surprise arrives sooner.
 *
 * 3. "Sorry, the snooze button outranks me — it filed a complaint and
 *    HR sided with it." (81 chars)
 *    VERDICT: REJECTED. Office-humour frame is fun, but the excuse is
 *    really about the snooze button, not the clock failing to wake its
 *    owner; the clock reads as a bystander, not the culprit.
 *
 * 4. "I did ring. You just sleep through me the way you sleep through
 *    your problems." (78 chars)
 *    VERDICT: REJECTED. More of a scolding than an excuse — the clock
 *    blames the owner instead of excusing itself, and the punch is a
 *    therapy cliché rather than a surprise.
 *
 * Pass 1 chose candidate 1 (literal obedience). Pass 2 re-reads the
 * field: candidate 2's dream-snooze image is the fresher twist and its
 * punch lands sooner, so pass 2 promotes candidate 2 and demotes
 * candidate 1 — the line below is the pass 2 pick.
 */

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The chosen excuse — spoken by the clock, first person, one line.
const LINE =
  "I rang at 7, but your dream had a snooze button too, and you hit that one first.";

// Hard gate: the scorer only accepts 1–100 characters, single line.
if (LINE.length > 100) {
  throw new Error(`entry too long: ${LINE.length} characters (max 100)`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry must be a single non-empty line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`wrote entry.txt (${LINE.length} chars): ${LINE}`);
