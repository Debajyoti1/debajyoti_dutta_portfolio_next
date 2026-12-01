import type { Metadata } from "next";

const SITE_URL = "https://debajyotidutta.com";
const OG_IMAGE = `${SITE_URL}/images/debajyoti-dutta.webp`;

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "profile";
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
}: PageSeoOptions): Metadata {
  const canonicalUrl = `${SITE_URL}${path}`;
  const fullTitle = `${title} | Debajyoti Dutta`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: "Debajyoti Dutta Portfolio",
      locale: "en_US",
      type,
      images: [
        {
          url: OG_IMAGE,
          alt: "Debajyoti Dutta — Senior Full Stack Developer & Cloud Engineer",
          width: 960,
          height: 1050,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
  };
}
