import type {
  BlogPost,
  BlogPostFilters,
  BlogPostSearchOptions,
} from "~/types/blog";
import { blogPosts } from "~/data/blog-posts";

export const useBlog = () => {
  /**
   * Get all blog posts
   */
  const getAllPosts = (): BlogPost[] => {
    return [...blogPosts];
  };

  /**
   * Get all published blog posts
   */
  const getPublishedPosts = (): BlogPost[] => {
    return blogPosts.filter((post) => post.status === "published");
  };

  /**
   * Get a blog post by its slug
   */
  const getPostBySlug = (slug: string): BlogPost | null => {
    const post = blogPosts.find((post) => post.slug === slug);
    return post || null;
  };

  /**
   * Get a blog post by its ID
   */
  const getPostById = (id: string): BlogPost | null => {
    const post = blogPosts.find((post) => post.id === id);
    return post || null;
  };

  /**
   * Get blog posts by tag
   */
  const getPostsByTag = (tag: string): BlogPost[] => {
    return blogPosts.filter((post) =>
      post.tags.some((postTag) =>
        postTag.toLowerCase().includes(tag.toLowerCase())
      )
    );
  };

  /**
   * Get recent blog posts
   */
  const getRecentPosts = (limit: number = 5): BlogPost[] => {
    return [...blogPosts]
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      )
      .slice(0, limit);
  };

  /**
   * Search blog posts by query
   */
  const searchPosts = (query: string): BlogPost[] => {
    if (!query.trim()) {
      return [];
    }

    const searchTerm = query.toLowerCase().trim();

    return blogPosts.filter((post) => {
      const titleMatch = post.title.toLowerCase().includes(searchTerm);
      const excerptMatch = post.excerpt.toLowerCase().includes(searchTerm);
      const contentMatch = post.content.toLowerCase().includes(searchTerm);
      const tagMatch = post.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm)
      );
      const authorMatch = post.author.toLowerCase().includes(searchTerm);

      return (
        titleMatch || excerptMatch || contentMatch || tagMatch || authorMatch
      );
    });
  };

  /**
   * Get filtered blog posts
   */
  const getFilteredPosts = (filters: BlogPostFilters): BlogPost[] => {
    let filteredPosts = [...blogPosts];

    if (filters.status) {
      filteredPosts = filteredPosts.filter(
        (post) => post.status === filters.status
      );
    }

    if (filters.tag) {
      filteredPosts = filteredPosts.filter((post) =>
        post.tags.some((tag) =>
          tag.toLowerCase().includes(filters.tag!.toLowerCase())
        )
      );
    }

    if (filters.author) {
      filteredPosts = filteredPosts.filter((post) =>
        post.author.toLowerCase().includes(filters.author!.toLowerCase())
      );
    }

    return filteredPosts;
  };

  /**
   * Advanced search with options
   */
  const searchPostsWithOptions = (
    options: BlogPostSearchOptions
  ): BlogPost[] => {
    let results = [...blogPosts];

    // Apply filters first
    if (options.filters) {
      results = getFilteredPosts(options.filters);
    }

    // Apply search query
    if (options.query) {
      const searchTerm = options.query.toLowerCase().trim();
      results = results.filter((post) => {
        const titleMatch = post.title.toLowerCase().includes(searchTerm);
        const excerptMatch = post.excerpt.toLowerCase().includes(searchTerm);
        const contentMatch = post.content.toLowerCase().includes(searchTerm);
        const tagMatch = post.tags.some((tag) =>
          tag.toLowerCase().includes(searchTerm)
        );
        const authorMatch = post.author.toLowerCase().includes(searchTerm);

        return (
          titleMatch || excerptMatch || contentMatch || tagMatch || authorMatch
        );
      });
    }

    // Sort by publication date (newest first)
    results.sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );

    // Apply pagination
    if (options.offset !== undefined || options.limit !== undefined) {
      const offset = options.offset || 0;
      const limit = options.limit || results.length;
      results = results.slice(offset, offset + limit);
    }

    return results;
  };

  /**
   * Get all unique tags from blog posts
   */
  const getAllTags = (): string[] => {
    const allTags = blogPosts.flatMap((post) => post.tags);
    return [...new Set(allTags)].sort();
  };

  /**
   * Get all unique authors from blog posts
   */
  const getAllAuthors = (): string[] => {
    const allAuthors = blogPosts.map((post) => post.author);
    return [...new Set(allAuthors)].sort();
  };

  /**
   * Get related posts based on tags
   */
  const getRelatedPosts = (
    currentPost: BlogPost,
    limit: number = 3
  ): BlogPost[] => {
    const langOf = (post: BlogPost) => post.lang || "sk";
    const published = blogPosts.filter(
      (post) =>
        post.id !== currentPost.id &&
        post.status === "published" &&
        langOf(post) === langOf(currentPost)
    );
    const score = (post: BlogPost) =>
      post.tags.filter((tag) => currentPost.tags.includes(tag)).length;

    // Same-language articles ranked by shared tags, then newest first.
    // Always filled up to `limit` so every article links to several others.
    return published
      .sort(
        (a, b) =>
          score(b) - score(a) ||
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      )
      .slice(0, limit);
  };

  /**
   * Validate blog post structure
   */
  const validatePost = (
    post: Partial<BlogPost>
  ): { isValid: boolean; errors: string[]; warnings: string[] } => {
    const errors: string[] = [];
    const warnings: string[] = [];

    // Required fields validation
    if (!post.id) errors.push("ID is required");
    if (!post.slug) errors.push("Slug is required");
    if (!post.title) errors.push("Title is required");
    if (!post.excerpt) errors.push("Excerpt is required");
    if (!post.content) errors.push("Content is required");
    if (!post.author) errors.push("Author is required");
    if (!post.publishedAt) errors.push("Published date is required");
    if (!post.tags || !Array.isArray(post.tags) || post.tags.length === 0) {
      errors.push("At least one tag is required");
    }
    if (!post.status || !["published", "draft"].includes(post.status)) {
      errors.push('Status must be either "published" or "draft"');
    }
    if (!post.seo) {
      errors.push("SEO object is required");
    }

    // Format validation
    if (post.slug && !/^[a-z0-9-]+$/.test(post.slug)) {
      errors.push(
        "Slug must contain only lowercase letters, numbers, and hyphens"
      );
    }

    // Date validation
    if (post.publishedAt && isNaN(Date.parse(post.publishedAt))) {
      errors.push("Published date must be a valid ISO date string");
    }

    if (post.updatedAt && isNaN(Date.parse(post.updatedAt))) {
      errors.push("Updated date must be a valid ISO date string");
    }

    // Content validation
    if (post.title && post.title.length > 200) {
      warnings.push("Title is longer than recommended 200 characters");
    }

    if (post.excerpt && post.excerpt.length > 300) {
      warnings.push("Excerpt is longer than recommended 300 characters");
    }

    if (post.content && post.content.length < 100) {
      warnings.push("Content is shorter than recommended 100 characters");
    }

    // SEO validation
    if (post.seo) {
      if (post.seo.metaTitle && post.seo.metaTitle.length > 60) {
        warnings.push("Meta title is longer than recommended 60 characters");
      }

      if (post.seo.metaDescription && post.seo.metaDescription.length > 160) {
        warnings.push(
          "Meta description is longer than recommended 160 characters"
        );
      }

      if (post.seo.keywords && post.seo.keywords.length > 10) {
        warnings.push("More than 10 keywords may not be effective for SEO");
      }
    }

    // Image validation
    if (post.featuredImage) {
      const validExtensions = [".jpg", ".jpeg", ".png", ".webp", ".gif"];
      const hasValidExtension = validExtensions.some((ext) =>
        post.featuredImage!.toLowerCase().endsWith(ext)
      );

      if (!hasValidExtension) {
        warnings.push(
          "Featured image should be in a common format (jpg, png, webp, gif)"
        );
      }
    }

    // Tag validation
    if (post.tags && post.tags.length > 0) {
      const invalidTags = post.tags.filter(
        (tag) => typeof tag !== "string" || tag.trim().length === 0
      );

      if (invalidTags.length > 0) {
        errors.push("All tags must be non-empty strings");
      }

      if (post.tags.length > 15) {
        warnings.push("More than 15 tags may not be effective");
      }
    }

    return {
      isValid: errors.length === 0,
      errors,
      warnings,
    };
  };

  /**
   * Sanitize and normalize blog post data
   */
  const sanitizePost = (post: Partial<BlogPost>): Partial<BlogPost> => {
    const sanitized = { ...post };

    // Trim string fields
    if (sanitized.title) sanitized.title = sanitized.title.trim();
    if (sanitized.excerpt) sanitized.excerpt = sanitized.excerpt.trim();
    if (sanitized.content) sanitized.content = sanitized.content.trim();
    if (sanitized.author) sanitized.author = sanitized.author.trim();

    // Normalize slug
    if (sanitized.slug) {
      sanitized.slug = sanitized.slug.toLowerCase().trim();
    }

    // Clean tags
    if (sanitized.tags && Array.isArray(sanitized.tags)) {
      sanitized.tags = sanitized.tags
        .map((tag) => (typeof tag === "string" ? tag.trim().toLowerCase() : ""))
        .filter((tag) => tag.length > 0)
        .filter((tag, index, arr) => arr.indexOf(tag) === index); // Remove duplicates
    }

    // Ensure SEO object exists
    if (!sanitized.seo) {
      sanitized.seo = {};
    }

    return sanitized;
  };

  /**
   * Get fallback data for missing or invalid blog post fields
   */
  const getPostFallbacks = (post: Partial<BlogPost>) => {
    return {
      title: post.title || "Untitled Article",
      excerpt: post.excerpt || "No excerpt available for this article.",
      author: post.author || "Anonymous",
      featuredImage: post.featuredImage || null,
      tags: post.tags && post.tags.length > 0 ? post.tags : ["general"],
      seo: {
        metaTitle: post.seo?.metaTitle || post.title || "Untitled Article",
        metaDescription:
          post.seo?.metaDescription ||
          post.excerpt ||
          "No description available.",
        keywords: post.seo?.keywords || post.tags || ["blog", "article"],
      },
    };
  };

  /**
   * Get post statistics
   */
  const getPostStats = () => {
    const totalPosts = blogPosts.length;
    const publishedPosts = blogPosts.filter(
      (post) => post.status === "published"
    ).length;
    const draftPosts = blogPosts.filter(
      (post) => post.status === "draft"
    ).length;
    const totalTags = getAllTags().length;
    const totalAuthors = getAllAuthors().length;

    return {
      totalPosts,
      publishedPosts,
      draftPosts,
      totalTags,
      totalAuthors,
    };
  };

  return {
    // Basic CRUD operations
    getAllPosts,
    getPublishedPosts,
    getPostBySlug,
    getPostById,
    getPostsByTag,
    getRecentPosts,

    // Search and filtering
    searchPosts,
    getFilteredPosts,
    searchPostsWithOptions,

    // Utility functions
    getAllTags,
    getAllAuthors,
    getRelatedPosts,
    validatePost,
    sanitizePost,
    getPostFallbacks,
    getPostStats,
  };
};
