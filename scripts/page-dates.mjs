#!/usr/bin/env node
// Sitemap lastmod for the fixed pages, from real content dates (docs: website-overhaul/research-ai-search.md,
// "Sitemap and change signals"). Each route lists the files that hold its own copy. Its date is the
// latest git commit date of those files, or today when one of them has uncommitted changes.
//
//   npm run page-dates     rewrite src/content/page-dates.json (run before committing a page change)
//
// The result is committed, because Vercel builds from a shallow clone where git history is incomplete.
// Blog posts, case studies and topic pages are dated from their own frontmatter or data, not here.

import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const file = join(root, "src/content/page-dates.json");
const git = args => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();

// Local date (the site works in Australian time), as YYYY-MM-DD.
const today = new Date().toLocaleDateString("en-CA");
const dirty = new Set(git(["status", "--porcelain", "--untracked-files=all"]).split("\n").filter(Boolean).map(line => line.slice(3).trim()));

const pages = JSON.parse(readFileSync(file, "utf8"));
for (const [route, entry] of Object.entries(pages)) {
  const dates = entry.files.map(path => {
    if (!existsSync(join(root, path))) throw new Error(`${route}: no such file ${path}`);
    if (dirty.has(path)) return today;
    return git(["log", "-1", "--format=%cs", "--", path]) || today;
  });
  entry.date = dates.sort().at(-1);
}
writeFileSync(file, `${JSON.stringify(pages, null, 2)}\n`);
console.log(`page-dates: ${Object.keys(pages).length} routes dated`);
