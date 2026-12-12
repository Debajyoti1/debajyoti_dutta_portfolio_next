import { getAllBlogSummaries } from "@/lib/blogs";

export const dynamic = "force-static";

export function GET() {
  const posts = getAllBlogSummaries().map((post) => ({
    slug: post.slug,
    category: post.category,
    accentColor: post.accentColor,
    title: post.title,
    seoTitle: post.seoTitle,
    excerpt: post.excerpt,
    publishedAt: post.publishedAt,
    readingTimeMinutes: post.readingTimeMinutes,
    keywords: post.keywords,
    image: post.image,
    imageAlt: post.imageAlt,
  }));

  return Response.json(
    { total: posts.length, posts },
    {
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
    }
  );
}
