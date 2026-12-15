import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata, buildWebPageImageJsonLd } from "@/lib/seo";
import PageHero from "@/components/Layout/PageHero";
import Impact from "@/components/Impact/Impact";
import ArchitectureSandbox from "@/components/Sandbox/ArchitectureSandbox";
import RelatedGuides from "@/components/Layout/RelatedGuides";
import { portfolioData } from "@/data/data";

export const metadata: Metadata = buildPageMetadata({
  title: "Enterprise Impact & Latency Case Studies",
  description:
    "Production engineering results: ~50% lower API latency, 20K–50K user OTT streaming with MUX & BigQuery, ~5M order routing & 99.9% AWS SES/SNS delivery.",
  path: "/impact/",
  keywords: [
    "Debajyoti Dutta",
    "Debajyoti Dutta case studies",
    "reduce API latency Node.js",
    "OTT streaming architecture BigQuery MUX",
    "enterprise MERN PERN case study",
    "AWS SES SNS notification reliability",
    "high concurrency backend scaling",
  ],
  imageAlt:
    "Debajyoti Dutta — Enterprise Case Studies: ~50% Lower API Latency, 50K+ OTT Users & ~5M Order Routing",
});

const PLAYBOOKS = [
  {
    kicker: "Latency & Caching",
    title: "~50% Faster API Responses",
    text: "Introduced multi-layer response caching, trimmed over-fetching payloads, and added targeted DB indexes (+35% query speed) on high-traffic Node.js/Express endpoints.",
  },
  {
    kicker: "Streaming & BigQuery",
    title: "~30% Less Video Buffering",
    text: "Integrated MUX adaptive bitrate streaming and real-time BigQuery analytics (-50% reporting latency) with CleverTap engagement hooks for 20K–50K OTT users.",
  },
  {
    kicker: "Reliability & Queues",
    title: "99.9% Delivery · ~5M Orders",
    text: "Wired AWS SES/SNS retry pipelines and decoupled legacy-bridging middleware queues (+50% throughput, -45% processing lag) for enterprise healthcare workflows.",
  },
  {
    kicker: "Cloud Cost Governance",
    title: "18–25% Lower Cloud Spend",
    text: "Eliminated redundant API calls, right-sized GCP/AWS workloads, and optimized container builds with Docker to reduce infrastructure bills without sacrificing SLA.",
  },
];

export default function ImpactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://debajyotidutta.com/impact/#webpage",
        url: "https://debajyotidutta.com/impact/",
        name: "Enterprise Impact & Case Studies — Debajyoti Dutta",
        description:
          "Production backend optimization case studies achieving ~50% lower API latency, 20K–50K streaming concurrency, and ~5M routed orders.",
        dateModified: "2026-12-15T00:00:00Z",
        inLanguage: "en-US",
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        about: { "@id": "https://debajyotidutta.com/#person" },
        primaryImageOfPage: buildWebPageImageJsonLd(
          "Debajyoti Dutta — Enterprise Case Studies: ~50% Lower API Latency & 50K+ Live Streaming Scale"
        ),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".page-hero-desc"],
        },
      },
      {
        "@type": "ItemList",
        name: "Production Case Studies",
        numberOfItems: portfolioData.caseStudies.length,
        itemListElement: portfolioData.caseStudies.map((cs, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: `${cs.title} (${cs.subtitle})`,
          description: cs.result,
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://debajyotidutta.com/" },
          { "@type": "ListItem", position: 2, name: "Impact", item: "https://debajyotidutta.com/impact/" },
        ],
      },
    ],
  };

  return (
    <>
      <PageHero
        kicker="Production Case Studies"
        titleLead="Measurable"
        titleAccent="Engineering Impact."
        description="Real-world architectural optimizations across HRMS, OTT streaming, healthcare routing, and cloud deployments — plus an interactive backend failover simulator."
        currentPage="Impact"
        actions={[
          { label: "Try Architecture Sandbox ↓", href: "#sandbox", variant: "accent" },
          { label: "View Live Projects", href: "/projects/", variant: "primary" },
          { label: "Career Experience", href: "/experience/", variant: "ghost" },
        ]}
      />

      <Impact metrics={portfolioData.metrics} caseStudies={portfolioData.caseStudies} />

      <section className="section-dark" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
        <div className="site-container">
          <div className="section-header-center fade-up">
            <span className="section-kicker">Optimization Playbooks</span>
            <h2 className="section-title">
              How Those Metrics Were <span className="gradient-text">Achieved</span>
            </h2>
          </div>

          <div
            className="fade-up"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "1.25rem",
            }}
          >
            {PLAYBOOKS.map((pb) => (
              <article key={pb.title} className="ref-card">
                <div className="ref-card-accent-bar" aria-hidden="true" />
                <span className="section-kicker" style={{ fontSize: "0.7rem" }}>
                  {pb.kicker}
                </span>
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.18rem",
                    fontWeight: 700,
                    color: "#fff",
                    margin: "0.5rem 0 0.65rem",
                  }}
                >
                  {pb.title}
                </h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: 1.65 }}>
                  {pb.text}
                </p>
              </article>
            ))}
          </div>

          <div style={{ textAlign: "center", marginTop: "2.25rem" }}>
            <Link href="/experience/" className="btn-pill-ghost">
              See Full Career Timeline →
            </Link>
          </div>
        </div>
      </section>

      <ArchitectureSandbox />

      <RelatedGuides
        heading="Deep Dives Behind These Metrics"
        slugs={[
          "10-proven-strategies-cut-nodejs-api-latency-50-percent-production",
          "nodejs-api-latency-caching-event-loop",
          "express-nodejs-single-process-event-loop-choking",
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
