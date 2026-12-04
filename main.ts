// Writes one apology after the wrong fix to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, "I was sure I had fixed it; I had fixed a different it, and yours is now louder.");
