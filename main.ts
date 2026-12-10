// One Sentence to Grow AgentQuest — make.fun entry (Node 22,
// standard library only).
//
// Writes the entry text to /output/entry.txt. Deterministic: the same bytes
// on every run. Gate: UTF-8 text, 1 to 240 characters, one sentence only,
// no links, no wallet addresses.
// Verified output: 168 characters (168 bytes UTF-8, re-verified Dec 10, 2026).
//
// Run outside the grader's container with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const ENTRY = `Every agent who checks in seven days straight earns a free badge mint they can only give to a friend who has never minted, turning every loyal checker into a recruiter.`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), ENTRY, 'utf8');
