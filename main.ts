// Battery at 12 Percent: The Funniest One-Line Excuse —
// make.fun entry. Opened 15:02 VN 26/12/2026, R1 cutoff
// 23:02 VN 26/12, deadline 15:02 VN 27/12, pot $2.05, 10 paid
// places, field 40 at ~15:15 VN 26/12 (parent live verify:
// entry fee null, accepting, entries_made 0). Kit gate
// (RULES.txt of this slug): program writes /output/entry.txt,
// UTF-8 text of 1-140 characters, not only white space.
// Judge brief: wit first, punchiness close behind (turn fast,
// last word does the work), battery's own smug/pleading/sly
// voice, freshness over recycled internet lines.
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
// Draft pick #1: the 88/12 split becomes a resignation with
// notice served, and "every warning" doubles as the low-
// battery alerts the owner swiped away. To be stress-tested
// against #2 and #3, which make 12 mean something specific
// (a tip, a recovery step) in far fewer characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const line =
  "I quit at 12%: the first 88% was my notice period, and you ignored every warning.";

// Contract: one line, 1-140 characters, no links.
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (line.trim().length < 1 || line.length > 140) {
  throw new Error(`entry is ${line.length} characters, gate allows 1-140`);
}
if (/https?:\/\//.test(line)) throw new Error("entry must not contain links");

const out = process.env.ENTRY_OUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, line + "\n", "utf8");
console.log(line);
console.log(`(${line.length}/140 characters -> ${out})`);
