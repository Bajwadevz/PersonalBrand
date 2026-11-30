/**
 * Data-driven commercial pages: industries, software integrations, solutions and pricing.
 * Content lives in src/content/pages/*.ts and is rendered by one shared template.
 *
 * Inline text rule: any string may contain markdown-style links, [label](/path) or
 * [label](https://example.com), and nothing else. No HTML, no bold, no dashes.
 * Writing rules: docs/seo/writing-style-guide.md
 */
export type TopicSource = { label: string; url: string; date: string };

export type TopicSection =
  /** Plain paragraphs under a heading. */
  | { type: "prose"; heading: string; paragraphs: string[] }
  /** Short titled cards, e.g. the problems owners describe. */
  | { type: "cards"; heading: string; intro?: string; items: { title: string; copy: string }[] }
  /** Things we build. Each has a flow of 3 to 6 short steps shown as a diagram. */
  | { type: "workflows"; heading: string; intro?: string; items: { title: string; copy: string; flow: string[] }[] }
  /** A comparison or a worked example. Every row has the same number of cells as columns. */
  | { type: "table"; heading: string; intro?: string; columns: string[]; rows: string[][]; note?: string }
  /** A bulleted list. */
  | { type: "list"; heading: string; intro?: string; items: string[] }
  /** Proof and next steps: links to a case study, a demo, a guide or a tool. */
  | { type: "links"; heading: string; intro?: string; links: { href: string; label: string; note?: string }[] };

export type TopicPage = {
  kind: "industry" | "integration" | "solution" | "pricing";
  /** Last URL segment, e.g. "air-conditioning". */
  slug: string;
  /** Full path, e.g. "/industries/air-conditioning". */
  path: string;
  /** Short name for hub cards and navigation, e.g. "Air conditioning and HVAC". */
  name: string;
  /** One sentence for the hub card. */
  summary: string;
  /** Meta title, 47 characters or fewer. The site appends " | bajwaa.dev". */
  title: string;
  /** Meta description, 140 to 155 characters. */
  description: string;
  kicker: string;
  h1: string;
  lead: string;
  /** Answer-first block shown straight after the hero: one to three short paragraphs. */
  answer: string[];
  sections: TopicSection[];
  faq: [question: string, answer: string][];
  sources: TopicSource[];
  related: { href: string; label: string }[];
  /** Date the facts on the page were last checked, e.g. "30 November 2026". */
  checked: string;
};
