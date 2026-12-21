import Link from "next/link";
import { pageMetadata } from "@/lib/page-metadata";
import { getAllPosts } from "@/lib/api";
import { insightGuides } from "@/lib/insight-guides";
import { PageHero, CallLink, SecondaryLink } from "@/components/Agency";
import { BlogPostList } from "./BlogClient";
import { AREAS, areaHref } from "@/lib/areas";
import "./insights.css";

export const metadata = pageMetadata(
  "/blog",
  "Insights on AI Implementation and Automation",
  "Guides for Australian businesses on AI in every part of the business: enquiries, quotes, bookings, invoicing, CRM, reporting and staff questions.",
);

export default function BlogPage() {
  // Round 2 spec 7e: noindex posts (the two legal posts awaiting sign-off) stay live but leave the listing.
  const all = getAllPosts();
  const listed = all.filter(post => !post.noindex);
  const posts = listed.map(({ slug, title, date, excerpt, tags, readingTime, area }) => ({
    slug, title, date, excerpt, tags, readingTime, area,
  }));
  // Round 2 spec 7d: grouped under the eight areas, then "Any part of the business".
  const groups = [
    ...AREAS.map(area => ({ id: `area-${area.key}`, title: area.name, href: areaHref(area.key), posts: posts.filter(post => post.area === area.key) })),
    { id: "area-general", title: "Any part of the business", href: "/ai-implementation", posts: posts.filter(post => !AREAS.some(area => area.key === post.area)) },
  ].filter(group => group.posts.length > 0);

  const [featuredGuide, ...guides] = insightGuides;
  const featured = all.find(post => post.slug === featuredGuide.slug);

  const visual = featured ? (
    <Link href={`/blog/${featured.slug}`} className="ins-featured glass">
      <span className="ins-featured-top">
        <span className="ins-chip">Featured guide</span>
        <span className="ins-featured-label">{featuredGuide.label}</span>
      </span>
      <span className="ins-featured-title">{featured.title}</span>
      <span className="ins-featured-excerpt">{featured.excerpt}</span>
      <span className="ins-featured-foot">
        {featured.readingTime && <span>{featured.readingTime}</span>}
        <span className="ins-featured-read">Read the guide <span aria-hidden="true">→</span></span>
      </span>
    </Link>
  ) : undefined;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://bajwaa.dev/" },
      { "@type": "ListItem", position: 2, name: "Insights", item: "https://bajwaa.dev/blog" },
    ],
  };

  return (
    <article className="agency insights-index ins-index">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <PageHero
        kicker="Insights"
        title="AI implementation guides."
        lead="Plan your first workflow, understand the cost and see what to check before you automate. Written for Australian teams of 5 to 50 people."
        actions={<><CallLink /><SecondaryLink href="#all-insights">Browse all {posts.length} articles</SecondaryLink></>}
        visual={visual}
      />

      <section className="agency-wrap agency-section ins-start" aria-labelledby="featured-insights">
        <div className="ins-start-head">
          <p className="kicker">Start here</p>
          <h2 className="insight-subtitle" id="featured-insights">Five guides that answer the first questions.</h2>
        </div>
        <ol className="ins-guide-list">
          {guides.map((guide, i) => (
            <li key={guide.slug} data-reveal style={{ ["--d" as string]: `${i * 60}ms` }}>
              <Link href={`/blog/${guide.slug}`}>
                <span className="ins-guide-n">{String(i + 2).padStart(2, "0")}</span>
                <span className="ins-guide-label">{guide.label}</span>
                <span className="ins-guide-title">{guide.shortTitle}</span>
                <span className="ins-guide-arrow" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section className="agency-wrap agency-section ins-all" id="all-insights" aria-labelledby="all-insights-title">
        <h2 className="insight-subtitle" id="all-insights-title">All {posts.length} articles, by part of the business</h2>
        <nav className="ins-area-nav" aria-label="Jump to a business area">
          {groups.map(group => <a key={group.id} href={`#${group.id}`}>{group.title} <span>{group.posts.length}</span></a>)}
        </nav>
        {groups.map(group => (
          <section key={group.id} className="ins-area-group" id={group.id} aria-labelledby={`${group.id}-title`}>
            <div className="ins-area-head">
              <h3 id={`${group.id}-title`}>{group.title}</h3>
              <Link className="work-link" href={group.href}>{group.id === "area-general" ? "See all eight areas" : "How we build this"} <span aria-hidden="true">→</span></Link>
            </div>
            <BlogPostList posts={group.posts} />
          </section>
        ))}
      </section>

      <section className="agency-wrap ins-index-cta" aria-labelledby="ins-index-cta">
        <div className="ins-cta glass">
          <div>
            <p className="kicker">Prefer to talk it through?</p>
            <h2 id="ins-index-cta">Bring one process to a free 20-minute call.</h2>
            <p>We’ll tell you whether it’s worth automating, and what the next step would be.</p>
          </div>
          <CallLink />
        </div>
      </section>
    </article>
  );
}
