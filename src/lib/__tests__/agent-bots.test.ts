import assert from "node:assert/strict";
import { test } from "node:test";
import { botLabel, viaLabel } from "../agent-bots";
import { getPostBySlug } from "../api";

test("named AI and search bots get their own label", () => {
  const cases: [string, string][] = [
    ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; GPTBot/1.2; +https://openai.com/gptbot", "gptbot"],
    ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; OAI-SearchBot/1.0; +https://openai.com/searchbot", "oai-searchbot"],
    ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko); compatible; ChatGPT-User/1.0; +https://openai.com/bot", "chatgpt-user"],
    ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)", "claudebot"],
    ["Mozilla/5.0 (compatible; Claude-SearchBot/1.0; +https://www.anthropic.com)", "claude-searchbot"],
    ["Mozilla/5.0 (compatible; Claude-User/1.0; +Claude-User@anthropic.com)", "claude-user"],
    ["claude-code/2.1.0", "claude-code"],
    ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; PerplexityBot/1.0; +https://perplexity.ai/perplexitybot)", "perplexitybot"],
    ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; Perplexity-User/1.0; +https://perplexity.ai/perplexity-user)", "perplexity-user"],
    ["Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)", "googlebot"],
    ["Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/116.0.1938.76 Safari/537.36", "bingbot"],
    ["Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.4 Safari/605.1.15 (Applebot/0.1; +http://www.apple.com/go/applebot)", "applebot"],
  ];
  for (const [ua, label] of cases) assert.equal(botLabel(ua), label, ua);
});

test("unknown bots are other-agent and everything else is browser", () => {
  assert.equal(botLabel("Mozilla/5.0 (compatible; AhrefsBot/7.0; +http://ahrefs.com/robot/)"), "other-agent");
  assert.equal(botLabel("SomeCrawler/1.0"), "other-agent");
  assert.equal(botLabel("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36"), "browser");
  assert.equal(botLabel(""), "browser");
  assert.equal(botLabel(null), "browser");
});

test("labels never carry the raw user agent", () => {
  const ua = "Mozilla/5.0 (compatible; GPTBot/1.2; 203.0.113.7)";
  const label = botLabel(ua);
  assert.ok(/^[a-z-]+$/.test(label));
  assert.ok(!label.includes("203.0.113.7"));
});

test("via is accept only when markdown is asked for", () => {
  assert.equal(viaLabel("text/markdown, text/html;q=0.9"), "accept");
  assert.equal(viaLabel("text/html,application/xhtml+xml"), "md-url");
  assert.equal(viaLabel(null), "md-url");
});

test("getPostBySlug no longer strips .md, so /blog/<slug>.md cannot fall through to the HTML page", () => {
  const post = getPostBySlug("ai-implementation-cost-australia");
  assert.ok(post, "fixture post exists");
  assert.equal(post.slug, "ai-implementation-cost-australia");
  assert.equal(getPostBySlug("ai-implementation-cost-australia.md"), null);
});
