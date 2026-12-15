import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata, buildWebPageImageJsonLd } from "@/lib/seo";
import PageHero from "@/components/Layout/PageHero";
import Experience from "@/components/Experience/Experience";
import Education from "@/components/Education/Education";
import RelatedGuides from "@/components/Layout/RelatedGuides";
import { portfolioData } from "@/data/data";

export const metadata: Metadata = buildPageMetadata({
  title: "5+ Years Experience & B.Tech Education",
  description:
    "5+ years software engineering timeline across Kibbcom India (Bangalore), DJ Interactive Labs (Pune) & Cognizant (Kolkata), plus B.Tech CSE.",
  path: "/experience/",
  type: "profile",
  keywords: [
    "Debajyoti Dutta",
    "Debajyoti Dutta experience",
    "Senior Full Stack Developer Kibbcom Bangalore",
    "DJ Interactive Labs software engineer",
    "Cognizant programmer analyst trainee",
    "AWS GCP Azure DevOps engineer",
    "B.Tech CSE engineering resume",
  ],
  imageAlt:
    "Debajyoti Dutta — 5+ Years Software Engineering Experience at Kibbcom India, DJ Interactive Labs & Cognizant",
});

const LEADERSHIP_MILESTONES = [
  { value: "3 Devs", label: "Team Supervised (+25% Velocity)" },
  { value: "50+", label: "Peer Code Reviews (-20% Defects)" },
  { value: "100+", label: "Production Bugs Resolved" },
  { value: "8+", label: "Major Feature Releases Shipped" },
];

export default function ExperiencePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": "https://debajyotidutta.com/experience/#webpage",
        url: "https://debajyotidutta.com/experience/",
        name: "5+ Years Experience & B.Tech Education — Debajyoti Dutta",
        description:
          "Career timeline across Kibbcom India Pvt. Ltd., DJ Interactive Labs, and Cognizant plus B.Tech Computer Science & Engineering.",
        dateCreated: "2024-01-01T00:00:00Z",
        dateModified: "2026-12-15T00:00:00Z",
        inLanguage: "en-US",
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        mainEntity: { "@id": "https://debajyotidutta.com/#person" },
        primaryImageOfPage: buildWebPageImageJsonLd(
          "Debajyoti Dutta — 5+ Years Software Engineering Career Timeline & Education"
        ),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".page-hero-desc"],
        },
      },
      {
        "@type": "ItemList",
        name: "Career Roles",
        numberOfItems: portfolioData.experience.length,
        itemListElement: portfolioData.experience.map((exp, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${exp.role} at ${exp.company} (${exp.duration})`,
          description: exp.description,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://debajyotidutta.com/" },
          { "@type": "ListItem", position: 2, name: "Experience", item: "https://debajyotidutta.com/experience/" },
        ],
      },
    ],
  };

  return (
    <>
      <PageHero
        kicker="5+ Years Career Timeline"
        titleLead="Experience &"
        titleAccent="Academic Foundation."
        description="Debajyoti Dutta's career journey from Application Development Intern at Cognizant to Senior Full Stack Developer at Kibbcom India Pvt. Ltd. — reducing latency by ~50%."
        currentPage="Experience"
        actions={[
          { label: "Download Resume (PDF) ↗", href: portfolioData.about.resumeUrl, external: true, variant: "accent" },
          { label: "View Enterprise Impact", href: "/impact/", variant: "primary" },
          { label: "Explore Live Projects", href: "/projects/", variant: "ghost" },
        ]}
      />

      <section className="section-alt" style={{ paddingBottom: "1rem" }}>
        <div className="site-container">
          <div
            className="fade-up"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: "1rem",
            }}
          >
            {LEADERSHIP_MILESTONES.map((m) => (
              <div
                key={m.label}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border)",
                  borderRadius: "1rem",
                  padding: "1.35rem",
                  textAlign: "center",
                }}
              >
                <p
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "2rem",
                    fontWeight: 800,
                    color: "var(--accent)",
                  }}
                >
                  {m.value}
                </p>
                <p style={{ fontSize: "0.84rem", color: "var(--text-muted)", marginTop: "0.2rem" }}>
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Experience experience={portfolioData.experience} />

      <Education education={portfolioData.education} />

      <section className="section-dark below-fold-section" aria-labelledby="leadership-heading">
        <div className="site-container">
          <div className="section-header-center">
            <span className="section-kicker">Team Impact</span>
            <h2 id="leadership-heading" className="section-title">
              Engineering Leadership &amp; <span className="gradient-text">Delivery Culture</span>
            </h2>
            <p className="section-subtitle">
              How architectural rigor, mentoring, and structured reviews raise quality across distributed teams.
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
                Mentorship &amp; Sprint Predictability (+25%)
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Supervised a 3-developer squad through weekly architecture breakdowns, unambiguous API contracts, and task decomposition — lifting sprint throughput by 25% while keeping onboarding smooth for junior engineers.
              </p>
            </article>

            <article className="ref-card">
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <h3 style={{ fontFamily: "var(--font-heading)", color: "#fff", fontSize: "1.12rem", marginBottom: "0.55rem" }}>
                Code Review Rigor (-20% Production Defects)
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Conducted 50+ structured peer code reviews focused on database index usage, async error boundaries, RBAC authorization leaks, and React re-render traps before changes ever reached staging.
              </p>
            </article>

            <article className="ref-card">
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <h3 style={{ fontFamily: "var(--font-heading)", color: "#fff", fontSize: "1.12rem", marginBottom: "0.55rem" }}>
                100+ Production Bugs &amp; Root-Cause Fixes
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Diagnosed race conditions, event-loop stalls, slow BigQuery ETL joins, and mobile RN WebView glitches end-to-end across frontend clients, API pods, and cloud telemetry logs.
              </p>
            </article>
          </div>
        </div>
      </section>

      <RelatedGuides
        heading="Backend Lessons From Experience"
        slugs={[
          "mastering-microservices-nodejs-express-docker-best-practices",
          "express-production-architecture-rbac-security",
          "express-nodejs-single-process-event-loop-choking",
        ]}
      />

      <section className="section-dark" style={{ paddingTop: "1rem", paddingBottom: "4rem" }}>
        <div className="site-container" style={{ textAlign: "center" }}>
          <Link href="/contact/" className="btn-pill-primary">
            Discuss a Role or Project →
          </Link>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
