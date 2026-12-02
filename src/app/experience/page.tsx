import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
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
    "Debajyoti Dutta experience",
    "Senior Full Stack Developer Kibbcom",
    "DJ Interactive Labs software engineer",
    "Cognizant programmer analyst trainee",
    "B.Tech CSE engineering resume",
  ],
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
        mainEntityOfPage: "https://debajyotidutta.com/experience/",
        name: "5+ Years Experience & B.Tech Education — Debajyoti Dutta",
        description:
          "Career timeline across Kibbcom India Pvt. Ltd., DJ Interactive Labs, and Cognizant plus B.Tech Computer Science & Engineering.",
        dateModified: "2026-12-02",
        inLanguage: "en-US",
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        mainEntity: { "@id": "https://debajyotidutta.com/#person" },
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
        description="From Application Development Intern at Cognizant to Senior Full Stack Developer at Kibbcom India Pvt. Ltd. — leading teams, reducing latency by ~50%, and shipping cloud-native products."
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

      <RelatedGuides
        heading="Backend Lessons From Experience"
        slugs={[
          "express-production-architecture-rbac-security",
          "express-nodejs-single-process-event-loop-choking",
          "nodejs-api-latency-caching-event-loop",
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
