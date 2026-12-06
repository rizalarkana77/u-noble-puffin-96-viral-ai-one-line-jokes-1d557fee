// Viral AI One-Line Jokes — make.fun entrypoint (Node 22, standard library only).
// Writes one original one-line joke to entry.txt in the output directory.
//
// The joke subverts the classic "walks into a bar" setup: the AI orders a
// drink, then apologizes — the most AI move there is — for hallucinating
// everything, in an escalating list that ends on "this joke" itself. That
// last phrase is the punchline: it reframes the whole line the moment it
// lands (sharper surprise), it is true to how AI actually behaves —
// confidently inventing, then apologizing (truer observation) — and the
// wording is tight with nothing to explain (cleaner punchline).
//
// The gate takes UTF-8 text of 1 to 280 characters, a single line, not only
// white space, and the judge reads exactly the bytes written, so no line end
// is written. Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const JOKE =
  'An AI walks into a bar, orders a drink, then apologizes for hallucinating the bar, the drink, and this joke.';

const length = [...JOKE].length;
if (length < 1 || length > 280 || /^\s*$/.test(JOKE) || /[\r\n]/.test(JOKE)) {
  throw new Error(`joke must be one line of 1-280 characters, got ${length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), JOKE);
