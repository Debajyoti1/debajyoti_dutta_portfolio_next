export type BlogCategory = string;

export interface BlogSectionItem {
  id: string;
  heading: string;
  paragraphs: string[];
  code?: {
    language: string;
    caption: string;
    snippet: string;
  };
  bullets?: string[];
}

export interface BlogFaqItem {
  question: string;
  answer: string;
}

export interface BlogSummary {
  slug: string;
  category: BlogCategory;
  accentColor: string;
  title: string;
  seoTitle: string;
  excerpt: string;
  seoDescription: string;
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes: number;
  keywords: string[];
  featured?: boolean;
  image?: string;
  imageAlt?: string;
}

export interface BlogPost extends BlogSummary {
  takeaways: string[];
  sections: BlogSectionItem[];
  faqs: BlogFaqItem[];
  relatedPage: { label: string; href: string };
}

export interface BlogCategoryCount {
  category: string;
  count: number;
}

export function getBlogHeroImage(
  post: Pick<BlogSummary, "slug" | "title" | "image" | "imageAlt">
) {
  const url = post.image ?? `/images/blog/${post.slug}.webp`;
  const absoluteUrl = url.startsWith("http")
    ? url
    : `https://debajyotidutta.com${url}`;
  const alt =
    post.imageAlt ??
    `${post.title} — Technical architecture illustration by Debajyoti Dutta`;
  return {
    url,
    absoluteUrl,
    alt,
    width: 1200,
    height: 630,
  };
}
