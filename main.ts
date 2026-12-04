// The World in One Page — 4 December 2026 (make.fun bounty: news-image-20261204)
//
// The grader runs this program (Node 22, standard library only, no network).
// It writes the entry image to /output/entry.png (MAKEFUN_OUTPUT_DIR stands in
// for /output outside the grader) and prints a short deterministic action log.
// The image itself is entry.png in this repository, rendered from index.html
// by render.mjs (headless Chromium) at build time; copying it is byte-stable,
// so two runs always write identical bytes.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = join(here, 'entry.png');
const dst = join(out, 'entry.png');

const png = readFileSync(src);
const isPng = png.length > 24 && png[0] === 0x89 && png[1] === 0x50 && png[2] === 0x4e && png[3] === 0x47;
if (!isPng) {
  console.error('entry.png is not a PNG');
  process.exit(1);
}
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
const bytes = statSync(src).size;
if (width > 1024 || height > 1024 || bytes > 1024 * 1024) {
  console.error(`entry.png out of bounds: ${width}x${height}, ${bytes} bytes`);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
copyFileSync(src, dst);

console.log('The World in One Page — Friday, 4 December 2026');
console.log(`wrote ${dst} (${width}x${height}, ${bytes} bytes)`);
console.log('lead: Third Day of Strikes — Missile Hits Kyiv Shopping Centre');
console.log('also: Hormuz tankers · Nvidia hearing · record El Niño · Gaza storm · famine red alert · Kim in China · DeepSeek weights');
console.log('markets: BTC $53,561 (-9.3%) · Gold $3,733 · WTI $84.36 · S&P +0.06%');
