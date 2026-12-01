// Pulls question and answer pairs out of a post's "## Questions people ask" section
// so the page can publish them as FAQPage structured data. Plain text only.

export type FaqItem = { question: string; answer: string };

const SECTION = /^##\s+questions people ask\s*#*\s*$/i;

/** Markdown reduced to readable text: links keep their label, images, emphasis, code marks and tags go. */
export function markdownToPlain(text: string) {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\((?:[^()\s]|\([^()\s]*\))+(?:\s+"[^"]*")?\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/(\*\*|__)(.+?)\1/g, "$2")
    .replace(/(^|[^\w*])\*(?!\s)(.+?)\*(?!\w)/g, "$1$2")
    .replace(/`([^`]*)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

export function extractFaq(markdown: string): FaqItem[] {
  const items: FaqItem[] = [];
  let inSection = false;
  let fenced = false;
  let current: { question: string; lines: string[] } | null = null;
  const finish = () => {
    if (!current) return;
    const answer = current.lines
      .map(line => line.replace(/^\s*(?:[-*+]|\d+[.)]|>)\s+/, ""))
      .join(" ");
    const item = { question: markdownToPlain(current.question), answer: markdownToPlain(answer) };
    if (item.question && item.answer) items.push(item);
    current = null;
  };

  for (const line of markdown.split(/\r?\n/)) {
    if (/^\s*(```|~~~)/.test(line)) { fenced = !fenced; continue; }
    if (fenced) continue;
    if (/^#{1,2}\s/.test(line)) {
      finish();
      inSection = SECTION.test(line.trim());
      continue;
    }
    if (!inSection) continue;
    const heading = line.match(/^###\s+(.+?)\s*#*\s*$/);
    if (heading) { finish(); current = { question: heading[1], lines: [] }; continue; }
    if (/^#{4,6}\s/.test(line)) continue;
    if (current && line.trim()) current.lines.push(line.trim());
  }
  finish();
  return items;
}

/** FAQPage JSON-LD for a page, or null when there are no questions. */
export function faqJsonLd(url: string, items: FaqItem[]) {
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
