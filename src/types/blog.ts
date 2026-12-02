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
