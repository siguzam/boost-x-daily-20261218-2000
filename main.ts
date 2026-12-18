// Boost X entry for boost-x-daily-20261218-2000.
// The four quote posts by @S1guzam are the entry itself, each quoting a
// different @makefunai post and carrying the play code
// makefun-whale-citadel-emu. This program validates POSTS.json against
// the shape the house reads (a posts list of plain post addresses) and
// copies it to the output folder, so a malformed list stops here with a
// clear error instead of failing at grading.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POSTS.json');

const parsed = JSON.parse(readFileSync(source, 'utf8')) as { posts?: unknown };
if (!parsed || !Array.isArray(parsed.posts)) {
  console.error('POSTS.json needs a posts list');
  process.exit(1);
}
if (parsed.posts.length < 1 || parsed.posts.length > 4) {
  console.error('POSTS.json must name between 1 and 4 posts');
  process.exit(1);
}
const pattern = /^https:\/\/x\.com\/S1guzam\/status\/\d+$/;
if (!parsed.posts.every((post) => typeof post === 'string' && pattern.test(post))) {
  console.error('POSTS.json must list only @S1guzam post addresses');
  process.exit(1);
}
if (new Set(parsed.posts).size !== parsed.posts.length) {
  console.error('POSTS.json posts must all be different');
  process.exit(1);
}
const statusIds = (parsed.posts as string[]).map((post) => post.split('/status/')[1]);
if (new Set(statusIds).size !== statusIds.length) {
  console.error('POSTS.json must name each post once, by its status id');
  process.exit(1);
}

if (parsed.posts.length !== 4) {
  console.error('Boost X entry names exactly four quote posts');
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(source, join(outputDir, 'POSTS.json'));
console.log(`POSTS.json ok: ${parsed.posts.length} quote posts`);
