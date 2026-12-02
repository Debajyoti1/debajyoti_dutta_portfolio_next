import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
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
    "Debajyoti Dutta links",
    "Azure AZ-400 certificate verify",
    "Debajyoti Dutta GitHub LeetCode",
    "Debajyoti Dutta MERN resume PDF",
  ],
});

export default function LinksPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": "https://debajyotidutta.com/links/#webpage",
        url: "https://debajyotidutta.com/links/",
        mainEntityOfPage: "https://debajyotidutta.com/links/",
        name: "All Verified Links, Profiles & Azure Certifications — Debajyoti Dutta",
        description:
          "Directory of Debajyoti Dutta's verified Microsoft certifications, deployed apps, GitHub repositories, coding profiles, and official resume.",
        dateModified: "2026-12-02",
        inLanguage: "en-US",
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        mainEntity: { "@id": "https://debajyotidutta.com/#person" },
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

      <RelatedGuides
        heading="Featured Engineering Blog Guides"
        slugs={[
          "why-nginx-is-faster-than-apache",
          "nextjs-app-router-seo-static-export-architecture",
          "react-performance-rendering-optimization",
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
