import type { MetadataRoute } from "next";
import { BLOG_PAGE_SIZE, getAllBlogSummaries, getBlogHeroImage } from "@/lib/blogs";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://debajyotidutta.com";
  const lastModified = new Date("2026-12-15");
  const allBlogs = getAllBlogSummaries();
  const totalPages = Math.max(1, Math.ceil(allBlogs.length / BLOG_PAGE_SIZE));

  return [
    {
      url: `${baseUrl}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [`${baseUrl}/images/og-debajyoti-dutta.webp`, `${baseUrl}/images/debajyoti-dutta.webp`],
    },
    {
      url: `${baseUrl}/about/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${baseUrl}/images/og-debajyoti-dutta.webp`, `${baseUrl}/images/debajyoti-dutta.webp`, `${baseUrl}/images/debajyoti-dutta-560.webp`],
    },
    {
      url: `${baseUrl}/impact/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
      images: [`${baseUrl}/images/og-debajyoti-dutta.webp`],
    },
    {
      url: `${baseUrl}/projects/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${baseUrl}/images/og-debajyoti-dutta.webp`],
    },
    {
      url: `${baseUrl}/experience/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
      images: [`${baseUrl}/images/og-debajyoti-dutta.webp`],
    },
    {
      url: `${baseUrl}/links/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.85,
      images: [`${baseUrl}/images/og-debajyoti-dutta.webp`],
    },
    {
      url: `${baseUrl}/blog/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${baseUrl}/images/og-debajyoti-dutta.webp`],
    },
    ...Array.from({ length: Math.max(0, totalPages - 1) }, (_, idx) => ({
      url: `${baseUrl}/blog/page/${idx + 2}/`,
      lastModified,
      changeFrequency: "weekly" as const,
      priority: 0.75,
    })),
    ...allBlogs.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}/`,
      lastModified: new Date(post.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.85,
      images: [getBlogHeroImage(post).absoluteUrl],
    })),
    {
      url: `${baseUrl}/contact/`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
      images: [`${baseUrl}/images/og-debajyoti-dutta.webp`],
    },
    {
      url: `${baseUrl}/docs/DebajyotiDutta_MERN_React_Node.pdf`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];
}
