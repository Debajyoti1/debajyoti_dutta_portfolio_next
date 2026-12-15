import type { Metadata } from "next";
import { buildPageMetadata, buildWebPageImageJsonLd } from "@/lib/seo";
import PageHero from "@/components/Layout/PageHero";
import About from "@/components/About/About";
import Skills from "@/components/Skills/Skills";
import Education from "@/components/Education/Education";
import Certifications from "@/components/Certifications/Certifications";
import RelatedGuides from "@/components/Layout/RelatedGuides";
import { portfolioData } from "@/data/data";

export const metadata: Metadata = buildPageMetadata({
  title: "About, Full Stack Skills & Azure Certs",
  description:
    "Debajyoti Dutta — Senior Full Stack Engineer (5+ yrs) in Bangalore. MERN/PERN, React Native, Python, Rust, Docker, AWS, GCP & 3x Azure certified.",
  path: "/about/",
  type: "profile",
  keywords: [
    "Debajyoti Dutta",
    "debajyotidutta.com",
    "Debajyoti Dutta biography",
    "Senior Full Stack Developer Bangalore",
    "MERN Stack Developer skills",
    "Azure AZ-400 certified engineer",
    "React Native Node.js expert",
    "Docker DevOps engineer",
  ],
  imageAlt:
    "Debajyoti Dutta — Senior Full Stack Developer & Cloud Engineer Biography, Skills & 3x Azure Certifications",
});

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://debajyotidutta.com/about/#webpage",
        url: "https://debajyotidutta.com/about/",
        name: "About Debajyoti Dutta — Full Stack Skills, Education & Verified Credentials",
        description:
          "Engineering background, 9 core expertise domains, B.Tech CSE foundation, and 3x Microsoft Azure certifications of Debajyoti Dutta.",
        dateModified: "2026-12-15T00:00:00Z",
        inLanguage: "en-US",
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        mainEntity: { "@id": "https://debajyotidutta.com/#person" },
        primaryImageOfPage: buildWebPageImageJsonLd(
          "Debajyoti Dutta — Senior Full Stack Developer & Cloud Engineer Biography, Skills & Azure Certifications"
        ),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".page-hero-desc"],
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://debajyotidutta.com/" },
          { "@type": "ListItem", position: 2, name: "About", item: "https://debajyotidutta.com/about/" },
        ],
      },
    ],
  };

  return (
    <>
      <PageHero
        kicker="About &amp; Credentials"
        titleLead="Debajyoti Dutta —"
        titleAccent="Full Stack Engineer."
        description="Senior Full Stack Developer & Cloud/DevOps Engineer in Bangalore with 5+ years of experience shipping enterprise web, mobile, and distributed cloud platforms."
        currentPage="About"
        actions={[
          { label: "Download Resume (PDF) ↗", href: portfolioData.about.resumeUrl, external: true, variant: "accent" },
          { label: "Explore Enterprise Impact", href: "/impact/", variant: "primary" },
          { label: "Browse All Links", href: "/links/", variant: "ghost" },
        ]}
      />

      <About
        description={portfolioData.about.description}
        descriptionSecondary={portfolioData.about.descriptionSecondary}
        image={portfolioData.about.image}
        highlights={portfolioData.about.highlights}
        priority
      />

      <Skills
        expertise={portfolioData.expertise}
        skills={portfolioData.skills}
        subjectProficiencies={portfolioData.subjectProficiencies}
      />

      <Education education={portfolioData.education} />

      <Certifications showLinksDirectory={false} />

      <section className="section-alt below-fold-section" aria-labelledby="principles-heading">
        <div className="site-container">
          <div className="section-header-center">
            <span className="section-kicker">How I Build Software</span>
            <h2 id="principles-heading" className="section-title">
              Engineering <span className="gradient-text">Principles &amp; Architecture</span>
            </h2>
            <p className="section-subtitle">
              Practical habits refined across 5+ years delivering multi-tenant SaaS products, mobile apps, and cloud APIs.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: "1.25rem",
            }}
          >
            <article className="ref-card">
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <h3 style={{ fontFamily: "var(--font-heading)", color: "#fff", fontSize: "1.12rem", marginBottom: "0.55rem" }}>
                Measure Bottlenecks Before Scaling Hardware
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Before provisioning bigger cloud instances, I inspect query execution plans, eliminate N+1 loops, enforce narrow projections, and layer targeted caching — repeatedly cutting p95 latency by ~50% while lowering AWS and GCP spend by 18–25%.
              </p>
            </article>

            <article className="ref-card">
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <h3 style={{ fontFamily: "var(--font-heading)", color: "#fff", fontSize: "1.12rem", marginBottom: "0.55rem" }}>
                Bridge Product Engineering &amp; DevOps Ownership
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Having earned Microsoft Azure AZ-400 (DevOps Engineer Expert) and AZ-204 credentials alongside daily full-stack delivery, I design APIs alongside their Dockerfiles, Nginx reverse-proxy routes, RBAC boundaries, and CI/CD rollbacks from day one.
              </p>
            </article>

            <article className="ref-card">
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <h3 style={{ fontFamily: "var(--font-heading)", color: "#fff", fontSize: "1.12rem", marginBottom: "0.55rem" }}>
                Maintainable Full-Stack Type Safety
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Across React, Next.js, React Native, and Node.js/Express codebases, clean domain boundaries, strict TypeScript contracts, and peer code reviews (50+ PR reviews lowering defects by ~20%) keep release cadence fast as teams scale.
              </p>
            </article>
          </div>
        </div>
      </section>

      <RelatedGuides
        heading="Engineering Philosophy & Deep Dives"
        slugs={[
          "redux-toolkit-state-management-production-guide",
          "react-performance-rendering-optimization",
          "chrome-vs-ladybird-browser-architecture-comparison",
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
