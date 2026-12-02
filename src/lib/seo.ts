import type { Metadata } from "next";

const SITE_URL = "https://debajyotidutta.com";
const OG_IMAGE = `${SITE_URL}/images/debajyoti-dutta.webp`;

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "profile" | "article";
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
}

export function buildPageMetadata({
  title,
  description,
  path,
  type = "website",
  keywords,
  publishedTime,
  modifiedTime,
  tags,
}: PageSeoOptions): Metadata {
  const canonicalUrl = `${SITE_URL}${path}`;
  const fullTitle = `${title} | Debajyoti Dutta`;

  return {
    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: {
      canonical: canonicalUrl,
      types: {
        "application/rss+xml": `${SITE_URL}/feed.xml`,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: "Debajyoti Dutta Portfolio",
      locale: "en_US",
      type,
      ...(type === "article"
        ? {
            publishedTime,
            modifiedTime,
            authors: ["Debajyoti Dutta"],
            tags,
          }
        : {}),
      images: [
        {
          url: OG_IMAGE,
          alt: "Debajyoti Dutta — Senior Full Stack Developer & Cloud Engineer",
          width: 960,
          height: 1050,
          type: "image/webp",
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
