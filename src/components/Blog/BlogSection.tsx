"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { BlogCategory, BlogSummary } from "@/data/blogs";
import styles from "./BlogSection.module.css";

interface BlogSectionProps {
  posts: BlogSummary[];
  showFilters?: boolean;
  showViewAllCta?: boolean;
}

const CATEGORIES: ("All" | BlogCategory)[] = [
  "All",
  "React",
  "Next.js",
  "Node.js",
  "Express",
  "Nginx",
  "Python",
  "Rust",
];

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

const BlogSection: React.FC<BlogSectionProps> = ({
  posts,
  showFilters = false,
  showViewAllCta = true,
}) => {
  const [activeCategory, setActiveCategory] = useState<"All" | BlogCategory>("All");

  const visiblePosts =
    activeCategory === "All"
      ? posts
      : posts.filter(
          (post) =>
            post.category === activeCategory ||
            (activeCategory === "Python" && post.slug.includes("python"))
        );

  return (
    <section id="blog" className="section-dark below-fold-section" aria-labelledby="blog-heading">
      <div className="site-container">
        <div className="section-header-center fade-up">
          <span className="section-kicker">Engineering Articles</span>
          <h2 id="blog-heading" className="section-title">
            Technical Deep <span className="gradient-text">Dives &amp; Notes</span>
          </h2>
          <p className="section-subtitle">
            Production lessons on React rendering, Next.js SEO architecture, Node.js latency reduction, and resilient Express.js services.
          </p>
        </div>

        {showFilters && (
          <div className={styles.filterRow} role="tablist" aria-label="Filter articles by technology">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`${styles.filterBtn} ${activeCategory === category ? styles.filterBtnActive : ""}`}
              >
                {category}
              </button>
            ))}
          </div>
        )}

        <div className={`${styles.grid} fade-up`}>
          {visiblePosts.map((post) => (
            <article key={post.slug} className={`ref-card ${styles.card}`}>
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <div>
                <div className={styles.cardMetaTop}>
                  <span
                    className={styles.catBadge}
                    style={{ borderColor: `${post.accentColor}44` }}
                  >
                    {post.category}
                  </span>
                  <span className={styles.readMeta}>
                    <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingTimeMinutes} min read</span>
                  </span>
                </div>

                <h3 className={styles.cardTitle}>
                  <Link href={`/blog/${post.slug}/`} className={styles.cardTitleLink}>
                    {post.title}
                  </Link>
                </h3>

                <p className={styles.cardExcerpt}>{post.excerpt}</p>

                <div className={styles.tagsRow}>
                  {post.keywords.slice(0, 3).map((kw) => (
                    <span key={kw} className="pill-tag">
                      {kw}
                    </span>
                  ))}
                </div>
              </div>

              <div className={styles.readMoreRow}>
                <Link href={`/blog/${post.slug}/`} className={styles.readMoreLink}>
                  Read Full Article →
                </Link>
              </div>
            </article>
          ))}
        </div>

        {showViewAllCta && (
          <div className={styles.ctaWrap}>
            <Link href="/blog/" className="btn-pill-ghost">
              Explore All Engineering Articles →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
