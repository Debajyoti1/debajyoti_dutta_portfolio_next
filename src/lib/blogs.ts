import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import type { BlogCategoryCount, BlogPost, BlogSummary } from "@/types/blog";

const BLOG_CONTENT_DIR = path.join(process.cwd(), "src", "content", "blog");

export const BLOG_PAGE_SIZE = 12;

function toSummary(post: BlogPost): BlogSummary {
  return {
    slug: post.slug,
    category: post.category,
    accentColor: post.accentColor,
    title: post.title,
    seoTitle: post.seoTitle,
    excerpt: post.excerpt,
    seoDescription: post.seoDescription,
    publishedAt: post.publishedAt,
    updatedAt: post.updatedAt,
    readingTimeMinutes: post.readingTimeMinutes,
    keywords: post.keywords,
    featured: post.featured,
    image: post.image,
    imageAlt: post.imageAlt,
  };
}

export { getBlogHeroImage } from "@/types/blog";

export const getBlogSlugs = cache((): string[] => {
  if (!fs.existsSync(BLOG_CONTENT_DIR)) return [];
  return fs
    .readdirSync(BLOG_CONTENT_DIR)
    .filter((f) => f.endsWith(".json"))
    .map((f) => f.slice(0, -5))
    .sort();
});

export const getAllBlogSummaries = cache((): BlogSummary[] => {
  const slugs = getBlogSlugs();
  const summaries: BlogSummary[] = [];

  for (const slug of slugs) {
    const filePath = path.join(BLOG_CONTENT_DIR, `${slug}.json`);
    const raw = fs.readFileSync(filePath, "utf8");
    const post = JSON.parse(raw) as BlogPost;
    summaries.push(toSummary(post));
  }

  return summaries.sort((a, b) => {
    const dateDiff = b.publishedAt.localeCompare(a.publishedAt);
    if (dateDiff !== 0) return dateDiff;
    return a.title.localeCompare(b.title);
  });
});

export const getBlogPostBySlug = cache((slug: string): BlogPost | null => {
  const safeSlug = path.basename(slug);
  if (safeSlug !== slug || safeSlug.includes("..")) return null;
  const filePath = path.join(BLOG_CONTENT_DIR, `${safeSlug}.json`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  return JSON.parse(raw) as BlogPost;
});

export function getBlogPostsPage(page = 1, pageSize = BLOG_PAGE_SIZE) {
  const all = getAllBlogSummaries();
  const totalCount = all.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const clampedPage = Math.min(Math.max(1, page), totalPages);
  const start = (clampedPage - 1) * pageSize;

  return {
    items: all.slice(start, start + pageSize),
    page: clampedPage,
    pageSize,
    totalPages,
    totalCount,
  };
}

export function getFeaturedBlogSummaries(limit = 6): BlogSummary[] {
  const all = getAllBlogSummaries();
  const flagged = all.filter((p) => p.featured);
  if (flagged.length >= limit) return flagged.slice(0, limit);
  const rest = all.filter((p) => !p.featured);
  return [...flagged, ...rest].slice(0, limit);
}

export const getBlogCategoryCounts = cache((): BlogCategoryCount[] => {
  const counts = new Map<string, number>();
  for (const post of getAllBlogSummaries()) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  }
  return Array.from(counts.entries())
    .map(([category, count]) => ({ category, count }))
    .sort((a, b) => b.count - a.count || a.category.localeCompare(b.category));
});

export function getAdjacentBlogSummaries(slug: string): {
  prev: BlogSummary | null;
  next: BlogSummary | null;
} {
  const all = getAllBlogSummaries();
  const idx = all.findIndex((p) => p.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null,
  };
}

const CLUSTER_AFFINITY: Record<string, string[]> = {
  React: ["Redux", "Next.js", "Node.js"],
  Redux: ["React", "Next.js", "Node.js"],
  "Next.js": ["React", "Redux", "Nginx", "Browsers"],
  "Node.js": ["Express", "Docker", "Nginx", "Python", "Rust"],
  Express: ["Node.js", "Docker", "Nginx"],
  Nginx: ["Docker", "Express", "Node.js", "Next.js", "Browsers"],
  Docker: ["Nginx", "Node.js", "Express", "Python", "Rust"],
  Python: ["Node.js", "Docker", "Rust"],
  Rust: ["Node.js", "Docker", "Nginx", "Browsers"],
  Browsers: ["Next.js", "React", "Rust"],
};

export function getRelatedBlogSummaries(current: BlogSummary, limit = 2): BlogSummary[] {
  const all = getAllBlogSummaries();
  const currentKeywords = new Set(current.keywords.map((k) => k.toLowerCase()));
  const cluster = CLUSTER_AFFINITY[current.category] ?? [];

  const scored: { post: BlogSummary; score: number }[] = [];
  for (const candidate of all) {
    if (candidate.slug === current.slug) continue;
    let score = 0;
    if (candidate.category === current.category) score += 4;
    if (cluster.includes(candidate.category)) score += 2;
    for (const kw of candidate.keywords) {
      if (currentKeywords.has(kw.toLowerCase())) score += 2;
    }
    scored.push({ post: candidate, score });
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      b.post.publishedAt.localeCompare(a.post.publishedAt)
  );
  return scored.slice(0, limit).map((item) => item.post);
}
