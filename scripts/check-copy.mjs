#!/usr/bin/env node
// Copy lint for bajwaa.dev. Rules: docs/seo/writing-style-guide.md.
//
//   node scripts/check-copy.mjs                    check everything under src
//   node scripts/check-copy.mjs path/a.md path/b   check only these files
//
// 1. No em dash (U+2014) or en dash (U+2013) in any .ts, .tsx, .md or .css file under src.
// 2. No banned phrases in src/content/posts/*.md and src/content/pages/*.ts.
//    Link targets, bare URLs and post frontmatter are ignored, because slugs cannot change.
// 3. No spaced hyphen used as a dash in the body of src/content/posts/*.md.
// 4. Post structure: every src/content/posts/*.md that is not `noindex: true` needs non-empty
//    `prompt` and `answer` frontmatter, an `answer` of 90 words or fewer, and the headings
//    "## Questions people ask" and "## Sources".
// 5. Retired glossary names (docs/journey/GLOSSARY.md), outside legacy pages. See RETIRED below.

import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const EXTENSIONS = new Set([".ts", ".tsx", ".md", ".css"]);
const DASH = /[–—]/;

const BANNED = [
  "leverage", "leveraging", "unlock", "seamless", "seamlessly", "robust", "game-changing", "game changer",
  "cutting-edge", "revolutionise", "revolutionize", "supercharge", "streamline", "empower", "elevate", "harness",
  "delve", "tapestry", "testament", "holistic", "synergy", "utilise", "utilize", "fast-paced", "ever-evolving",
  "it's worth noting", "the truth is", "here's the thing", "let's dive", "dive deep", "picture this",
  "at the end of the day", "in conclusion", "the bottom line", "ultimate guide", "complete guide", "next level",
  "operators",
];
const escape = text => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
// Whole words, any case. A hyphen or a space in the phrase matches either, and ' matches a curly apostrophe.
const bannedPatterns = BANNED.map(phrase => ({
  phrase,
  pattern: new RegExp(
    `(?<![\\p{L}\\p{N}])${escape(phrase).replace(/[- ]/g, "[-\\s]").replace(/'/g, "['’]")}(?![\\p{L}\\p{N}])`,
    "iu",
  ),
}));
// 5. Glossary: retired names for our steps, prices and brand (docs/journey/GLOSSARY.md), in any
//    .ts, .tsx or .md under src except legacy pages that are redirected, noindexed or unused.
const RETIRED = [
  ["Book a Free Discovery Call", /book a free discovery call/i],
  ["discovery call", /discovery call/i],
  ["fit call", /(?<![\p{L}])fit call/iu],
  ["A$490/mo", /A\$490\s*\/\s*mo/],
  ["A$490 per month", /A\$490 per month/i],
  ["System Care", /System Care/],
  ["Bajwaa Dev", /\bBajwaa? Dev\b/],
  ["AI consultant and your build team", /AI consultant and your build team/i],
  // Round 2 (spec 2): the narrow niche promise and fit line. Trades, clinics and builders stay as "who we know best".
  ["answers every enquiry, chases every quote and types each job in once", /answers every enquiry, chases every quote and types each job in once/i],
  ["For Australian trades, clinics and builders with 5 to 50 staff", /For Australian trades, clinics and builders with 5 to 50 staff/i],
];
const LEGACY = [
  /^src\/app\/(ai-implementation-os|demos|product|workflows|work-with-me|services)\//,
  /^src\/lib\/commercialConfig\.ts$/,
  /^src\/components\/(sections\/WorkWithMe|Hero|About|WaitlistForm|KitFormButton|KitEmbedForm|OfferCard)\.tsx$/,
  / 2\.[a-z]+$/, // iCloud duplicates, never built
];
const SPACED_HYPHEN = /[\p{L}\p{N}_] - [\p{L}\p{N}_]/u;
const LIST_OR_TABLE = /^\s*(?:[-*+]\s|\d+[.)]\s|\|)/;

