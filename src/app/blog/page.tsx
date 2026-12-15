import type { Metadata } from "next";
import { buildPageMetadata, buildWebPageImageJsonLd } from "@/lib/seo";
import PageHero from "@/components/Layout/PageHero";
import BlogSection from "@/components/Blog/BlogSection";
import {
  BLOG_PAGE_SIZE,
  getBlogCategoryCounts,
  getBlogHeroImage,
  getBlogPostsPage,
} from "@/lib/blogs";

export const metadata: Metadata = buildPageMetadata({
  title: "Engineering Blog: React, Node & Nginx",
  description:
    "Engineering articles by Debajyoti Dutta on React, Redux Toolkit, Next.js SEO, Node.js vs Python, Express, Nginx vs Apache, Rust & Chrome vs Ladybird.",
  path: "/blog/",
  keywords: [
    "Debajyoti Dutta blog",
    "React blog",
    "Redux Toolkit RTK Query",
    "Next.js SEO guide",
    "Node.js performance",
    "Express.js architecture",
    "Docker log rotation health checks monitoring",
    "Nginx reverse proxy",
    "Chrome vs Ladybird browser",
    "Rust Linux kernel vs C++",
  ],
  imageAlt:
    "Debajyoti Dutta Engineering Blog — React, Next.js, Node.js, Express, Docker, Nginx, Python & Rust",
});

export default function BlogIndexPage() {
  const pageData = getBlogPostsPage(1, BLOG_PAGE_SIZE);
  const categories = getBlogCategoryCounts();
  const latestModified = pageData.items[0]?.updatedAt ?? "2026-12-02";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": "https://debajyotidutta.com/blog/#blog",
        url: "https://debajyotidutta.com/blog/",
        name: "Debajyoti Dutta Engineering Blog",
        description:
          "Technical deep dives on React, Next.js, Node.js, Express.js, Nginx, Python, Rust, API latency optimization, and cloud-native full-stack architecture.",
        author: { "@id": "https://debajyotidutta.com/#person" },
        publisher: { "@id": "https://debajyotidutta.com/#person" },
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        primaryImageOfPage: buildWebPageImageJsonLd(
          "Debajyoti Dutta Engineering Blog — Production Guides & Systems Benchmarks"
        ),
        inLanguage: "en-US",
        dateModified: `${latestModified}T00:00:00Z`,
        blogPost: pageData.items.map((post) => {
          const hero = getBlogHeroImage(post);
          return {
            "@type": "TechArticle",
            headline: post.title,
            description: post.seoDescription,
            url: `https://debajyotidutta.com/blog/${post.slug}/`,
            mainEntityOfPage: `https://debajyotidutta.com/blog/${post.slug}/`,
            datePublished: `${post.publishedAt}T00:00:00Z`,
            dateModified: `${post.updatedAt}T00:00:00Z`,
            timeRequired: `PT${post.readingTimeMinutes}M`,
            articleSection: post.category,
            keywords: post.keywords.join(", "),
            author: { "@id": "https://debajyotidutta.com/#person" },
            publisher: { "@id": "https://debajyotidutta.com/#person" },
            image: {
              "@type": "ImageObject",
              url: hero.absoluteUrl,
              width: hero.width,
              height: hero.height,
            },
          };
        }),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://debajyotidutta.com/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://debajyotidutta.com/blog/" },
        ],
      },
    ],
  };

  return (
    <>
      <PageHero
        kicker="Engineering Writing"
        titleLead="Full Stack"
        titleAccent="Engineering Blog."
        description="Deep architectural notes from production systems — React rendering optimization, Next.js static SEO, Node.js vs Python performance, Express.js APIs, Nginx reverse proxy internals, and Rust."
        currentPage="Blog"
        actions={[
          { label: "View Live Projects", href: "/projects/", variant: "primary" },
          { label: "Enterprise Case Studies", href: "/impact/", variant: "accent" },
          { label: "RSS Feed (XML)", href: "/feed.xml", external: true, variant: "ghost" },
        ]}
      />

      <BlogSection
        posts={pageData.items}
        categories={categories}
        totalCount={pageData.totalCount}
        currentPage={pageData.page}
        totalPages={pageData.totalPages}
        pageSize={BLOG_PAGE_SIZE}
        showFilters
        showViewAllCta={false}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
