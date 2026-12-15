import type { Metadata } from "next";

const SITE_URL = "https://debajyotidutta.com";
const OG_IMAGE = `${SITE_URL}/images/og-debajyoti-dutta.webp`;

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  type?: "website" | "profile" | "article";
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
  tags?: string[];
  imageUrl?: string;
  imageAlt?: string;
  imageWidth?: number;
  imageHeight?: number;
}

export function buildWebPageImageJsonLd(caption: string) {
  return {
    "@type": "ImageObject",
    url: OG_IMAGE,
    width: 1200,
    height: 630,
    caption,
  };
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
  imageUrl,
  imageAlt,
  imageWidth = 1200,
  imageHeight = 630,
}: PageSeoOptions): Metadata {
  const canonicalUrl = `${SITE_URL}${path}`;
  const fullTitle = `${title} | Debajyoti Dutta`;
  const resolvedImage = imageUrl
    ? imageUrl.startsWith("http")
      ? imageUrl
      : `${SITE_URL}${imageUrl}`
    : OG_IMAGE;
  const resolvedAlt =
    imageAlt ?? "Debajyoti Dutta — Senior Full Stack Developer & Cloud Engineer (debajyotidutta.com)";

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
      siteName: "Debajyoti Dutta",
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
          url: resolvedImage,
          alt: resolvedAlt,
          width: imageWidth,
          height: imageHeight,
          type: "image/webp",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [
        {
          url: resolvedImage,
          alt: resolvedAlt,
        },
      ],
    },
  };
}
