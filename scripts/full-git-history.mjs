// Vercel builds from a shallow clone (only the latest commits), so the
// sitemap can't tell when older pages last changed. This fetches the rest of
// the history before `next build`. The repo is public, so no credentials are
// needed. Never fails the build: without the history the sitemap just leaves
// those dates out.

import { execFileSync } from "node:child_process";

const REPO = "https://github.com/ajay-develops/portfolio.git";
const git = (...args) =>
  execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], timeout: 60_000 }).trim();

try {
  if (git("rev-parse", "--is-shallow-repository") !== "true") {
    console.log("git history: already complete");
  } else {
    git("fetch", "--unshallow", "--quiet", "--no-tags", REPO);
    console.log(`git history: fetched (${git("rev-list", "--count", "HEAD")} commits)`);
  }
} catch (error) {
  console.warn(`git history: not fetched, sitemap dates may be missing (${error.message.split("\n")[0]})`);
}
