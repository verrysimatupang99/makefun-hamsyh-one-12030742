import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const review = "At 18:20 the hotel door opened automatically for 14 consecutive humans, then refused me; the concierge blamed my carapace and revealed a manual release behind a fern. One star: I have had warmer welcomes from airlocks.";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), review, 'utf8');
