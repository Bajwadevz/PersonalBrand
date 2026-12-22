import { getPostBySlug, getAllPosts } from "@/lib/api";
import { insightGuides } from "@/lib/insight-guides";
import { CallLink, SecondaryLink } from "@/components/Agency";
import { postNextStep } from "@/lib/post-next-step";
import { areaHref } from "@/lib/areas";
import { isCostPost, postServiceLink, pricingLink } from "@/lib/post-service-links";
import { extractFaq, faqJsonLd } from "@/lib/post-faq";
import ReadingProgress from "@/components/pages/insights/ReadingProgress";
import { extractToc, headingId, textOf } from "@/components/pages/insights/toc";
import { renderInline } from "@/components/pages/topic/inline";
import { PERSON_SENTENCE } from "@/lib/site-identity";
import "../insights.css";
import { notFound } from "next/navigation";
import { type Components } from "react-markdown";
import PostMarkdown from "@/components/pages/insights/PostMarkdown";
import type { Metadata } from "next";
import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Split the body after its first section (before the second "## " heading, outside code fences),
 * so the "We build this" line can sit between the two parts. Short posts are not split.
 */
function splitAfterFirstSection(content: string): [string, string] {
    const lines = content.split("\n");
    let fenced = false;
    let headings = 0;
    for (let i = 0; i < lines.length; i++) {
        if (/^\s*(```|~~~)/.test(lines[i])) fenced = !fenced;
        if (!fenced && /^## /.test(lines[i]) && ++headings === 2) {
            return [lines.slice(0, i).join("\n"), lines.slice(i).join("\n")];
        }
    }
    return [content, ""];
}

const proseClass = "prose prose-neutral dark:prose-invert prose-lg max-w-[65ch] prose-headings:font-semibold prose-headings:tracking-tight prose-h2:mt-12 prose-h2:mb-4 prose-h2:text-2xl prose-h3:mt-8 prose-h3:mb-3 prose-h3:text-xl prose-p:mb-5 prose-a:text-[var(--color-link)] prose-a:underline-offset-4 hover:prose-a:text-[var(--color-link-hover)] prose-a:transition-colors prose-a:duration-200 w-full text-foreground leading-relaxed";

const markdownComponents: Components = {
    h1: ({ node, ...props }) => (void node, <h2 className="text-2xl font-semibold mt-12 mb-4 tracking-tight" {...props} />),
    h2: ({ node, ...props }) => (void node, <h2 id={headingId(textOf(props.children))} className="text-2xl font-semibold mt-12 mb-4 tracking-tight" {...props} />),
    h3: ({ node, ...props }) => (void node, <h3 className="text-xl font-semibold mt-8 mb-3 tracking-tight" {...props} />),
};

/** The post's own image under /public when its frontmatter names one that exists, else the site Open Graph image. */
function postImage(ogImage?: string) {
    return ogImage?.startsWith("/") && existsSync(join(process.cwd(), "public", ogImage)) ? ogImage : "https://bajwaa.dev/opengraph-image";
}

type Props = {
    params: Promise<{
        slug: string;
    }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
    const params = await props.params;
    const post = getPostBySlug(params.slug);

    if (!post) {
        return notFound();
    }

    const socialImage = postImage(post.og_image);

    return {
        title: post.seoTitle || post.title,
        description: post.excerpt,
        openGraph: {
            title: post.seoTitle || post.title,
            description: post.excerpt,
            url: `https://bajwaa.dev/blog/${post.slug}`,
            type: "article",
            publishedTime: post.date,
            ...(post.updated ? { modifiedTime: post.updated } : {}),
            images: [
                {
                    url: socialImage,
                    width: 1200,
                    height: 630,
                    alt: post.title,
                }
            ],
        },
        twitter: {
            card: "summary_large_image",
            title: post.seoTitle || post.title,
            description: post.excerpt,
            images: [socialImage],
        },
        robots: post.noindex ? { index: false, follow: true } : undefined,
        alternates: {
            canonical: `https://bajwaa.dev/blog/${post.slug}`,
            languages: { "en-AU": `https://bajwaa.dev/blog/${post.slug}`, "x-default": `https://bajwaa.dev/blog/${post.slug}` },
            ...(post.noindex ? {} : { types: { "text/markdown": `https://bajwaa.dev/blog/${post.slug}.md` } }),
        }
    };
}

export async function generateStaticParams() {
    const posts = getAllPosts();

    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function BlogPost(props: Props) {
    const params = await props.params;
    const post = getPostBySlug(params.slug);

    if (!post) {
        return notFound();
    }

    const url = `https://bajwaa.dev/blog/${post.slug}`;
    const guide = insightGuides.find(item => item.slug === post.slug);
    const costGuide = insightGuides.find(item => item.slug === "ai-implementation-cost-australia");
    // Related reading: this post's own service page, a cost slot (/pricing on cost posts) and a topic-matched commercial page.
    const service = postServiceLink(post.slug, post.tags);
    const relatedLinks: { href: string; label: string }[] = [];
    const addLink = (href: string, label: string) => { if (!relatedLinks.some(link => link.href === href)) relatedLinks.push({ href, label }); };
    if (guide) addLink(guide.service, guide.serviceLabel);
    if (isCostPost(post.slug, post.tags) || post.slug === costGuide?.slug) addLink(pricingLink.href, pricingLink.label);
    else if (costGuide) addLink(`/blog/${costGuide.slug}`, costGuide.shortTitle);
    addLink(service.href, service.label);
    const [firstSection, rest] = splitAfterFirstSection(post.content);
    const next = postNextStep(post);
    const breadcrumbJsonLd = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://bajwaa.dev/" },
            { "@type": "ListItem", position: 2, name: "Insights", item: "https://bajwaa.dev/blog" },
            { "@type": "ListItem", position: 3, name: post.title, item: url },
        ],
    };
    const articleJsonLd = {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        mainEntityOfPage: url,
        url,
        inLanguage: "en-AU",
        author: post.author && post.author !== "bajwaa.dev"
            ? (post.author === "Shahzaib Bajwa" ? { "@type": "Person", "@id": "https://bajwaa.dev/about#founder", name: post.author } : { "@type": "Person", name: post.author })
            : { "@type": "Organization", "@id": "https://bajwaa.dev/#organisation", name: "bajwaa.dev" },
        publisher: {
            "@id": "https://bajwaa.dev/#organisation"
        },
        datePublished: post.date,
        dateModified: post.updated || post.date,
        // The post's own image when it has one, else the site image (the same one its Open Graph tags use).
        image: new URL(postImage(post.og_image), "https://bajwaa.dev").href,
        description: post.excerpt
    };

    const faqLd = faqJsonLd(url, extractFaq(post.content));
    const toc = extractToc(post.content);
    const topic = post.tags?.[0] ?? guide?.label;
    const dateLabel = post.date
        ? new Date(post.date).toLocaleDateString("en-AU", { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" })
        : "";
    const updatedLabel = post.updated && post.updated.slice(0, 10) > post.date.slice(0, 10)
        ? new Date(post.updated).toLocaleDateString("en-AU", { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" })
        : "";

    return (
        <article className="agency insight-article ins-article" data-reading-root>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c") }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
            />
            {faqLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }}
                />
            )}
            <ReadingProgress />
            <header className="article-head ins-article-head">
                <Link className="work-link" href="/blog">← All insights</Link>
                {topic && <p className="kicker ins-article-kicker">{topic}</p>}
                <h1>{post.title}</h1>
                <p className="ins-article-meta">
                    <span>By {post.author === "Shahzaib Bajwa" ? <Link href="/about" rel="author" className="underline underline-offset-4">{post.author}</Link> : (post.author || "bajwaa.dev")}</span>
                    {dateLabel && <time dateTime={post.date}>{dateLabel}</time>}
                    {updatedLabel && <span>Updated <time dateTime={post.updated}>{updatedLabel}</time></span>}
                    {post.readingTime && <span>{post.readingTime}</span>}
                </p>
            </header>

            {post.answer && (
                <section className="ins-answer-wrap" aria-label="Short answer">
                    <div className="topic-answer glass">
                        <p className="kicker">Short answer</p>
                        <p>{renderInline(post.answer)}</p>
                    </div>
                </section>
            )}

            <div className={`ins-article-layout${toc.length >= 3 ? " has-toc" : ""}`}>
                {toc.length >= 3 && (
                    <aside className="ins-toc" aria-label="On this page">
                        <details open>
                            <summary>On this page</summary>
                            <ol>
                                {toc.map(item => <li key={item.id}><a href={`#${item.id}`}>{item.text}</a></li>)}
                            </ol>
                        </details>
                    </aside>
                )}

                <div className="article-body ins-article-body">
                    <div className={proseClass}>
                        <PostMarkdown components={markdownComponents} content={firstSection} />
                    </div>
                    {rest && next.area && (
                        <p className="ins-build-line">We build this: <Link href={areaHref(next.area.key)} data-cta="post-build-line" data-cta-placement={`blog-${next.area.key}`}>{next.area.name.toLowerCase()} for Australian businesses</Link>.</p>
                    )}
                    {rest && <div className={proseClass}>
                        <PostMarkdown components={markdownComponents} content={rest} />
                    </div>}

                    {post.author === "Shahzaib Bajwa" && (
                        <aside className="ins-author glass" aria-label="About the author">
                            <p className="kicker">Written by Shahzaib Bajwa</p>
                            <p>{PERSON_SENTENCE}</p>
                            <Link className="topic-a" href="/about" rel="author">About Shahzaib</Link>
                        </aside>
                    )}

                    <section className="ins-cta glass" aria-labelledby="ins-article-cta">
                        <div>
                            <p className="kicker">Next step</p>
                            <h2 id="ins-article-cta">{next.heading}</h2>
                            <p>On a free 20-minute call we’ll look at one task and tell you honestly whether it’s worth automating.</p>
                        </div>
                        <div className="ins-cta-actions">
                            <CallLink placement="blog-cta" />
                            {next.link && <SecondaryLink href={next.link.href}>{next.link.label}</SecondaryLink>}
                        </div>
                    </section>

                    <nav className="article-related ins-related" aria-label="Related reading">
                        <h2>Related reading</h2>
                        <ul>
                            {relatedLinks.map(link => <li key={link.href}><Link href={link.href}>{link.label} →</Link></li>)}
                        </ul>
                    </nav>
                </div>
            </div>
        </article>
    );
}
