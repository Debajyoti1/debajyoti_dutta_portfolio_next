import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import PageHero from "@/components/Layout/PageHero";
import BlogSection from "@/components/Blog/BlogSection";
import { blogSummaries } from "@/data/blogs";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog: React, Next.js, Node & Express",
  description:
    "In-depth engineering articles by Debajyoti Dutta covering React rendering optimization, Next.js App Router SEO, Node.js caching, and Express architecture.",
  path: "/blog/",
  keywords: [
    "React blog",
    "Next.js SEO guide",
    "Node.js performance",
    "Express.js architecture",
    "Debajyoti Dutta blog",
  ],
});

export default function BlogIndexPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Blog",
        "@id": "https://debajyotidutta.com/blog/#blog",
        url: "https://debajyotidutta.com/blog/",
        name: "Debajyoti Dutta Engineering Blog",
        description:
          "Technical deep dives on React, Next.js, Node.js, Express.js, API latency optimization, and cloud-native full-stack architecture.",
        author: { "@id": "https://debajyotidutta.com/#person" },
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        inLanguage: "en-US",
        blogPost: blogSummaries.map((post) => ({
          "@type": "TechArticle",
          headline: post.title,
          description: post.seoDescription,
          url: `https://debajyotidutta.com/blog/${post.slug}/`,
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          articleSection: post.category,
          keywords: post.keywords.join(", "),
          author: { "@id": "https://debajyotidutta.com/#person" },
        })),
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
        description="Deep architectural notes from production systems — React rendering optimization, Next.js static SEO & Core Web Vitals, Node.js API latency reduction, and hardened Express.js APIs."
        currentPage="Blog"
        actions={[
          { label: "View Live Projects", href: "/projects/", variant: "primary" },
          { label: "Enterprise Case Studies", href: "/impact/", variant: "accent" },
          { label: "All Verified Links", href: "/links/", variant: "ghost" },
        ]}
      />

      <BlogSection posts={blogSummaries} showFilters showViewAllCta={false} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
