import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { buildPageMetadata } from "@/lib/seo";
import {
  getAdjacentBlogSummaries,
  getBlogPostBySlug,
  getBlogHeroImage,
  getBlogSlugs,
  getRelatedBlogSummaries,
} from "@/lib/blogs";
import type { BlogPost } from "@/types/blog";
import styles from "@/components/Blog/BlogSection.module.css";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return buildPageMetadata({
      title: "Article Not Found",
      description: "Engineering article on Debajyoti Dutta's portfolio.",
      path: "/blog/",
    });
  }

  const heroImage = getBlogHeroImage(post);

  return buildPageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}/`,
    type: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
    tags: post.keywords,
    keywords: post.keywords,
    imageUrl: heroImage.url,
    imageAlt: heroImage.alt,
    imageWidth: heroImage.width,
    imageHeight: heroImage.height,
  });
}

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function countWords(post: BlogPost) {
  const raw = [
    post.title,
    post.excerpt,
    ...post.takeaways,
    ...post.sections.flatMap((s) => [s.heading, ...s.paragraphs, ...(s.bullets ?? [])]),
    ...post.faqs.flatMap((f) => [f.question, f.answer]),
  ].join(" ");
  return raw.trim().split(/\s+/).length;
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) notFound();

  const { prev: prevPost, next: nextPost } = getAdjacentBlogSummaries(slug);
  const relatedPosts = getRelatedBlogSummaries(post, 2);
  const wordCount = countWords(post);
  const heroImage = getBlogHeroImage(post);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": `https://debajyotidutta.com/blog/${post.slug}/#article`,
        headline: post.title,
        alternativeHeadline: post.seoTitle,
        description: post.seoDescription,
        proficiencyLevel: "Intermediate to Advanced",
        datePublished: `${post.publishedAt}T00:00:00Z`,
        dateModified: `${post.updatedAt}T00:00:00Z`,
        wordCount,
        timeRequired: `PT${post.readingTimeMinutes}M`,
        articleSection: post.category,
        keywords: post.keywords.join(", "),
        about: post.keywords.map((kw) => ({ "@type": "Thing", name: kw })),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".takeaways-speakable"],
        },
        inLanguage: "en-US",
        mainEntityOfPage: {
          "@type": "WebPage",
          "@id": `https://debajyotidutta.com/blog/${post.slug}/`,
        },
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        author: { "@id": "https://debajyotidutta.com/#person" },
        publisher: { "@id": "https://debajyotidutta.com/#person" },
        copyrightHolder: { "@id": "https://debajyotidutta.com/#person" },
        image: {
          "@type": "ImageObject",
          url: heroImage.absoluteUrl,
          width: heroImage.width,
          height: heroImage.height,
          caption: heroImage.alt,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: post.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://debajyotidutta.com/" },
          { "@type": "ListItem", position: 2, name: "Blog", item: "https://debajyotidutta.com/blog/" },
          {
            "@type": "ListItem",
            position: 3,
            name: post.seoTitle,
            item: `https://debajyotidutta.com/blog/${post.slug}/`,
          },
        ],
      },
    ],
  };

  return (
    <>
      <header className="page-hero">
        <div className="page-hero-glow" aria-hidden="true" />
        <div className="site-container" style={{ position: "relative", zIndex: 2 }}>
          <div className={styles.articleShell}>
            <nav className="breadcrumb-nav" aria-label="Breadcrumb">
              <ol className="breadcrumb-list">
                <li>
                  <Link href="/">Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog/">Blog</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <span className="breadcrumb-current" aria-current="page">
                    {post.seoTitle}
                  </span>
                </li>
              </ol>
            </nav>

            <div className={styles.cardMetaTop}>
              <span
                className={styles.catBadge}
                style={{ borderColor: `${post.accentColor}55` }}
              >
                {post.category}
              </span>
              <span className={styles.readMeta}>
                <span>
                  Published <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  Updated <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
                </span>
                <span aria-hidden="true">·</span>
                <span>{post.readingTimeMinutes} min read</span>
                <span aria-hidden="true">·</span>
                <span>{wordCount}+ words</span>
              </span>
            </div>

            <h1 className="page-hero-title" style={{ marginTop: "0.25rem" }}>
              {post.title}
            </h1>
            <p className="page-hero-desc">{post.excerpt}</p>
          </div>
        </div>
      </header>

      <article className="section-dark" style={{ paddingTop: "2.5rem" }}>
        <div className="site-container">
          <div className={styles.articleShell}>
            <figure className={styles.heroFigure}>
              <img
                src={heroImage.url}
                alt={heroImage.alt}
                width={heroImage.width}
                height={heroImage.height}
                decoding="async"
                fetchPriority="high"
                className={styles.heroImage}
              />
              <figcaption className={styles.heroCaption}>{heroImage.alt}</figcaption>
            </figure>

            <div className={`${styles.articleHeaderCard} takeaways-speakable`}>
              <h2 className={styles.takeawaysHeading}>Key Engineering Takeaways</h2>
              <ul className={styles.takeawaysList}>
                {post.takeaways.map((point) => (
                  <li key={point} className={styles.takeawayItem}>
                    <span style={{ color: "var(--accent)", fontWeight: 700 }} aria-hidden="true">
                      →
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <nav className={styles.tocCard} aria-label="Table of contents">
              <h2 className={styles.tocTitle}>In This Article</h2>
              <ol className={styles.tocList}>
                {post.sections.map((section) => (
                  <li key={section.id}>
                    <a href={`#${section.id}`} className={styles.tocLink}>
                      {section.heading}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#article-faq" className={styles.tocLink}>
                    Frequently Asked Questions
                  </a>
                </li>
              </ol>
            </nav>

            {post.sections.map((section) => (
              <section key={section.id} className={styles.articleSection} aria-labelledby={section.id}>
                <h2 id={section.id} className={styles.sectionHeading}>
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, pIdx) => (
                  <p key={pIdx} className={styles.paragraph}>
                    {para}
                  </p>
                ))}
                {section.bullets && (
                  <ul className={styles.articleBullets}>
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.code && (
                  <div className={styles.codeWrap}>
                    <div className={styles.codeHeader}>
                      <span className={styles.codeLang}>{section.code.language}</span>
                      <span>{section.code.caption}</span>
                    </div>
                    <pre className={styles.codePre}>
                      <code>{section.code.snippet}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}

            <section id="article-faq" className={styles.articleSection} aria-labelledby="article-faq-heading">
              <h2 id="article-faq-heading" className={styles.sectionHeading}>
                Frequently Asked Questions
              </h2>
              <div className="faq-list" style={{ margin: 0, maxWidth: "100%" }}>
                {post.faqs.map((faq) => (
                  <details key={faq.question} className="faq-item">
                    <summary className="faq-summary">{faq.question}</summary>
                    <p className="faq-answer">{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>

            <aside className={styles.authorBox} aria-label="About the author">
              <div className={styles.authorIdentity}>
                <img
                  src="/images/debajyoti-dutta-560.webp"
                  alt="Debajyoti Dutta — Senior Full Stack Developer and Cloud Engineer"
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  className={styles.authorAvatar}
                />
                <div>
                  <p className={styles.authorName}>
                    Written by{" "}
                    <Link href="/about/" rel="author">
                      Debajyoti Dutta
                    </Link>
                  </p>
                  <p className={styles.authorBio}>
                    Senior Full Stack Developer &amp; Cloud Engineer (5+ years · MERN/PERN · React Native · AWS/GCP/Azure AZ-400).
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", flexShrink: 0 }}>
                <Link href={post.relatedPage.href} className="btn-pill-accent">
                  {post.relatedPage.label}
                </Link>
                <Link href="/about/" className="btn-pill-ghost">
                  About Author
                </Link>
              </div>
            </aside>

            <section className={styles.relatedSection} aria-labelledby="related-articles-heading">
              <h2 id="related-articles-heading" className={styles.tocTitle}>
                Related Engineering Deep Dives
              </h2>
              <div className={styles.relatedGrid}>
                {relatedPosts.map((rel) => (
                  <Link key={rel.slug} href={`/blog/${rel.slug}/`} className={styles.pagerCard}>
                    <span className={styles.pagerDir}>
                      {rel.category} · {rel.readingTimeMinutes} min read
                    </span>
                    <p className={styles.pagerTitle}>{rel.title}</p>
                  </Link>
                ))}
              </div>
            </section>

            <nav className={styles.pagerGrid} aria-label="Article navigation">
              {prevPost ? (
                <Link href={`/blog/${prevPost.slug}/`} className={styles.pagerCard}>
                  <span className={styles.pagerDir}>← Previous Article · {prevPost.category}</span>
                  <p className={styles.pagerTitle}>{prevPost.title}</p>
                </Link>
              ) : (
                <Link href="/blog/" className={styles.pagerCard}>
                  <span className={styles.pagerDir}>← All Articles</span>
                  <p className={styles.pagerTitle}>Browse Full Stack Engineering Blog</p>
                </Link>
              )}

              {nextPost ? (
                <Link href={`/blog/${nextPost.slug}/`} className={styles.pagerCard}>
                  <span className={styles.pagerDir}>Next Article · {nextPost.category} →</span>
                  <p className={styles.pagerTitle}>{nextPost.title}</p>
                </Link>
              ) : (
                <Link href="/contact/" className={styles.pagerCard}>
                  <span className={styles.pagerDir}>Get In Touch →</span>
                  <p className={styles.pagerTitle}>Discuss Engineering Roles or Architecture</p>
                </Link>
              )}
            </nav>
          </div>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
