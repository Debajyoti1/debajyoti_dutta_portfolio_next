import dynamic from "next/dynamic";
import Hero from "@/components/Hero/Hero";
import About from "@/components/About/About";
import Impact from "@/components/Impact/Impact";
import Skills from "@/components/Skills/Skills";
import Experience from "@/components/Experience/Experience";
import Education from "@/components/Education/Education";
import Projects from "@/components/Projects/Projects";
import { portfolioData } from "@/data/data";
import { getAllBlogSummaries, getFeaturedBlogSummaries } from "@/lib/blogs";

const ArchitectureSandbox = dynamic(() => import("@/components/Sandbox/ArchitectureSandbox"), { ssr: true });
const BlogSection = dynamic(() => import("@/components/Blog/BlogSection"), { ssr: true });
const Certifications = dynamic(() => import("@/components/Certifications/Certifications"), { ssr: true });
const Contact = dynamic(() => import("@/components/Contact/Contact"), { ssr: true });

export default function Home() {
  const featuredBlogs = getFeaturedBlogSummaries(6);
  const totalBlogs = getAllBlogSummaries().length;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": "https://debajyotidutta.com/#profilepage",
        url: "https://debajyotidutta.com/",
        name: "Debajyoti Dutta — Senior Full Stack & Cloud Engineer",
        dateCreated: "2024-01-01T00:00:00Z",
        dateModified: "2026-12-15T00:00:00Z",
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        mainEntity: { "@id": "https://debajyotidutta.com/#person" },
        about: { "@id": "https://debajyotidutta.com/#person" },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://debajyotidutta.com/images/og-debajyoti-dutta.webp",
          width: 1200,
          height: 630,
          caption: "Debajyoti Dutta — Senior Full Stack & Cloud Engineer Portfolio Card (debajyotidutta.com)",
        },
        inLanguage: "en-US",
      },
      {
        "@type": "ItemList",
        "@id": "https://debajyotidutta.com/#achievements",
        name: "Debajyoti Dutta — Key Engineering Achievements",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Reduced API latency by ~50% through caching strategies and database indexing" },
          { "@type": "ListItem", position: 2, name: "Led end-to-end OTT streaming platform serving 20K–50K users with ~30% less buffering" },
          { "@type": "ListItem", position: 3, name: "Engineered prescription order routing handling ~5M orders for 20K+ daily users" },
          { "@type": "ListItem", position: 4, name: "Achieved 99.9% notification delivery reliability using AWS SES and SNS retry workflows" },
          { "@type": "ListItem", position: 5, name: "3x Microsoft Azure Certified (AZ-400 Expert, AZ-204 Associate, AZ-900)" },
        ],
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://debajyotidutta.com/" },
        ],
      },
    ],
  };

  return (
    <>
      <Hero
        availability={portfolioData.about.availability}
        headlineLead={portfolioData.about.headlineLead}
        headlineAccent={portfolioData.about.headlineAccent}
        headlineTail={portfolioData.about.headlineTail}
        summary={portfolioData.about.heroSummary}
        resumeUrl={portfolioData.about.resumeUrl}
      />

      <About
        description={portfolioData.about.description}
        descriptionSecondary={portfolioData.about.descriptionSecondary}
        image={portfolioData.about.image}
        highlights={portfolioData.about.highlights}
      />

      <Impact
        metrics={portfolioData.metrics}
        caseStudies={portfolioData.caseStudies}
      />

      <ArchitectureSandbox />

      <Skills
        expertise={portfolioData.expertise}
        skills={portfolioData.skills}
        subjectProficiencies={portfolioData.subjectProficiencies}
      />

      <Experience experience={portfolioData.experience} />

      <Education education={portfolioData.education} />

      <Projects projects={portfolioData.projects} />

      <BlogSection posts={featuredBlogs} totalCount={totalBlogs} showViewAllCta />

      <Certifications />

      <Contact
        address={portfolioData.contact.address}
        availabilityNote={portfolioData.contact.availabilityNote}
        email={portfolioData.contact.email}
        phone={portfolioData.contact.phone}
        socials={portfolioData.contact.socials}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
