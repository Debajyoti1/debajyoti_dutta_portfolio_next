import type { Metadata } from "next";
import { buildPageMetadata, buildWebPageImageJsonLd } from "@/lib/seo";
import PageHero from "@/components/Layout/PageHero";
import Contact from "@/components/Contact/Contact";
import RelatedGuides from "@/components/Layout/RelatedGuides";
import { portfolioData } from "@/data/data";

export const metadata: Metadata = buildPageMetadata({
  title: "Hire & Contact Full Stack Engineer",
  description:
    "Reach Debajyoti Dutta via LinkedIn, GitHub, email or phone in Bangalore. Open to Senior Full Stack, Tech Lead & Cloud/DevOps roles worldwide.",
  path: "/contact/",
  keywords: [
    "Debajyoti Dutta",
    "Contact Debajyoti Dutta",
    "Hire Senior Full Stack Developer Bangalore",
    "Debajyoti Dutta email LinkedIn",
    "MERN Stack Tech Lead Bangalore",
    "Remote Full Stack Engineer India",
  ],
  imageAlt:
    "Contact Debajyoti Dutta — Senior Full Stack Engineer & Cloud/DevOps Lead in Bangalore, India",
});

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ContactPage",
        "@id": "https://debajyotidutta.com/contact/#webpage",
        url: "https://debajyotidutta.com/contact/",
        name: "Hire & Contact Debajyoti Dutta",
        description:
          "Direct email, phone, LinkedIn, GitHub, and FAQ for Senior Full Stack Developer & Cloud Engineer roles.",
        dateModified: "2026-12-15T00:00:00Z",
        inLanguage: "en-US",
        isPartOf: { "@id": "https://debajyotidutta.com/#website" },
        mainEntity: { "@id": "https://debajyotidutta.com/#person" },
        primaryImageOfPage: buildWebPageImageJsonLd(
          "Contact Debajyoti Dutta — Senior Full Stack Developer & Cloud Engineer in Bangalore"
        ),
        speakable: {
          "@type": "SpeakableSpecification",
          cssSelector: ["h1", ".page-hero-desc"],
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: portfolioData.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://debajyotidutta.com/" },
          { "@type": "ListItem", position: 2, name: "Contact", item: "https://debajyotidutta.com/contact/" },
        ],
      },
    ],
  };

  return (
    <>
      <PageHero
        kicker="Direct Channels"
        titleLead="Let's Connect &"
        titleAccent="Build Together."
        description="Reach Debajyoti Dutta directly for Senior Full Stack Engineer, Tech Lead, and Cloud/DevOps roles in Bangalore, hybrid, or remote worldwide."
        currentPage="Contact"
        actions={[
          { label: "Message on LinkedIn ↗", href: portfolioData.contact.socials.linkedin, external: true, variant: "primary" },
          { label: "Email Directly", href: `mailto:${portfolioData.contact.email}`, variant: "accent" },
          { label: "Browse All Links", href: "/links/", variant: "ghost" },
        ]}
      />

      <Contact
        address={portfolioData.contact.address}
        availabilityNote={portfolioData.contact.availabilityNote}
        email={portfolioData.contact.email}
        phone={portfolioData.contact.phone}
        socials={portfolioData.contact.socials}
      />

      <section className="section-alt" aria-labelledby="faq-heading">
        <div className="site-container">
          <div className="section-header-center fade-up">
            <span className="section-kicker">Quick Answers</span>
            <h2 id="faq-heading" className="section-title">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="section-subtitle">
              Availability, core stack, production metrics, and fastest ways to get in touch.
            </p>
          </div>

          <div className="faq-list fade-up">
            {portfolioData.faqs.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary className="faq-summary">{faq.question}</summary>
                <p className="faq-answer">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <RelatedGuides
        heading="Explore Architecture & Technical Writing"
        slugs={[
          "express-nodejs-single-process-event-loop-choking",
          "nodejs-api-latency-caching-event-loop",
        ]}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  );
}
