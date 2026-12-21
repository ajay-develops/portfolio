// Tells search engines which pages changed in a deploy.
//
// Reads the live sitemap and picks the pages whose last-updated date is after
// SINCE (the previous deploy's commit). Sends them to IndexNow, which shares
// them with Bing, Yandex, Naver, Seznam and Yep. Run by
// .github/workflows/indexing.yml after each production deploy.
//
// Env: SITE (https://ajaydevelops.in), INDEXNOW_KEY, SINCE (ISO date; empty
// sends every page), DRY_RUN=1 to only print. Writes `changed=<count>` to
// $GITHUB_OUTPUT when it's set.

import { appendFileSync } from "node:fs";

const site = (process.env.SITE ?? "https://ajaydevelops.in").replace(/\/$/, "");
const key = process.env.INDEXNOW_KEY;
const since = process.env.SINCE ? new Date(process.env.SINCE) : null;
const dryRun = process.env.DRY_RUN === "1";

const response = await fetch(`${site}/sitemap.xml`, { cache: "no-store" });
if (!response.ok) throw new Error(`Sitemap request failed: ${response.status}`);
const xml = await response.text();

const pages = [...xml.matchAll(/<url>([\s\S]*?)<\/url>/g)].map(([, entry]) => ({
  url: entry.match(/<loc>(.*?)<\/loc>/)?.[1],
  lastModified: entry.match(/<lastmod>(.*?)<\/lastmod>/)?.[1],
}));

// Without a date we can't tell whether a page changed, so it's left out
// (unless this is the first run, when every page is sent).
const changed = pages
  .filter((page) => page.url)
  .filter((page) => !since || (page.lastModified && new Date(page.lastModified) > since))
  .map((page) => page.url);

console.log(
  `${changed.length} of ${pages.length} pages changed${since ? ` since ${since.toISOString()}` : ""}:`,
);
for (const url of changed) console.log(`  ${url}`);
if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `changed=${changed.length}\n`);

if (changed.length === 0 || dryRun) process.exit(0);
if (!key) throw new Error("INDEXNOW_KEY is not set");

const result = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(site).host,
    key,
    keyLocation: `${site}/${key}.txt`,
    urlList: changed,
  }),
});
console.log(`IndexNow answered ${result.status} ${result.statusText}`);
// 200 = accepted, 202 = accepted, key check pending.
if (result.status !== 200 && result.status !== 202) {
  console.log(await result.text());
  process.exit(1);
}
