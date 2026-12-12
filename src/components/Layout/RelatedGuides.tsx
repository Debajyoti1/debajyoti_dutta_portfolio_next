import React from "react";
import Link from "next/link";
import { getAllBlogSummaries, getBlogHeroImage } from "@/lib/blogs";

interface RelatedGuidesProps {
  slugs: string[];
  heading?: string;
}

const RelatedGuides: React.FC<RelatedGuidesProps> = ({
  slugs,
  heading = "Related Engineering Guides",
}) => {
  const bySlug = new Map(getAllBlogSummaries().map((p) => [p.slug, p]));
  const items = slugs
    .map((slug) => bySlug.get(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  if (items.length === 0) return null;

  return (
    <section className="section-dark below-fold-section" style={{ paddingTop: "3.5rem", paddingBottom: "4rem" }}>
      <div className="site-container">
        <div className="section-header-center" style={{ marginBottom: "2.25rem" }}>
          <span className="section-kicker">Architecture Notes</span>
          <h2 className="section-title" style={{ fontSize: "clamp(1.6rem, 3vw, 2.25rem)" }}>
            {heading}
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {items.map((post) => {
            const hero = getBlogHeroImage(post);
            return (
            <article key={post.slug} className="ref-card" style={{ justifyContent: "space-between", gap: "0.85rem" }}>
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <div>
                <Link
                  href={`/blog/${post.slug}/`}
                  style={{
                    display: "block",
                    aspectRatio: "1200 / 630",
                    overflow: "hidden",
                    borderRadius: "0.7rem",
                    border: "1px solid rgba(255, 255, 255, 0.06)",
                    marginBottom: "0.95rem",
                    background: "var(--bg-dark)",
                  }}
                  aria-label={post.title}
                >
                  <img
                    src={hero.url}
                    alt={hero.alt}
                    width={hero.width}
                    height={hero.height}
                    loading="lazy"
                    decoding="async"
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                </Link>
                <span
                  className="pill-tag"
                  style={{ borderColor: `${post.accentColor}55`, color: "var(--accent)" }}
                >
                  {post.category} · {post.readingTimeMinutes} min read
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.12rem",
                    fontWeight: 700,
                    color: "#fff",
                    lineHeight: 1.35,
                    marginTop: "0.75rem",
                    marginBottom: "0.5rem",
                  }}
                >
                  <Link href={`/blog/${post.slug}/`}>{post.title}</Link>
                </h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.6 }}>
                  {post.excerpt}
                </p>
              </div>
              <div>
                <Link
                  href={`/blog/${post.slug}/`}
                  style={{ color: "var(--accent)", fontWeight: 600, fontSize: "0.86rem" }}
                >
                  Read {post.seoTitle} →
                </Link>
              </div>
            </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RelatedGuides;