/** Blank out link targets, URLs and site paths so slugs are never read as copy. */
const withoutUrls = line => line
  .replace(/\]\([^)]*\)/g, "]()")
  .replace(/https?:\/\/[^\s"'<>)\]]+/gi, "")
  .replace(/(^|[\s"'`(=:])\/[A-Za-z0-9][\w\-./#?=&%]*/g, "$1");

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

function excerpt(line, at) {
  const text = line.replace(/\t/g, " ");
  const lead = text.length - text.trimStart().length;
  const trimmed = text.trim();
  const index = Math.max(0, at - lead);
  if (trimmed.length <= 120 || index < 100) return trimmed.slice(0, 120);
  return `...${trimmed.slice(index - 60, index + 57)}`;
}

const ANSWER_MAX_WORDS = 90;
const REQUIRED_HEADINGS = ["Questions people ask", "Sources"];

/** Words in a string, counting a [label](/path) link as its label. */
const wordCount = text => text.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").split(/\s+/).filter(Boolean).length;

/**
 * Structure problems in one post, as [message, line index] pairs. Empty when the post passes
 * or is `noindex: true`. Exported so it can be tested on any text.
 */
export function postStructureProblems(source) {
  let data;
  let content;
  try {
    ({ data, content } = matter(source));
  } catch (error) {
    return [[`frontmatter does not parse: ${error.message.split("\n")[0]}`, 0]];
  }
  if (data.noindex === true) return [];

  const lines = source.split(/\r?\n/);
  const lineOf = key => Math.max(0, lines.findIndex(line => line.startsWith(`${key}:`)));
  const problems = [];
  for (const key of ["prompt", "answer"]) {
    const value = data[key];
    if (typeof value !== "string" || !value.trim()) problems.push([`missing or empty frontmatter "${key}"`, 0]);
  }
  if (typeof data.answer === "string" && data.answer.trim()) {
    const words = wordCount(data.answer);
    if (words > ANSWER_MAX_WORDS) problems.push([`"answer" is ${words} words, the limit is ${ANSWER_MAX_WORDS}`, lineOf("answer")]);
  }

  const headings = new Set();
  let fenced = false;
  for (const line of content.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) { fenced = !fenced; continue; }
    const match = !fenced && /^##\s+(.+?)\s*#*\s*$/.exec(line);
    if (match) headings.add(match[1].toLowerCase());
  }
  for (const heading of REQUIRED_HEADINGS) {
    if (!headings.has(heading.toLowerCase())) problems.push([`missing heading "## ${heading}"`, 0]);
  }
  return problems;
}

function checkFile(file) {
  const name = relative(root, file).split(sep).join("/");
  const isPost = /^src\/content\/posts\/[^/]+\.md$/.test(name);
  const isPage = /^src\/content\/pages\/[^/]+\.ts$/.test(name);
  const source = readFileSync(file, "utf8");
  const lines = source.split(/\r?\n/);
  const problems = [];
  const report = (rule, n, line, at) => problems.push({ rule, text: `${name}:${n + 1}  [${rule}]  ${excerpt(line, at)}` });

  if (isPost) {
    for (const [message, n] of postStructureProblems(source)) {
      problems.push({ rule: "structure", text: `${name}:${n + 1}  [structure]  ${message}` });
    }
  }

  let frontmatter = isPost && lines[0]?.trim() === "---";
  let fenced = false;
  const glossary = process.env.CHECK_GLOSSARY !== "0" && extname(file) !== ".css" && !LEGACY.some(pattern => pattern.test(name));
  lines.forEach((line, n) => {
    const dash = line.search(DASH);
    if (dash >= 0) report(line[dash] === "—" ? "em dash" : "en dash", n, line, dash);

    if (glossary) {
      const copy = withoutUrls(line);
      for (const [label, pattern] of RETIRED) {
        if (pattern.test(copy)) report(`retired: ${label}`, n, line, Math.max(0, line.search(pattern)));
      }
    }

    const inFrontmatter = frontmatter;
    if (frontmatter && n > 0 && line.trim() === "---") frontmatter = false;
    if (!isPost && !isPage) return;

    if (!inFrontmatter) {
      const copy = withoutUrls(line);
      for (const { phrase, pattern } of bannedPatterns) {
        if (pattern.test(copy)) report(`banned: ${phrase}`, n, line, Math.max(0, line.search(pattern)));
      }
    }
    if (!isPost || inFrontmatter) return;
    if (/^\s*(```|~~~)/.test(line)) { fenced = !fenced; return; }
    if (fenced || LIST_OR_TABLE.test(line)) return;
    const hyphen = line.search(SPACED_HYPHEN);
    if (hyphen >= 0) report("spaced hyphen", n, line, hyphen);
  });
  return problems;
}

function main() {
  const args = process.argv.slice(2);
  let files;
  if (args.length) {
    files = [];
    for (const arg of args) {
      const full = resolve(process.cwd(), arg);
      let stat;
      try { stat = statSync(full); } catch { console.error(`check:copy: no such file: ${arg}`); process.exit(2); }
      files.push(...(stat.isDirectory() ? walk(full) : [full]));
    }
  } else {
    files = walk(join(root, "src"));
  }
  files = files.filter(file => EXTENSIONS.has(extname(file))).sort();

  const problems = files.flatMap(checkFile);
  for (const problem of problems) console.log(problem.text);

  const count = rule => problems.filter(problem => problem.rule.startsWith(rule)).length;
  const failing = new Set(problems.map(problem => problem.text.split(":")[0])).size;
  console.log(`${problems.length ? "\n" : ""}check:copy: ${problems.length} problem${problems.length === 1 ? "" : "s"} in ${failing} of ${files.length} files checked`);
  if (problems.length) {
    console.log(`  em or en dash: ${count("em dash") + count("en dash")}`);
    console.log(`  banned phrase: ${count("banned")}`);
    console.log(`  spaced hyphen: ${count("spaced hyphen")}`);
    console.log(`  post structure: ${count("structure")}`);
    console.log(`  retired glossary name: ${count("retired")}`);
    process.exit(1);
  }
}

// Run only from the command line, so the checks can also be imported and tested.
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
