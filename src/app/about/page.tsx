import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import PageHero from "@/components/Layout/PageHero";
import About from "@/components/About/About";
import Skills from "@/components/Skills/Skills";
import Education from "@/components/Education/Education";
import Certifications from "@/components/Certifications/Certifications";
import { portfolioData } from "@/data/data";

export const metadata: Metadata = buildPageMetadata({
  title: "About, Skills & Credentials",
  description:
    "Debajyoti Dutta — Senior Full Stack Engineer (5+ yrs) in Bangalore. MERN/PERN, React Native, Python, Rust, Docker, AWS, GCP & 3x Azure certified.",
  path: "/about/",
  type: "profile",
});

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://debajyotidutta.com/about/#webpage",
        url: "https://debajyotidutta.com/about/",
        name: "About Debajyoti Dutta — Skills, Education & Verified Credentials",
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        mainEntity: { "@id": "https://debajyotidutta.com/#person" },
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

      <Certifications />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
