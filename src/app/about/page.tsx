import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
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
    "Debajyoti Dutta biography",
    "Senior Full Stack Developer Bangalore",
    "MERN Stack Developer skills",
    "Azure AZ-400 certified engineer",
    "React Native Node.js expert",
  ],
});

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://debajyotidutta.com/about/#webpage",
        url: "https://debajyotidutta.com/about/",
        mainEntityOfPage: "https://debajyotidutta.com/about/",
        name: "About Debajyoti Dutta — Full Stack Skills, Education & Verified Credentials",
        description:
          "Engineering background, 9 core expertise domains, B.Tech CSE foundation, and 3x Microsoft Azure certifications of Debajyoti Dutta.",
        dateModified: "2026-12-02",
        inLanguage: "en-US",
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        mainEntity: { "@id": "https://debajyotidutta.com/#person" },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://debajyotidutta.com/images/debajyoti-dutta.webp",
          width: 960,
          height: 1050,
        },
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
        titleLead="Engineer Behind"
        titleAccent="Scalable Systems."
        description="Senior Full Stack Developer & Cloud/DevOps Engineer with 5+ years of hands-on experience shipping enterprise web, mobile, and distributed cloud platforms."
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

      <RelatedGuides
        heading="Engineering Philosophy & Deep Dives"
        slugs={[
          "react-performance-rendering-optimization",
          "nextjs-app-router-seo-static-export-architecture",
          "why-rust-competes-with-cpp-linux-kernel",
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
