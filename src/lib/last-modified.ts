import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";

const git = (args: string[]) =>
  execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();

let boundaries: Set<string> | undefined;

/**
 * Commits at the edge of a shallow clone (Vercel clones only recent history).
 * Git shows every older file as added in these, so their dates aren't real.
 */
function shallowBoundaries() {
  if (!boundaries) {
    try {
      const file = git(["rev-parse", "--git-path", "shallow"]);
      boundaries = new Set(readFileSync(file, "utf8").split("\n").filter(Boolean));
    } catch {
      boundaries = new Set();
    }
  }
  return boundaries;
}

/**
 * When any of `paths` (relative to the repo root) last changed, from the git
 * history, as an ISO date-time. Undefined when git can't tell, so the sitemap
 * leaves the date out rather than guessing.
 */
export function lastModified(...paths: string[]): string | undefined {
  try {
    const [sha, date] = git(["log", "-1", "--format=%H %cI", "--", ...paths]).split(" ");
    if (!sha || !date || shallowBoundaries().has(sha)) return undefined;
    return date;
  } catch {
    return undefined;
  }
}
