import { getAllBlogSummaries, getBlogHeroImage } from "@/lib/blogs";

export const dynamic = "force-static";

const SITE_URL = "https://debajyotidutta.com";

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export function GET() {
  const sorted = getAllBlogSummaries().slice(0, 50);
  const lastBuildDate = new Date(`${sorted[0]?.updatedAt ?? "2026-12-02"}T00:00:00Z`).toUTCString();

  const itemsXml = sorted
    .map((post) => {
      const link = `${SITE_URL}/blog/${post.slug}/`;
      const hero = getBlogHeroImage(post);
      const pubDate = new Date(`${post.publishedAt}T00:00:00Z`).toUTCString();
      const categories = [post.category, ...post.keywords]
        .map((c) => `      <category>${escapeXml(c)}</category>`)
        .join("\n");

      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escapeXml(post.seoDescription)}</description>
      <pubDate>${pubDate}</pubDate>
      <author>debajyotidutta.50@gmail.com (Debajyoti Dutta)</author>
      <media:content url="${escapeXml(hero.absoluteUrl)}" medium="image" width="${hero.width}" height="${hero.height}" />
${categories}
    </item>`;
    })
    .join("\n");

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:media="http://search.yahoo.com/mrss/">
  <channel>
    <title>Debajyoti Dutta — Full Stack &amp; Systems Engineering Blog</title>
    <link>${SITE_URL}/blog/</link>
    <description>Production engineering guides on React, Next.js, Node.js, Express, Nginx, Python, Rust, API latency, and cloud architecture.</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <image>
      <url>${SITE_URL}/images/og-debajyoti-dutta.webp</url>
      <title>Debajyoti Dutta — Engineering Blog</title>
      <link>${SITE_URL}/blog/</link>
    </image>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(rss, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
