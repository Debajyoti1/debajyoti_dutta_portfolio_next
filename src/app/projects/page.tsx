import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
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
    "Debajyoti Dutta projects",
    "Docker MERN projects",
    "Rust PortScanner GitHub",
    "Fastify vs FastAPI Actix benchmark",
    "Resume AI microservices",
  ],
});

export default function ProjectsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://debajyotidutta.com/projects/#webpage",
        url: "https://debajyotidutta.com/projects/",
        mainEntityOfPage: "https://debajyotidutta.com/projects/",
        name: "Full Stack Projects & Live Apps — Debajyoti Dutta",
        description:
          "Dockerized production web apps, Resume AI microservices, Rust CLI utilities, and Fastify/FastAPI/Actix benchmarks by Debajyoti Dutta.",
        dateModified: "2026-12-02",
        inLanguage: "en-US",
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        author: { "@id": "https://debajyotidutta.com/#person" },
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
        description="Self-hosted Dockerized applications, microservice platforms, multi-threaded Rust tooling, and multi-runtime backend benchmarks — linked to both live deployments and source code."
        currentPage="Projects"
        actions={[
          { label: "Live File Sharing App ↗", href: "https://file.debajyotidutta.com/", external: true, variant: "accent" },
          { label: "GitHub (60+ Repos) ↗", href: "https://github.com/Debajyoti1", external: true, variant: "primary" },
          { label: "Enterprise Case Studies", href: "/impact/", variant: "ghost" },
        ]}
      />

      <Projects projects={portfolioData.projects} />

      <Certifications showLinksDirectory={false} />

      <RelatedGuides
        heading="Guides Behind These Builds"
        slugs={[
          "python-vs-nodejs-performance-benchmark-comparison",
          "why-rust-competes-with-cpp-linux-kernel",
          "nginx-reverse-proxy-production-setup",
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
