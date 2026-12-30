import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? import.meta.dirname ?? process.cwd();
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postsPath = join(botDir, "POSTS.json");
const contents = readFileSync(postsPath, "utf8");

const parsed: unknown = JSON.parse(contents);
if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) {
  throw new Error("POSTS.json must be an object");
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("posts must be an array of 1-4 unique strings");
}

const postUrl = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/[0-9]+$/;
const seen = new Set<string>();
let handle: string | undefined;

for (const post of posts) {
  if (typeof post !== "string" || !postUrl.test(post)) {
    throw new Error("each post must match ^https://x\\.com/[A-Za-z0-9_]+/status/[0-9]+$");
  }
  if (seen.has(post)) {
    throw new Error("posts must be unique");
  }
  seen.add(post);

  const postHandle = post.split("/")[3];
  if (handle === undefined) {
    handle = postHandle;
  } else if (postHandle !== handle) {
    throw new Error("all posts must be from the same handle");
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");

