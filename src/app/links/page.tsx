import type { Metadata } from "next";
import { buildPageMetadata, buildWebPageImageJsonLd } from "@/lib/seo";
import PageHero from "@/components/Layout/PageHero";
import Certifications from "@/components/Certifications/Certifications";
import RelatedGuides from "@/components/Layout/RelatedGuides";
import { portfolioData } from "@/data/data";

export const metadata: Metadata = buildPageMetadata({
  title: "Verified Links, Profiles & Azure Certs",
  description:
    "All verified links for Debajyoti Dutta: live apps, Microsoft Azure certs (AZ-400/204/900), LeetCode, HackerRank 5★, CodeChef 3★, GitHub & resume.",
  path: "/links/",
  keywords: [
    "Debajyoti Dutta",
    "Debajyoti Dutta links",
    "Azure AZ-400 certificate verify",
    "Debajyoti Dutta GitHub LeetCode",
    "Debajyoti Dutta Stack Overflow Gravatar",
    "Debajyoti Dutta MERN resume PDF",
  ],
  imageAlt:
    "Debajyoti Dutta — Verified Links, Microsoft Azure AZ-400/204/900 Credentials, GitHub & Resume PDF",
});

export default function LinksPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://debajyotidutta.com/links/#webpage",
        url: "https://debajyotidutta.com/links/",
        name: "All Verified Links, Profiles & Azure Certifications — Debajyoti Dutta",
        description:
          "Directory of Debajyoti Dutta's verified Microsoft certifications, deployed apps, GitHub repositories, coding profiles, and official resume.",
        dateModified: "2026-12-15T00:00:00Z",
        inLanguage: "en-US",
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        mainEntity: { "@id": "https://debajyotidutta.com/#person" },
        primaryImageOfPage: buildWebPageImageJsonLd(
          "Debajyoti Dutta — Verified Engineering Links, GitHub, Azure Certs & Official Resume"
        ),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".page-hero-desc"],
        },
      },
      {
        "@type": "ItemList",
        name: "Verified External Links & Credentials",
        numberOfItems: portfolioData.allLinks.length,
        itemListElement: portfolioData.allLinks.map((lnk, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: lnk.label,
          url: lnk.url.startsWith("/") ? `https://debajyotidutta.com${lnk.url}` : lnk.url,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://debajyotidutta.com/" },
          { "@type": "ListItem", position: 2, name: "Links", item: "https://debajyotidutta.com/links/" },
        ],
      },
    ],
  };

  return (
    <>
      <PageHero
        kicker="Complete Directory"
        titleLead="All Links &"
        titleAccent="Verified Credentials."
        description="Direct access to every live application, GitHub repository, Microsoft Azure credential, competitive programming profile, and Debajyoti Dutta's official MERN resume."
        currentPage="Links"
        actions={[
          { label: "Download Resume (PDF) ↗", href: portfolioData.about.resumeUrl, external: true, variant: "accent" },
          { label: "GitHub Profile ↗", href: portfolioData.contact.socials.github, external: true, variant: "primary" },
          { label: "Contact Me", href: "/contact/", variant: "ghost" },
        ]}
      />

      <Certifications />

      <section className="section-dark below-fold-section" aria-labelledby="links-guide-heading">
        <div className="site-container">
          <div className="section-header-center">
            <span className="section-kicker">Directory Guide</span>
            <h2 id="links-guide-heading" className="section-title">
              Where to Start <span className="gradient-text">For Your Review</span>
            </h2>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "1.25rem",
            }}
          >
            <article className="ref-card">
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <h3 style={{ fontFamily: "var(--font-heading)", color: "#fff", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                For Engineering Recruiters
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Download the verified MERN/Full Stack PDF resume, verify Microsoft Azure AZ-400, AZ-204, and AZ-900 credentials on Microsoft Learn, and review career roles cleanly on LinkedIn.
              </p>
            </article>

            <article className="ref-card">
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <h3 style={{ fontFamily: "var(--font-heading)", color: "#fff", fontSize: "1.1rem", marginBottom: "0.5rem" }}>
                For Staff &amp; Technical Reviewers
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Inspect source repositories on GitHub (60+ repos covering Actix Rust, Fastify, FastAPI, Express, and React), competitive programming profiles (500+ LeetCode problems, 5★ HackerRank), and live Dockerized subdomains.
              </p>
            </article>
          </div>
        </div>
      </section>

      <RelatedGuides
        heading="Featured Engineering Blog Guides"
        slugs={[
          "chrome-vs-ladybird-browser-architecture-comparison",
          "why-nginx-is-faster-than-apache",
          "nextjs-app-router-seo-static-export-architecture",
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
