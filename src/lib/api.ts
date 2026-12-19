import fs from "fs";
import { join } from "path";
import matter from "gray-matter";

const postsDirectory = join(process.cwd(), "src/content/posts");

export type Post = {
    slug: string;
    title: string;
    date: string;
    /** ISO date of the last real rewrite, from frontmatter `updated`. */
    updated?: string;
    excerpt: string;
    description: string;
    content: string;
    keywords?: string;
    og_image?: string;
    seoTitle?: string;
    tags?: string[];
    readingTime?: string;
    author?: string;
    /** Live but kept out of search until the owner signs it off. */
    noindex?: boolean;
    /** Short answer shown at the top of the post, from frontmatter `answer`. May hold [label](/path) links. */
    answer?: string;
    /** The question a reader or an AI assistant would ask, from frontmatter `prompt`. */
    prompt?: string;
    /** Business area (src/lib/areas.ts key) or "general", from frontmatter `area`. Round 2 spec 7d. */
    area?: string;
    /** The one secondary next-step link at the end of the post, or "none", from frontmatter `nextStep`. */
    nextStep?: string;
};

export function getPostSlugs(): string[] {
    if (!fs.existsSync(postsDirectory)) return [];
    return fs.readdirSync(postsDirectory).filter((name) => name.endsWith(".md"));
}

/** Takes a bare slug. "<slug>.md" returns null, so /blog/<slug>.md never falls through to the HTML page. */
export function getPostBySlug(slug: string): Post | null {
    const realSlug = slug;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(realSlug)) return null;
    const fullPath = join(postsDirectory, `${realSlug}.md`);
    if (!fs.existsSync(fullPath)) return null;
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    // Truncate logic ensuring excerpt is precisely restricted around 160 characters
    const rawDescription = data.description || content.slice(0, 160);
    const excerpt = rawDescription.length > 160
        ? rawDescription.substring(0, 157) + "..."
        : rawDescription;

    const toIso = (value: unknown): string => {
        if (!value) return "";
        try {
            const d = new Date(value as string | number | Date);
            return isNaN(d.getTime()) ? "" : d.toISOString();
        } catch {
            return "";
        }
    };
    const date = toIso(data.date);
    const updated = toIso(data.updated) || undefined;

    const text = (value: unknown): string | undefined =>
        typeof value === "string" && value.trim() ? value.trim() : undefined;

    const tagsRaw = data.tags;
    const tags = Array.isArray(tagsRaw)
        ? tagsRaw
        : typeof tagsRaw === "string"
          ? tagsRaw.split(",").map((t: string) => t.trim()).filter(Boolean)
          : undefined;

    return {
        slug: realSlug,
        title: data.title || "Untitled",
        seoTitle: data.seoTitle || data.seo_title || undefined,
        date,
        updated,
        description: data.description || "",
        excerpt,
        content,
        keywords: data.keywords || "",
        og_image: data.ogImage ?? data.og_image ?? "",
        tags,
        readingTime: data.readingTime ?? "",
        author: data.author ?? "",
        noindex: data.noindex === true,
        answer: text(data.answer),
        prompt: text(data.prompt),
        area: text(data.area),
        nextStep: text(data.nextStep),
    };
}

export function getAllPosts(): Post[] {
    const slugs = getPostSlugs();
    const posts = slugs
        .map((filename) => getPostBySlug(filename.replace(/\.md$/, "")))
        .filter((post): post is Post => post !== null)
        .sort((a, b) => (b.date || "").localeCompare(a.date || ""));
    return posts;
}
