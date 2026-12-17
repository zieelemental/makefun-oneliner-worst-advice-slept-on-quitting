// Joke craft: the setup quotes gentle, sensible advice ("sleep on it"),
// then confesses the narrator obeyed it about quitting. The turn is that
// waiting did not bring clarity — it brought a promotion, the opposite
// of an exit. The damage lands in the final clause: four years later the
// narrator runs the very job they hate, so one night of patience became
// a long sentence. The rhythm is advice, obedience, ironic reward, cost.
// Exact character count of LINE: 111 characters (gate: 1-140, one line).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE: string =
  "\"Sleep on it,\" they said, so I slept on quitting — woke up promoted, and four years later I run the job I hate.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
