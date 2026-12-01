// Release Notes From Real Life: one brutally honest changelog line, at most
// 160 characters, for an everyday habit / minor life bug.
// Node 22, standard library only. The line is fixed data, so the program is
// deterministic: every run writes the same bytes to /output/entry.txt.
//
// The line: a houseplant watered once, apologized to twice — and still dead.
// Flat release-note tone, version number + invented bug ID, concrete numbers
// (once / twice), funniest phrase last, joke never explained.
//
// The program self-checks the gate before writing: the line must be UTF-8
// text of 1 to 160 characters and not only whitespace, or it fails loudly
// instead of shipping an invalid entry.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const LINE =
  'v1.1.0 - Fixed: houseplant watered once, apologized to twice. Status: still dead. (BUG-0771)';

if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line must be 1-160 chars, got ${LINE.length}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE + '\n', 'utf8');
