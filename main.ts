// Joke craft: the setup quotes gentle, sensible advice ("sleep on it"),
// then confesses the narrator obeyed it about quitting. The turn is that
// waiting did not bring clarity — it brought a promotion, the opposite
// of an exit. The damage lands in the final clause: four years later the
// narrator runs the very job they hate, so one night of patience became
// a long sentence. The rhythm is advice, obedience, ironic reward, cost.
// Revision note: LINE is now assembled from its four beats below, one
// string per beat, so the joke's timing structure is visible in the code
// and each beat can be weighed on its own. Joining with single spaces
// reproduces the original line byte for byte — the wording is unchanged,
// only its construction is made explicit.
// Exact character count of LINE: 111 characters (gate: 1-140, one line).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BEATS: readonly string[] = [
  '"Sleep on it," they said,', // the advice
  "so I slept on quitting —", // the obedience
  "woke up promoted,", // the ironic reward
  "and four years later I run the job I hate.", // the cost
];

const LINE: string = BEATS.join(" ");

function emitEntry(line: string): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  // Single line, no trailing newline: the file is the line itself.
  writeFileSync(join(outDir, "entry.txt"), line, "utf8");
}

emitEntry(LINE);
