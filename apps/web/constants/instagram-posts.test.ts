import { existsSync } from "node:fs";
import { join } from "node:path";
import { computeRetainedKeys, planRetention } from "@techtank/scraper/instagram";
import { describe, expect, test } from "vitest";
import { featuredKeys } from "./instagram-featured";
import { pinnedKeys } from "./instagram-pins";
import { FEED_POST_COUNT, getCoverVideo, videoDescriptions, type InstagramPost } from "./instagram-posts";
import { generatedPosts } from "./instagram-posts.generated";

// Guards the committed data: a pin or featured key added by hand without a
// scrape run fails here, naming the post that still needs its media.
describe("committed Instagram data", () => {
  const posts: Record<string, InstagramPost> = generatedPosts;
  const retained = computeRetainedKeys(posts, new Set([...featuredKeys, ...pinnedKeys]), FEED_POST_COUNT);

  test("carries media for exactly the retained posts (run `pnpm scrape:instagram` if not)", () => {
    expect(planRetention(posts, retained)).toEqual({ fetch: [], prune: [] });
  });

  test("every referenced media file exists under public/", () => {
    const publicDir = join(import.meta.dirname, "..", "public");
    const missing = Object.values(posts)
      .flatMap((p) => p.media.map((m) => m.path))
      .filter((path) => !existsSync(join(publicDir, path)));
    expect(missing).toEqual([]);
  });

  test("every curated post with a video carries an authored video description", () => {
    const curated = new Set([...featuredKeys, ...pinnedKeys]);
    const missing = [...curated].filter((key) => {
      const post = posts[key];
      return post && getCoverVideo(post) && !videoDescriptions[key as keyof typeof videoDescriptions];
    });
    expect(missing).toEqual([]);
  });
});
