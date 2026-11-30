import Link from "next/link";
import type { ReactNode } from "react";

/** [label](/path), [label](#id) or [label](https://example.com). One level of brackets is allowed inside the URL. */
const LINK = /\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)/g;

const isInternal = (href: string) => (href.startsWith("/") && !href.startsWith("//")) || href.startsWith("#");
const isExternal = (href: string) => /^https?:\/\//i.test(href);

/** A text link: next/link for site paths, a new-tab anchor for other sites. */
export function TextLink({ href, className = "topic-a", children }: { href: string; className?: string; children: ReactNode }) {
  if (isExternal(href)) return <a href={href} className={className} rel="noopener" target="_blank">{children}</a>;
  return <Link href={href} className={className}>{children}</Link>;
}

/**
 * Turns markdown-style links in a content string into real links.
 * Anything that is not a site path or an http(s) URL is left as written.
 */
export function renderInline(text: string): ReactNode {
  const parts: ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [whole, label, href] = match;
    if (!isInternal(href) && !isExternal(href)) continue;
    const at = match.index ?? 0;
    if (at > last) parts.push(text.slice(last, at));
    parts.push(<TextLink key={at} href={href}>{label}</TextLink>);
    last = at + whole.length;
  }
  if (!parts.length) return text;
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

/** The same string with link markup reduced to its label. For headings, labels, ids and JSON-LD. */
export const plainText = (text: string) => text.replace(LINK, "$1");

export const isExternalHref = isExternal;

function slug(text: string) {
  return plainText(text)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[’'"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80)
    .replace(/-+$/, "");
}

/** One stable, unique id per heading, in order. Reserved ids are never handed out. */
export function headingIds(headings: string[], reserved: string[] = []) {
  const used = new Set(reserved);
  return headings.map((heading, i) => {
    const base = slug(heading) || `section-${i + 1}`;
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    return id;
  });
}
