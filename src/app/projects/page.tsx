import type { Metadata } from "next";
import { buildPageMetadata, buildWebPageImageJsonLd } from "@/lib/seo";
import PageHero from "@/components/Layout/PageHero";
import Projects from "@/components/Projects/Projects";
import Certifications from "@/components/Certifications/Certifications";
import RelatedGuides from "@/components/Layout/RelatedGuides";
import { portfolioData } from "@/data/data";

export const metadata: Metadata = buildPageMetadata({
  title: "Full Stack Projects, Live Apps & GitHub",
  description:
    "Live Dockerized MERN & Python web apps, Resume AI microservices, Rust PortScanner, and multi-runtime API benchmarks built by Debajyoti Dutta.",
  path: "/projects/",
  keywords: [
    "Debajyoti Dutta",
    "Debajyoti Dutta projects",
    "Docker MERN projects",
    "Docker Compose health checks Nginx",
    "Rust PortScanner GitHub",
    "Fastify vs FastAPI Actix benchmark",
    "Resume AI microservices",
  ],
  imageAlt:
    "Debajyoti Dutta — Live Dockerized MERN & Python Apps, Rust PortScanner, Resume AI & Benchmarks",
});

export default function ProjectsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://debajyotidutta.com/projects/#webpage",
        url: "https://debajyotidutta.com/projects/",
        name: "Full Stack Projects & Live Apps — Debajyoti Dutta",
        description:
          "Dockerized production web apps, Resume AI microservices, Rust CLI utilities, and Fastify/FastAPI/Actix benchmarks by Debajyoti Dutta.",
        dateModified: "2026-12-15T00:00:00Z",
        inLanguage: "en-US",
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        author: { "@id": "https://debajyotidutta.com/#person" },
        primaryImageOfPage: buildWebPageImageJsonLd(
          "Debajyoti Dutta — Live Dockerized MERN & Python Apps, Rust Tools & Microservices"
        ),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".page-hero-desc"],
        },
      },
      {
        "@type": "ItemList",
        name: "Software Projects & Live Applications",
        numberOfItems: portfolioData.projects.length,
        itemListElement: portfolioData.projects.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: p.title,
            description: p.description,
            keywords: p.tags.join(", "),
            runtimePlatform: p.category,
            codeRepository: p.links.find((l) => l.kind === "github")?.url ?? p.links[0]?.url,
            url: p.links.find((l) => l.kind === "live")?.url ?? p.links[0]?.url,
            author: { "@id": "https://debajyotidutta.com/#person" },
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://debajyotidutta.com/" },
          { "@type": "ListItem", position: 2, name: "Projects", item: "https://debajyotidutta.com/projects/" },
        ],
      },
    ],
  };

  return (
    <>
      <PageHero
        kicker="Live Apps &amp; Open Source"
        titleLead="Full Stack Builds &"
        titleAccent="GitHub Repos."
        description="Self-hosted Dockerized applications, microservice platforms, multi-threaded Rust tooling, and multi-runtime backend benchmarks built by Debajyoti Dutta."
        currentPage="Projects"
        actions={[
          { label: "Live File Sharing App ↗", href: "https://file.debajyotidutta.com/", external: true, variant: "accent" },
          { label: "GitHub (60+ Repos) ↗", href: "https://github.com/Debajyoti1", external: true, variant: "primary" },
          { label: "Enterprise Case Studies", href: "/impact/", variant: "ghost" },
        ]}
      />

      <Projects projects={portfolioData.projects} />

      <Certifications showLinksDirectory={false} />

      <section className="section-dark below-fold-section" aria-labelledby="proj-arch-heading">
        <div className="site-container">
          <div className="section-header-center">
            <span className="section-kicker">Architecture Notes</span>
            <h2 id="proj-arch-heading" className="section-title">
              How These Open-Source <span className="gradient-text">Systems Are Built</span>
            </h2>
            <p className="section-subtitle">
              Design decisions behind the live subdomains, multi-service repositories, and cross-runtime benchmarks above.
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
                Multi-Container Docker + Nginx Routing
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Production subdomains (file., fileudbe., ht., url.) run containerized React/Node/Flask services behind an Nginx reverse proxy terminating HTTPS and forwarding client IP headers cleanly across isolated services.
              </p>
            </article>

            <article className="ref-card">
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <h3 style={{ fontFamily: "var(--font-heading)", color: "#fff", fontSize: "1.12rem", marginBottom: "0.55rem" }}>
                Decoupled Queue Workers (Resume AI)
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                Rather than choking the main API thread with document parsing and LLM calls, Resume AI separates frontend, API gateway, and background worker repos so HTTP responses stay fast under concurrent uploads.
              </p>
            </article>

            <article className="ref-card">
              <div className="ref-card-accent-bar" aria-hidden="true" />
              <h3 style={{ fontFamily: "var(--font-heading)", color: "#fff", fontSize: "1.12rem", marginBottom: "0.55rem" }}>
                Cross-Runtime Benchmark Discipline
              </h3>
              <p style={{ color: "var(--text-muted)", fontSize: "0.9rem", lineHeight: 1.65 }}>
                The Rust Actix, Node Fastify, Express, and Python FastAPI benchmark repositories isolate identical HTTP contracts inside reproducible Docker builds so latency and memory comparisons rest on real measurements.
              </p>
            </article>
          </div>
        </div>
      </section>

      <RelatedGuides
        heading="Guides Behind These Builds"
        slugs={[
          "configure-docker-log-rotation-production",
          "exploring-benefits-containerization-docker-full-stack-developers",
          "python-vs-nodejs-performance-benchmark-comparison",
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
