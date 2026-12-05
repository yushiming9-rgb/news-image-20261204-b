import { join } from 'node:path';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '.';
mkdirSync(outDir, { recursive: true });
const out = join(outDir, 'entry.png');
writeFileSync(out, readFileSync(join(import.meta.dirname, 'entry.png')));
console.log('wrote', out, readFileSync(out).length, 'bytes');
