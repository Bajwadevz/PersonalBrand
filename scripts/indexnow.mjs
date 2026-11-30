#!/usr/bin/env node
// Tell IndexNow (Bing, Copilot and others) which URLs changed.
// Run by hand only, after a deploy:
//
//   node scripts/indexnow.mjs                       submit every URL in the live sitemap
//   node scripts/indexnow.mjs /pricing https://bajwaa.dev/industries/plumbing
//
// It is not part of the build and refuses to run in CI or on Vercel.

import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HOST = "bajwaa.dev";
const ORIGIN = `https://${HOST}`;
const KEY = "7214913a634a1b2f49ccc07a740ee622";
const KEY_LOCATION = `${ORIGIN}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const decode = text => text.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'");

/** Every <loc> in a sitemap. */
export function sitemapUrls(xml) {
  return [...xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map(match => decode(match[1]));
}

/** Arguments as absolute URLs on this host. Paths are allowed. Anything on another host is dropped. */
export function hostUrls(values) {
  const urls = new Set();
  for (const value of values) {
    try {
      const url = new URL(value, ORIGIN);
      if (url.protocol === "https:" && url.hostname === HOST) urls.add(url.href);
      else console.warn(`Skipped (not on ${HOST}): ${value}`);
    } catch {
      console.warn(`Skipped (not a URL): ${value}`);
    }
  }
  return [...urls];
}

async function main() {
  if (process.env.CI || process.env.VERCEL) {
    console.log("IndexNow is submitted by hand only. Skipping.");
    return;
  }
  const keyFile = join(dirname(fileURLToPath(import.meta.url)), "..", "public", `${KEY}.txt`);
  if (!existsSync(keyFile) || readFileSync(keyFile, "utf8").trim() !== KEY) {
    throw new Error(`Key file public/${KEY}.txt is missing or does not contain the key.`);
  }

  const args = process.argv.slice(2);
  let urls;
  if (args.length) {
    urls = hostUrls(args);
  } else {
    const response = await fetch(`${ORIGIN}/sitemap.xml`);
    if (!response.ok) throw new Error(`Could not read the sitemap: ${response.status} ${response.statusText}`);
    urls = hostUrls(sitemapUrls(await response.text()));
  }
  if (!urls.length) throw new Error("No URLs to submit.");

  console.log(`Submitting ${urls.length} URL${urls.length === 1 ? "" : "s"} to IndexNow for ${HOST}`);
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
  });
  const meaning = {
    200: "URLs received.",
    202: "URLs received. The key is still being checked.",
    400: "Bad request.",
    403: `Key not valid. Check that ${KEY_LOCATION} is live.`,
    422: "Some URLs do not belong to the host, or the key does not match.",
    429: "Too many requests. Try again later.",
  }[response.status] ?? "";
  console.log(`IndexNow response: ${response.status} ${response.statusText} ${meaning}`.trim());
  if (!response.ok) process.exitCode = 1;
}

// Only when run directly, never when imported.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch(error => { console.error(error.message); process.exitCode = 1; });
}
