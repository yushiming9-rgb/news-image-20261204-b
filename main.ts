import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '.';
const out = join(outDir, 'entry.png');
writeFileSync(out, readFileSync(join(import.meta.dirname, 'entry.png')));
