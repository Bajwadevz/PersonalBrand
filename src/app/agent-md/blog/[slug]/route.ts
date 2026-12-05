// Markdown twin of a blog post, for AI agents. 30 day test: docs/journey/agent-markdown-test.md.
// Internal path: reached only through the beforeFiles rewrite of /blog/<slug>.md in next.config.ts.
// The body is the post's own reviewed markdown with a short header. Never add prompts or instructions here.
import { track } from "@vercel/analytics/server";
import { getPostBySlug } from "@/lib/api";
import { botLabel, viaLabel } from "@/lib/agent-bots";

// Dynamic so the handler can read the user agent and count the request.
export const dynamic = "force-dynamic";

export async function GET(request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post || post.noindex) return new Response("Not found", { status: 404 });

  const url = `https://bajwaa.dev/blog/${post.slug}`;
  const published = post.date ? post.date.slice(0, 10) : "";
  const head = [
    `# ${post.title}`,
    "",
    `Source: ${url}`,
    ...(published ? [`Published: ${published}${post.updated ? `, updated ${post.updated.slice(0, 10)}` : ""}`] : []),
    ...(post.answer ? ["", post.answer] : []),
    "",
    "---",
    "",
  ].join("\n");
  const body = `${head}${post.content.trim()}\n\n---\nbajwaa.dev, AI automation agency for Australian businesses with 5 to 50 staff: https://bajwaa.dev/contact\n`;

  // Labels only in the event data: never the raw user agent or IP.
  const bot = botLabel(request.headers.get("user-agent"));
  const via = viaLabel(request.headers.get("accept"));
  try {
    await track("agent_md", { bot, via, path: `/blog/${post.slug}` }, { request });
  } catch {
    // Counting must never block the response.
  }

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Link: `<${url}>; rel="canonical"`,
      Vary: "Accept",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
