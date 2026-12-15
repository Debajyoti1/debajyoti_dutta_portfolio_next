import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { buildPageMetadata } from "@/lib/seo";
import PageHero from "@/components/Layout/PageHero";
import BlogSection from "@/components/Blog/BlogSection";
import {
  BLOG_PAGE_SIZE,
  getAllBlogSummaries,
  getBlogCategoryCounts,
  getBlogPostsPage,
} from "@/lib/blogs";

interface BlogArchivePageProps {
  params: Promise<{ page: string }>;
}

export function generateStaticParams() {
  const totalCount = getAllBlogSummaries().length;
  const totalPages = Math.max(1, Math.ceil(totalCount / BLOG_PAGE_SIZE));
  return Array.from({ length: totalPages }, (_, i) => ({ page: String(i + 1) }));
}

export async function generateMetadata({ params }: BlogArchivePageProps): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Math.max(1, Number(page) || 1);
  const canonicalPath = pageNum === 1 ? "/blog/" : `/blog/page/${pageNum}/`;

  return {
    ...buildPageMetadata({
      title: pageNum === 1 ? "Engineering Blog: React, Node & Nginx" : `Engineering Blog — Page ${pageNum}`,
      description:
        "Engineering articles by Debajyoti Dutta on React, Next.js SEO, Node.js vs Python speed, Express, Docker, Nginx, and Rust.",
      path: canonicalPath,
      imageAlt:
        "Debajyoti Dutta Engineering Blog Archive — Full Stack, Docker, Node.js & Cloud Architecture Guides",
    }),
    ...(pageNum === 1 ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function BlogPaginatedPage({ params }: BlogArchivePageProps) {
  const { page } = await params;
  const pageNum = Number(page);
  if (!Number.isInteger(pageNum) || pageNum < 1) notFound();

  const pageData = getBlogPostsPage(pageNum, BLOG_PAGE_SIZE);
  if (pageNum > pageData.totalPages) notFound();

  const categories = getBlogCategoryCounts();

  return (
    <>
      <PageHero
        kicker={`Blog Archive · Page ${pageData.page} of ${pageData.totalPages}`}
        titleLead="Full Stack"
        titleAccent="Engineering Blog."
        description={`Browse page ${pageData.page} of ${pageData.totalPages} across ${pageData.totalCount} production guides on React, Next.js, Node.js, Express, Nginx, Python, and Rust.`}
        currentPage={`Blog (Page ${pageData.page})`}
        actions={[
          { label: "Latest Posts", href: "/blog/", variant: "primary" },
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
    </>
  );
}
