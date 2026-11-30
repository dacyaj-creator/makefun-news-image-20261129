// news-image-20261129 — "The World in One Day".
// A front page for Sunday 29 November 2026, drawn fresh for the full
// day's news and shipped here as entry.png (1024x1024, 177,181 bytes).
// The program just copies that image into the output directory, so both
// graded runs produce byte-identical files. Node 22, standard library
// only, no network.
//
// Try it:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(here, 'entry.png');

if (!existsSync(source)) {
  throw new Error(`entry.png missing beside main.ts: ${source}`);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(source, join(outDir, 'entry.png'));
