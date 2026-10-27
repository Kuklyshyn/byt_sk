export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  updatedAt?: string;
  tags: string[];
  featuredImage?: string;
  /** Content language, defaults to Slovak */
  lang?: "sk" | "uk" | "ru";
  seo: BlogPostSEO;
  status: "published" | "draft";
}

export interface BlogPostSEO {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
}

export interface BlogPostFilters {
  tag?: string;
  status?: "published" | "draft";
  author?: string;
}

export interface BlogPostSearchOptions {
  query?: string;
  filters?: BlogPostFilters;
  limit?: number;
  offset?: number;
}
