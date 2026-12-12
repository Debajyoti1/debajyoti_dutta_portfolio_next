"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { BlogCategoryCount, BlogSummary } from "@/types/blog";
import { getBlogHeroImage } from "@/types/blog";
import styles from "./BlogSection.module.css";

interface BlogSectionProps {
  posts: BlogSummary[];
  categories?: BlogCategoryCount[];
  totalCount?: number;
  currentPage?: number;
  totalPages?: number;
  pageSize?: number;
  showFilters?: boolean;
  showViewAllCta?: boolean;
}

let cachedIndexPosts: BlogSummary[] | null = null;

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function postMatchesCategory(post: BlogSummary, cat: string) {
  if (cat === "All") return true;
  if (post.category === cat) return true;
  const lower = cat.toLowerCase();
  return (
    post.slug.includes(lower) ||
    post.keywords.some((kw) => kw.toLowerCase().includes(lower))
  );
}

const BlogSection: React.FC<BlogSectionProps> = ({
  posts,
  categories = [],
  totalCount,
  currentPage = 1,
  totalPages = 1,
  pageSize = 12,
  showFilters = false,
  showViewAllCta = true,
}) => {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [allIndex, setAllIndex] = useState<BlogSummary[] | null>(cachedIndexPosts);
  const [loadingIndex, setLoadingIndex] = useState(false);
  const [clientLimit, setClientLimit] = useState(pageSize);
  const fetchingRef = useRef(false);

  const totalArticles = totalCount ?? posts.length;

  const ensureSearchIndex = async () => {
    if (cachedIndexPosts || fetchingRef.current) return;
    fetchingRef.current = true;
    setLoadingIndex(true);
    try {
      const res = await fetch("/blog/search-index.json");
      if (res.ok) {
        const data = (await res.json()) as { posts: BlogSummary[] };
        cachedIndexPosts = data.posts;
        setAllIndex(data.posts);
      }
    } catch {
      // Fall back gracefully to current page posts when offline
    } finally {
      setLoadingIndex(false);
      fetchingRef.current = false;
    }
  };

  const isFilteredMode = activeCategory !== "All" || query.trim().length > 0;

  const sourcePosts = useMemo(() => {
    if (!isFilteredMode) return posts;
    return allIndex ?? posts;
  }, [isFilteredMode, allIndex, posts]);

  const filteredPosts = useMemo(() => {
    if (!isFilteredMode) return sourcePosts;
    const q = query.trim().toLowerCase();
    return sourcePosts.filter((post) => {
      if (!postMatchesCategory(post, activeCategory)) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [isFilteredMode, sourcePosts, activeCategory, query]);

  const renderedPosts = isFilteredMode
    ? filteredPosts.slice(0, clientLimit)
    : filteredPosts;

  const handleCategorySelect = (cat: string) => {
    setActiveCategory(cat);
    setClientLimit(pageSize);
    if (cat !== "All") void ensureSearchIndex();
  };

  const handleQueryChange = (val: string) => {
    setQuery(val);
    setClientLimit(pageSize);
    if (val.trim().length > 0) void ensureSearchIndex();
  };

  return (
    <section id="blog" className="section-dark below-fold-section" aria-labelledby="blog-heading">
      <div className="site-container">
        <div className="section-header-center fade-up">
          <span className="section-kicker">Engineering Articles</span>
          <h2 id="blog-heading" className="section-title">
            Technical Deep <span className="gradient-text">Dives &amp; Notes</span>
          </h2>
          <p className="section-subtitle">
            Production lessons on React rendering, Next.js SEO architecture, Node.js latency reduction, Express, Nginx, Python, and Rust.
          </p>
        </div>

        {showFilters && (
          <div className={styles.controlsBar}>
            <div className={styles.searchWrap}>
              <input
                type="search"
                value={query}
                onFocus={() => void ensureSearchIndex()}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder={`Search ${totalArticles} engineering articles...`}
                aria-label="Search blog articles"
                className={styles.searchInput}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleQueryChange("")}
                  aria-label="Clear search query"
                  className={styles.clearBtn}
                >
                  ✕
                </button>
              )}
            </div>

            <div className={styles.filterRow} role="tablist" aria-label="Filter articles by topic">
              <button
                type="button"
                role="tab"
                aria-selected={activeCategory === "All"}
                onClick={() => handleCategorySelect("All")}
                className={`${styles.filterBtn} ${activeCategory === "All" ? styles.filterBtnActive : ""}`}
              >
                All ({totalArticles})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.category}
                  onClick={() => handleCategorySelect(cat.category)}
                  className={`${styles.filterBtn} ${activeCategory === cat.category ? styles.filterBtnActive : ""}`}
                >
                  {cat.category} ({cat.count})
                </button>
              ))}
            </div>
          </div>
        )}

        {showFilters && (isFilteredMode || loadingIndex) && (
          <p className={styles.statusNote}>
            {loadingIndex
              ? "Loading full article index..."
              : `Showing ${renderedPosts.length} of ${filteredPosts.length} matching article${filteredPosts.length === 1 ? "" : "s"}`}
          </p>
        )}

        <div className={`${styles.grid} fade-up`}>
          {renderedPosts.map((post) => {
            const hero = getBlogHeroImage(post);
            return (
            <article key={post.slug} className={`ref-card ${styles.card}`}>
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <div>
                <Link
                  href={`/blog/${post.slug}/`}
                  className={styles.cardThumbWrap}
                  aria-label={post.title}
                >
                  <img
                    src={hero.url}
                    alt={hero.alt}
                    width={hero.width}
                    height={hero.height}
                    loading="lazy"
                    decoding="async"
                    className={styles.cardThumb}
                  />
                </Link>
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
            );
          })}
        </div>

        {showFilters && isFilteredMode && filteredPosts.length === 0 && !loadingIndex && (
          <p className={styles.statusNote} style={{ marginTop: "1.5rem" }}>
            No articles matched &ldquo;{query}&rdquo;.{" "}
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setActiveCategory("All");
              }}
              style={{ color: "var(--accent)", textDecoration: "underline" }}
            >
              Reset filters
            </button>
          </p>
        )}

        {showFilters && isFilteredMode && renderedPosts.length < filteredPosts.length && (
          <div className={styles.ctaWrap}>
            <button
              type="button"
              onClick={() => setClientLimit((n) => n + pageSize)}
              className="btn-pill-ghost"
            >
              Load More Matching Articles ({filteredPosts.length - renderedPosts.length} remaining)
            </button>
          </div>
        )}

        {showFilters && !isFilteredMode && totalPages > 1 && (
          <nav className={styles.paginationRow} aria-label="Blog pagination">
            {currentPage > 1 && (
              <Link
                href={currentPage === 2 ? "/blog/" : `/blog/page/${currentPage - 1}/`}
                rel="prev"
                className={styles.pageLink}
              >
                ← Newer
              </Link>
            )}
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
              const href = p === 1 ? "/blog/" : `/blog/page/${p}/`;
              return (
                <Link
                  key={p}
                  href={href}
                  aria-current={p === currentPage ? "page" : undefined}
                  className={`${styles.pageLink} ${p === currentPage ? styles.pageLinkActive : ""}`}
                >
                  {p}
                </Link>
              );
            })}
            {currentPage < totalPages && (
              <Link
                href={`/blog/page/${currentPage + 1}/`}
                rel="next"
                className={styles.pageLink}
              >
                Older →
              </Link>
            )}
          </nav>
        )}

        {showViewAllCta && (
          <div className={styles.ctaWrap}>
            <Link href="/blog/" className="btn-pill-ghost">
              Explore All {totalArticles} Engineering Articles →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;
