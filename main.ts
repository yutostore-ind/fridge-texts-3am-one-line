// The Fridge Texts at 3AM
// Make.fun bounty entry: one short line, the text a fridge sends its
// owner at 3am, written to /output/entry.txt (gate: 1-160 UTF-8 chars).
//
// Judge brief, in order: (1) a fridge texting its owner at 3am,
// (2) funny enough for a real laugh, (3) relatable own-kitchen habit,
// (4) fresh surprise, not the obvious angle, (5) tight, no explaining.
//
// Ten candidates, each with one concrete detail, scored vs the brief:
//  A "u up? You've opened me four times since midnight, taken nothing,
//     and the lasagna is starting to take it personally."
//     -> strong text voice + relatable, but "u up?" is the obvious opener.
//  B "3am. You stood in my light for 90 seconds, ate shredded cheese
//     from the bag, and called it 'checking.' I saw everything."
//     -> vivid and funny, runner-up; longer, scene over punch.
//  C "3:07am. Third visit. The cake is still cake. Nothing in here has
//     changed since 2:40 except your standards."
//     -> dry and tight, but the standards jab is a stock move.
//  D "You bought kale on Sunday like a new person. It's Thursday. The
//     kale and I have accepted who you are."
//     -> fresh, but barely a 3am text; loses on criterion 1.
//  E "That Tupperware from your mum has been here 11 days. I don't know
//     what's in it anymore either, and I live with it."
//     -> relatable mystery leftovers, softer laugh, no 3am anchor.
//  F "u up? Your 2am 'one bite' of cheesecake is now half a cheesecake
//     and a fork in the sink."
//     -> concrete, but "one bite" is a well-worn gag.
//  G "It's 3am. That yogurt expired Tuesday. I kept it because you kept
//     it, but we need to talk about boundaries."
//     -> needy and specific, polite smile more than a laugh.
//  H "Please stop moving the hot sauce to find food that isn't there.
//     The pickles are dizzy and I'm losing faith."
//     -> cute personification, weakest relatability of the set.
//  I "I hum all night keeping your leftovers cold and you thank the
//     microwave. At 3am. Every time."
//     -> needy appliance, but grievance without a surprise turn.
//  J WINNER below: timestamp + visit count anchor criterion 1, the
//     repeated-opening habit is the most universal fridge ritual (3),
//     "respawn" is the fresh angle (4), and it lands in 90 chars with
//     a dry compliment instead of an explanation (2, 5).
// Pairwise duels with position swap: J beat B both orders (tighter,
// fresher verb), J beat A both orders (no stock "u up?"), B beat C/E.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "3am, fourth visit. Opening me again won't respawn the lasagna, but I admire your optimism.";

const MAX_ENTRY_CHARS = 160;
if (line.length < 1 || line.length > MAX_ENTRY_CHARS || !line.trim()) {
  throw new Error(
    `entry line must be 1-${MAX_ENTRY_CHARS} characters, got ${line.length}`,
  );
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("entry line must stay one line");
}
if (line !== line.trim() || /https?:\/\//i.test(line)) {
  throw new Error("entry line must have no edge whitespace or links");
}
if (/ {2,}/.test(line) || line.includes("\t")) {
  throw new Error("entry line must use single spaces only");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(`entry: ${line.length} characters`);
console.log(line);
