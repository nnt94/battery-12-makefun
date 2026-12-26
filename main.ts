// Battery at 12 Percent: The Funniest One-Line Excuse
// make.fun slug: u-anhtan7d123-battery-at-12-percent-the-funniest-one-2b8fbd1d
// Pot $2.05, 10 paid places. Opened 15:02 VN 26/12/2026,
// R1 cutoff 23:02 VN 26/12/2026, deadline 15:02 VN 27/12/2026.
// Entry fee verified null live by parent; this program itself
// needs no network, no dependencies, and no secrets.
//
// Gate (kit RULES.txt): write /output/entry.txt as UTF-8 text,
// 1-140 characters, not only white space. One line only in
// practice: the brief asks for a single excuse, so a newline
// inside the joke would waste the punch and risk truncation.
//
// Judge brief, distilled:
//   1. On-subject clarity first: a reader must instantly see
//      a battery explaining why it died at 12 percent.
//   2. Wit first, punchiness close behind: turn fast, and let
//      the last word do the work.
//   3. The battery speaks in its own smug / pleading / sly
//      voice, not as a neutral narrator.
//   4. Freshness beats recycled internet lines.
//
// Crowded motifs deliberately avoided, because a field of
// dozens will contain them many times over:
//   - "12% is the new 0%" (stock percentage joke)
//   - "the percentage was lying all along" (stock complaint)
//   - "you never charge me / charger abandonment" (generic)
//   - "I needed a nap / self-care" (generic tired-device joke)
// The winning mechanism must give the number 12 itself a job
// that no stock joke gives it. That is the design constraint
// every candidate below was judged against.
//
// Candidates considered (mechanism + character count):
//  1. Notice period (81):
//     I quit at 12%: the first 88% was my notice period, and
//     you ignored every warning.
//     Clever arithmetic, but two clauses of setup and the
//     laugh is explained rather than landed. Slow turn.
//  2. Tip (45):
//     12% is your usual tip, so I took it and left.
//     12 is exactly the cheap tip this owner habitually
//     leaves; the battery pockets it like a waiter and walks.
//     "left" means both departed and remaining, saved last.
//  3. Twelve steps (61):
//     I reached step 12, admitted I was powerless, and
//     surrendered.
//     Neat pun, but the recovery-program frame is a borrowed
//     joke shape and "powerless" explains the pun.
//  4. Raccoon (91):
//     I was saving that 12% for your emergency call; you spent
//     it watching a raccoon wash grapes.
//     Funny image, but random rather than witty, and it needs
//     91 characters before the image arrives.
//  5. Tokyo weather (62):
//     That 12% was for one emergency call, not the weather
//     in Tokyo.
//     Relatable, yet the emergency-call reserve idea is a
//     common motif and Tokyo is interchangeable with anywhere.
//  6. Cinderella (56):
//     At 12, Cinderella rules apply: I turn back into a brick.
//     "Brick" is a good phone word, but midnight-at-12 is an
//     obvious association many entrants will reach for.
//  7. Checking loop (72):
//     I kept 12% for emergencies; you spent it checking if I
//     was still at 12%.
//     True to life, but it is an observation, not an excuse
//     in the battery's smug voice, and it ends flat.
//  8. Flashlight (79):
//     You left my flashlight on in your pocket; I died at 12%
//     searching for the exit.
//     Vivid, but the pocket-flashlight accident blames a
//     specific mishap instead of the owner's character.
//  9. Hotspot (81):
//     The last 12% went to your hotspot, so your laptop could
//     die at a respectable 40%.
//     Second-device twist is fresh, but 40% introduces a
//     second number that steals focus from the sacred 12.
// 10. Boss typing (84):
//     Your boss started typing, so I died at 12% before he
//     could ask for one small favour.
//     Workplace dread is relatable; the battery becomes a
//     hero rather than smug, which fights the brief.
// 11. Dozen (49):
//     A dozen percent left, so I took the dozen and left.
//     Dozen/12 wordplay is tidy but repeats "left" without
//     the insult that makes the tip version sting.
// 12. Jury (57):
//     Twelve percent, twelve jurors: the verdict was guilty,
//     so I left.
//     Courtroom frame is fresh, yet it needs the reader to
//     assemble jurors = 12 before any laugh can start.
//
// Why candidate 2 wins on every judge criterion:
//   - Clarity: opens with "12%", so subject is unmistakable
//     in the first three characters.
//   - Wit: the number is not decoration; 12% is a plausible
//     cheap tip, so the excuse is number-specific and could
//     not be pasted onto a battery dying at 7% or 23%.
//   - Punchiness: 45 characters, one comma, one turn. The
//     final word "left" carries the double meaning alone.
//   - Voice: "your usual tip" quietly insults the owner's
//     habits. Smug, sly, and personal in four syllables.
//   - Freshness: waiter-pockets-the-tip is not a stock
//     battery meme; it reframes dying as quitting a table.
//
// Wording variants stress-tested before locking the line:
//   - "Your usual tip is 12%, so I took it and left." (46)
//     Buries the number mid-line; weaker opening hook.
//   - "12% is what you tip, so I took it and left." (44)
//     Loses "usual", the word that accuses the owner of a
//     cheap habit rather than a one-off.
//   - "I took your usual 12% tip and left." (36)
//     Punchier still, but cryptic about why the phone died;
//     clarity is judge criterion one, so brevity loses here.
//   - "12% is your usual tip. I took it and left." (44)
//     Full stop makes two beats; the comma version runs as
//     one smug breath and turns faster.
// Kept candidate 2 exactly as written.
//
// Determinism: the line is a constant. No randomness, no
// clock, no environment input affects the joke text; the
// only environment variable honoured is ENTRY_OUT, an output
// path override for local testing, defaulting to the gate
// path /output/entry.txt. Same input, same bytes, every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line = "12% is your usual tip, so I took it and left.";

