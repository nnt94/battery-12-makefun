// Battery at 12 Percent: The Funniest One-Line Excuse —
// make.fun entry "Your Usual Tip". Opened 15:02 VN
// 26/12/2026, R1 cutoff 23:02 VN 26/12, deadline 15:02 VN
// 27/12, pot $2.05, 10 paid places, field 40 at ~15:15 VN
// 26/12 (parent live verify: entry fee null, accepting,
// entries_made 0). Kit gate (RULES.txt of this slug):
// program writes /output/entry.txt, UTF-8 text of 1-140
// characters, not only white space. Judge brief: wit first,
// punchiness close behind (turn fast, last word does the
// work), battery's own smug/pleading/sly voice, freshness
// over recycled internet lines.
// Crowded motifs to avoid: "12% is the new 0", lying
// percentage, generic charger abandonment. So the excuse must
// give the number 12 itself a job no stock joke gives it.
// Ten candidates, each a different mechanism, char counts:
//  1. Notice period (81): I quit at 12%: the first 88% was
//     my notice period, and you ignored every warning.
//  2. Tip (45): 12% is your usual tip, so I took it and left.
//  3. Twelve steps (61): I reached step 12, admitted I was
//     powerless, and surrendered.
//  4. Raccoon (91): I was saving that 12% for your emergency
//     call; you spent it watching a raccoon wash grapes.
//  5. Tokyo (62): That 12% was for one emergency call, not
//     the weather in Tokyo.
//  6. Cinderella (56): At 12, Cinderella rules apply: I turn
//     back into a brick.
//  7. Checking loop (72): I kept 12% for emergencies; you
//     spent it checking if I was still at 12%.
//  8. Flashlight (79): You left my flashlight on in your
//     pocket; I died at 12% searching for the exit.
//  9. Hotspot (81): The last 12% went to your hotspot, so
//     your laptop could die at a respectable 40%.
// 10. Boss typing (84): Your boss started typing, so I died
//     at 12% before he could ask for one small favour.
// Draft pick was #1 (pushed as v1). Revision pass: #1 is
// clever but explains itself — 81 characters, two clauses of
// setup, and the laugh is arithmetic. The brief says the
// turn comes fast and the last word does the work, so #2
// wins: 12% is exactly the cheap tip this owner leaves, the
// battery pockets it like a waiter and walks, and "left"
// means both departed and remaining — the one word the whole
// line hangs on, saved for last. It also insults the owner,
// which is the smug voice the brief asks for, in 45 chars.
// Rejected in the same pass: #3 (powerless pun is neat but
// the recovery-program frame is a borrowed joke shape) and
// #4 (raccoon image is funny but random; wit beats absurd
// under this brief, and it needs 91 characters to land).
// Final tightening pass: wording variants stress-tested —
// "Your usual tip is 12%, so I took it and left." (46) buries
// the number mid-line; "12% is what you tip, so I took it and
// left." (44) loses the cheap-habit insult "usual" carries;
// "I took your usual 12% tip and left." (36) is punchier but
// cryptic about why the phone died, and on-subject clarity is
// judge criterion one. Kept #2 as written and hardened the
// self-checks below so the file can never drift off-gate:
// single line, 1-140 chars, names 12%, ends on the punch
// word, no links.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line = "12% is your usual tip, so I took it and left.";

// Contract: one line, 1-140 characters, on-subject (names
// 12%), punch word last, no links.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length < 1 || line.length > 140) {
  throw new Error(`entry is ${line.length} characters, gate allows 1-140`);
}
if (!line.includes("12%")) throw new Error("entry must name the 12 percent");
if (!line.endsWith("left.")) throw new Error("punch word must stay last");
if (/https?:\/\//.test(line)) throw new Error("entry must not contain links");

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/140 characters -> ${out})`);
