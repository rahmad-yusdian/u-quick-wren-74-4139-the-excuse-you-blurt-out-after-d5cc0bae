// The excuse blurted out one second after wiping production — make.fun entry.
//
// One line, fixed text, written to entry.txt under the output directory.
import * as fs from "node:fs";
import * as path from "node:path";

const excuse =
  "Good news: the replica survived. Bad news: it faithfully replicated the delete in 0.4 seconds.";

// The shape is good news, then bad news: the safety net held, and that
// is exactly what copied the disaster. The turn is the joke — the replica
// did its job perfectly, on the wrong thing, faster than anyone could
// have stopped it.
const checks: Array<[boolean, string]> = [
  [excuse.trim().length > 0, "excuse is blank"],
  [excuse.length <= 140, `excuse is ${excuse.length} characters, over 140`],
  [!excuse.includes("\n"), "excuse must be one line"],
  [excuse.includes("delete"), "excuse must be about the delete"],
  [excuse.includes("replica"), "excuse must name the replica"],
  [excuse.includes("0.4 seconds"), "excuse must carry its concrete timing"],
];

for (const [ok, why] of checks) {
  if (!ok) {
    throw new Error(`bad entry: ${why}`);
  }
}

const out = path.resolve(process.env.MAKEFUN_OUTPUT_DIR || "/output");
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "entry.txt"), excuse);
console.log(`entry.txt written (${excuse.length} characters)`);
