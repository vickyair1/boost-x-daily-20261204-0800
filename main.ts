// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261204-0800), Node 22, standard library only.
//
// The scored entry is the set of X posts named in POSTS.json beside this
// file. This program's only job is to read that list, check every address,
// and write a normalized copy to the output directory. It uses no network,
// no clock and no randomness, so two runs write identical bytes.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_POSTS = 4;

// Accepted address shapes (the bounty reads the same forms): x.com or
// twitter.com, optionally with www. or mobile. in front, then either
// <handle>/status/<id> or i/web/status/<id>. A query string or fragment
// may follow and is dropped during normalization.
const STATUS_URL =
  /^https:\/\/(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:([A-Za-z0-9_]{1,15})\/status\/(\d+)|i\/web\/status\/(\d+))(?:[?#].*)?$/;

interface NormalizedPost {
  url: string;
  id: string;
}

function fail(message: string): never {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function normalize(raw: unknown, index: number): NormalizedPost {
  if (typeof raw !== 'string') {
    fail(`posts[${index}] is not a string`);
  }
  const match = STATUS_URL.exec(raw.trim());
  if (match === null) {
    fail(`posts[${index}] is not an X status address: ${raw}`);
  }
  const handle = match[1];
  const id = match[2] ?? match[3];
  const url =
    handle === undefined
      ? `https://x.com/i/web/status/${id}`
      : `https://x.com/${handle}/status/${id}`;
  return { url, id };
}

function loadPosts(): NormalizedPost[] {
  const path = join(HERE, 'POSTS.json');
  let parsed: unknown;
  try {
    parsed = JSON.parse(readFileSync(path, 'utf8'));
  } catch (err) {
    fail(`POSTS.json beside main.ts could not be read: ${(err as Error).message}`);
  }
  if (parsed === null || typeof parsed !== 'object' || !Array.isArray((parsed as { posts?: unknown }).posts)) {
    fail('POSTS.json must be an object with a "posts" array');
  }
  const entries = (parsed as { posts: unknown[] }).posts;
  if (entries.length > MAX_POSTS) {
    fail(`POSTS.json lists ${entries.length} posts; at most ${MAX_POSTS} are allowed`);
  }
  const posts = entries.map((entry, i) => normalize(entry, i));
  const seen = new Set<string>();
  for (const post of posts) {
    if (seen.has(post.id)) {
      fail(`duplicate post id in POSTS.json: ${post.id}`);
    }
    seen.add(post.id);
  }
  return posts;
}

function main(): void {
  const posts = loadPosts();
  // An empty list is the pre-posting scaffold state: the program still
  // succeeds deterministically, and the house's entry gate is what
  // refuses an entry that names no posts. A submitted entry names
  // between 1 and 4 posts.
  mkdirSync(OUTPUT_DIR, { recursive: true });
  const postsJson = JSON.stringify({ posts: posts.map((p) => p.url) }, null, 2) + '\n';
  writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), postsJson);
  const entryJson =
    JSON.stringify(
      {
        bounty: 'boost-x-daily-20261204-0800',
        count: posts.length,
        posts: posts.map((p) => p.url),
        ids: posts.map((p) => p.id),
      },
      null,
      2,
    ) + '\n';
  writeFileSync(join(OUTPUT_DIR, 'entry.json'), entryJson);
  console.log(`boost-x-daily-20261204-0800: ${posts.length} post(s) validated`);
}

main();