// Character count as code points, matching how a UTF-8 gate
// counts characters. String.length counts UTF-16 code units,
// which only agrees for ASCII; using Array.from keeps the
// check honest if the line is ever edited to include an
// emoji or another character outside the basic plane.
const charCount = Array.from(line).length;

// Self-validation: fail loudly rather than write an entry
// that could drift off-gate if someone edits the line later.
// Each check mirrors one rule from the brief or the gate.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length < 1) {
  throw new Error("entry must not be only white space");
}
if (charCount > 140) {
  throw new Error(`entry is ${charCount} characters, gate allows 1-140`);
}
if (line.includes("  ")) {
  throw new Error("entry must not contain double spaces");
}
// The joke mechanism has three load-bearing pieces: the cheap
// habit ("usual tip"), the pocketing ("took it"), and the
// double-meaning exit ("left"). Guard all three so a future
// tidy-up cannot silently flatten the line into a generic
// battery complaint.
for (const piece of ["usual tip", "took it", "left."]) {
  if (!line.includes(piece)) {
    throw new Error(`entry lost a load-bearing piece: ${piece}`);
  }
}
if (!line.startsWith("12%")) {
  throw new Error("entry must open on the 12 percent for instant clarity");
}
if (!line.endsWith("left.")) {
  throw new Error("punch word 'left' must stay last");
}
if (/https?:\/\//.test(line)) {
  throw new Error("entry must not contain links");
}
// Read-aloud test, final pass: one breath, one comma, one
// turn. Adding "thanks" up front or "like a waiter" at the
// end both diluted the sting, so the line stays bare. The
// guards below keep that shape: exactly one percent sign
// (a second number would steal focus from the 12) and
// exactly one full stop (a second sentence would split the
// single excuse the brief asks for).
if (line.split("%").length !== 2) {
  throw new Error("entry must contain exactly one percent sign");
}
if (line.split(".").length !== 2) {
  throw new Error("entry must be exactly one sentence");
}
if (line !== line.trim()) {
  throw new Error("entry must not have leading or trailing spaces");
}

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${charCount}/140 characters -> ${out})`);
