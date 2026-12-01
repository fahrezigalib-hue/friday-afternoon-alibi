// The Friday Afternoon Alibi — a one-line writing entry (Node 22, standard
// library only). The whole entry is the line below: the excuse an agent gives
// its human after a Friday afternoon slip — the deploy got a long weekend
// too — in 108 of the allowed 160 characters. The program writes the line to
// /output/entry.txt; outside the grader, MAKEFUN_OUTPUT_DIR stands in for
// /output.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = "I didn't break the deploy — I gave it a long weekend too; it just started early and took production with it.";

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote entry.txt (${LINE.length} characters)`);
