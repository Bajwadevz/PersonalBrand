// Short labels for the clients that fetch markdown twins (/blog/<slug>.md).
// Only these labels leave the server. The raw user agent and IP are never stored or sent as event data.
// Counts are what the client claims to be, not verified. Check them weekly against the
// Vercel Firewall verified-bot view (docs/journey/agent-markdown-test.md).

const BOTS: [RegExp, string][] = [
  [/OAI-SearchBot/i, "oai-searchbot"],
  [/GPTBot/i, "gptbot"],
  [/ChatGPT-User/i, "chatgpt-user"],
  [/Claude-SearchBot/i, "claude-searchbot"],
  [/Claude-User/i, "claude-user"],
  [/ClaudeBot/i, "claudebot"],
  [/claude-code/i, "claude-code"],
  [/PerplexityBot/i, "perplexitybot"],
  [/Perplexity-User/i, "perplexity-user"],
  [/Googlebot/i, "googlebot"],
  [/bingbot/i, "bingbot"],
  [/Applebot/i, "applebot"],
];

/** Maps a user agent to a short label: a named bot, "other-agent" or "browser". */
export function botLabel(userAgent: string | null | undefined): string {
  const ua = userAgent ?? "";
  const named = BOTS.find(([pattern]) => pattern.test(ua));
  if (named) return named[1];
  return /bot|crawl|spider|agent/i.test(ua) ? "other-agent" : "browser";
}

/** "accept" when the client asked for markdown in its Accept header, otherwise "md-url". */
export function viaLabel(accept: string | null | undefined): "accept" | "md-url" {
  return (accept ?? "").includes("text/markdown") ? "accept" : "md-url";
}
