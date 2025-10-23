import type { BlogPost } from "~/types/blog";

export const useBlogErrorHandling = () => {
  /**
   * Handle image loading errors with fallback
   */
  const handleImageError = (event: Event, fallbackSrc?: string) => {
    const img = event.target as HTMLImageElement;
    if (img && fallbackSrc && img.src !== fallbackSrc) {
      img.src = fallbackSrc;
    } else if (img) {
      // Hide the image element and show fallback content
      img.style.display = "none";
      const parent = img.parentElement;
      if (parent) {
        parent.classList.add("image-error");
      }
    }
  };

  /**
   * Safely format dates with fallback
   */
  const safeFormatDate = (dateString: string, locale = "sk-SK"): string => {
    try {
      if (!dateString) return "Neznámy dátum";

      const date = new Date(dateString);

      if (isNaN(date.getTime())) {
        console.warn("Invalid date string:", dateString);
        return "Neplatný dátum";
      }

      return date.toLocaleDateString(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch (error) {
      console.error("Error formatting date:", error);
      return "Chyba dátumu";
    }
  };

  /**
   * Safely get reading time with fallback
   */
  const safeGetReadingTime = (
    content: string,
    wordsPerMinute = 200
  ): number => {
    try {
      if (!content || typeof content !== "string") return 1;

      const wordCount = content.trim().split(/\s+/).length;
      const readingTime = Math.ceil(wordCount / wordsPerMinute);

      return readingTime > 0 ? readingTime : 1;
    } catch (error) {
      console.error("Error calculating reading time:", error);
      return 1;
    }
  };

  /**
   * Safely truncate text with fallback
   */
  const safeTruncate = (text: string, maxLength = 150): string => {
    try {
      if (!text || typeof text !== "string") return "";

      if (text.length <= maxLength) return text;

      return text.substring(0, maxLength).trim() + "...";
    } catch (error) {
      console.error("Error truncating text:", error);
      return text || "";
    }
  };

  /**
   * Validate and sanitize blog post for display
   */
  const sanitizePostForDisplay = (post: BlogPost): BlogPost => {
    try {
      return {
        ...post,
        title: post.title || "Untitled Article",
        excerpt: post.excerpt || "No excerpt available.",
        author: post.author || "Anonymous",
        tags: Array.isArray(post.tags)
          ? post.tags.filter(
              (tag) => typeof tag === "string" && tag.trim().length > 0
            )
          : ["general"],
        content: post.content || "No content available.",
        seo: {
          metaTitle: post.seo?.metaTitle || post.title || "Untitled Article",
          metaDescription:
            post.seo?.metaDescription ||
            post.excerpt ||
            "No description available.",
          keywords: post.seo?.keywords || post.tags || ["blog", "article"],
        },
      };
    } catch (error) {
      console.error("Error sanitizing post for display:", error);
      return {
        ...post,
        title: "Error Loading Article",
        excerpt: "There was an error loading this article.",
        author: "System",
        tags: ["error"],
        content: "Unable to load article content.",
        seo: {
          metaTitle: "Error Loading Article",
          metaDescription: "There was an error loading this article.",
          keywords: ["error"],
        },
      };
    }
  };

  /**
   * Handle navigation errors gracefully
   */
  const safeNavigate = async (to: string, router: any) => {
    try {
      await router.push(to);
    } catch (error) {
      console.error("Navigation error:", error);
      // Fallback to window.location if router fails
      if (typeof window !== "undefined") {
        window.location.href = to;
      }
    }
  };

  /**
   * Log blog-related errors with context
   */
  const logBlogError = (
    error: Error | string,
    context: string,
    additionalData?: any
  ) => {
    const errorMessage = typeof error === "string" ? error : error.message;
    const errorData = {
      message: errorMessage,
      context,
      timestamp: new Date().toISOString(),
      url: typeof window !== "undefined" ? window.location.href : "unknown",
      userAgent:
        typeof navigator !== "undefined" ? navigator.userAgent : "unknown",
      ...additionalData,
    };

    console.error(`Blog Error [${context}]:`, errorData);

    // In production, you might want to send this to an error tracking service
    // Example: sendToErrorTracking(errorData);
  };

  /**
   * Create error boundary for blog operations
   */
  const withErrorBoundary = async <T>(
    operation: () => Promise<T> | T,
    fallback: T,
    context: string
  ): Promise<T> => {
    try {
      return await operation();
    } catch (error) {
      logBlogError(error as Error, context);
      return fallback;
    }
  };

  /**
   * Validate blog post data with comprehensive checks
   */
  const validateBlogPostData = (
    post: any
  ): { isValid: boolean; errors: string[]; sanitized: any } => {
    const errors: string[] = [];
    const sanitized = { ...post };

    try {
      // Check required fields
      if (!post || typeof post !== "object") {
        errors.push("Post must be a valid object");
        return { isValid: false, errors, sanitized: null };
      }

      // Validate and sanitize ID
      if (
        !post.id ||
        typeof post.id !== "string" ||
        post.id.trim().length === 0
      ) {
        errors.push("Post ID is required and must be a non-empty string");
      } else {
        sanitized.id = post.id.trim();
      }

      // Validate and sanitize slug
      if (
        !post.slug ||
        typeof post.slug !== "string" ||
        post.slug.trim().length === 0
      ) {
        errors.push("Post slug is required and must be a non-empty string");
      } else {
        const slugPattern = /^[a-z0-9-]+$/;
        const cleanSlug = post.slug.trim().toLowerCase();
        if (!slugPattern.test(cleanSlug)) {
          errors.push(
            "Post slug must contain only lowercase letters, numbers, and hyphens"
          );
        } else {
          sanitized.slug = cleanSlug;
        }
      }

      // Validate and sanitize title
      if (
        !post.title ||
        typeof post.title !== "string" ||
        post.title.trim().length === 0
      ) {
        errors.push("Post title is required and must be a non-empty string");
      } else {
        sanitized.title = post.title.trim();
      }

      // Validate and sanitize excerpt
      if (
        !post.excerpt ||
        typeof post.excerpt !== "string" ||
        post.excerpt.trim().length === 0
      ) {
        errors.push("Post excerpt is required and must be a non-empty string");
      } else {
        sanitized.excerpt = post.excerpt.trim();
      }

      // Validate and sanitize content
      if (
        !post.content ||
        typeof post.content !== "string" ||
        post.content.trim().length === 0
      ) {
        errors.push("Post content is required and must be a non-empty string");
      } else {
        sanitized.content = post.content.trim();
      }

      // Validate and sanitize author
      if (
        !post.author ||
        typeof post.author !== "string" ||
        post.author.trim().length === 0
      ) {
        errors.push("Post author is required and must be a non-empty string");
      } else {
        sanitized.author = post.author.trim();
      }

      // Validate publishedAt date
      if (!post.publishedAt || typeof post.publishedAt !== "string") {
        errors.push(
          "Post publishedAt is required and must be a valid date string"
        );
      } else {
        const publishedDate = new Date(post.publishedAt);
        if (isNaN(publishedDate.getTime())) {
          errors.push("Post publishedAt must be a valid ISO date string");
        } else {
          sanitized.publishedAt = post.publishedAt;
        }
      }

      // Validate updatedAt date (optional)
      if (post.updatedAt) {
        if (typeof post.updatedAt !== "string") {
          errors.push("Post updatedAt must be a valid date string");
        } else {
          const updatedDate = new Date(post.updatedAt);
          if (isNaN(updatedDate.getTime())) {
            errors.push("Post updatedAt must be a valid ISO date string");
          } else {
            sanitized.updatedAt = post.updatedAt;
          }
        }
      }

      // Validate and sanitize tags
      if (!post.tags || !Array.isArray(post.tags) || post.tags.length === 0) {
        errors.push("Post tags are required and must be a non-empty array");
      } else {
        const validTags = post.tags
          .filter((tag) => typeof tag === "string" && tag.trim().length > 0)
          .map((tag) => tag.trim().toLowerCase());

        if (validTags.length === 0) {
          errors.push("Post must have at least one valid tag");
        } else {
          sanitized.tags = [...new Set(validTags)]; // Remove duplicates
        }
      }

      // Validate status
      if (!post.status || !["published", "draft"].includes(post.status)) {
        errors.push('Post status must be either "published" or "draft"');
      } else {
        sanitized.status = post.status;
      }

      // Validate and sanitize SEO object
      if (!post.seo || typeof post.seo !== "object") {
        errors.push("Post SEO object is required");
        sanitized.seo = {};
      } else {
        sanitized.seo = {
          metaTitle:
            post.seo.metaTitle && typeof post.seo.metaTitle === "string"
              ? post.seo.metaTitle.trim()
              : undefined,
          metaDescription:
            post.seo.metaDescription &&
            typeof post.seo.metaDescription === "string"
              ? post.seo.metaDescription.trim()
              : undefined,
          keywords: Array.isArray(post.seo.keywords)
            ? post.seo.keywords.filter(
                (k) => typeof k === "string" && k.trim().length > 0
              )
            : undefined,
        };
      }

      // Validate featuredImage (optional)
      if (post.featuredImage) {
        if (
          typeof post.featuredImage !== "string" ||
          post.featuredImage.trim().length === 0
        ) {
          errors.push("Post featuredImage must be a valid URL string");
        } else {
          sanitized.featuredImage = post.featuredImage.trim();
        }
      }

      return {
        isValid: errors.length === 0,
        errors,
        sanitized: errors.length === 0 ? sanitized : null,
      };
    } catch (error) {
      logBlogError(error as Error, "validateBlogPostData");
      return {
        isValid: false,
        errors: ["Validation failed due to unexpected error"],
        sanitized: null,
      };
    }
  };

  /**
   * Get comprehensive fallback data for blog posts
   */
  const getBlogPostFallbacks = (post: Partial<BlogPost> | null): BlogPost => {
    const now = new Date().toISOString();

    return {
      id: post?.id || "fallback-post",
      slug: post?.slug || "fallback-post",
      title: post?.title || "Článok sa nenašiel",
      excerpt: post?.excerpt || "Obsah tohto článku nie je k dispozícii.",
      content:
        post?.content ||
        "# Článok sa nenašiel\n\nObsah tohto článku nie je momentálne k dispozícii. Skúste to neskôr alebo si prečítajte iné články.",
      author: post?.author || "Redakcia",
      publishedAt: post?.publishedAt || now,
      updatedAt: post?.updatedAt,
      tags:
        post?.tags && Array.isArray(post.tags) && post.tags.length > 0
          ? post.tags
          : ["všeobecné"],
      featuredImage: post?.featuredImage || undefined,
      seo: {
        metaTitle: post?.seo?.metaTitle || post?.title || "Článok sa nenašiel",
        metaDescription:
          post?.seo?.metaDescription ||
          post?.excerpt ||
          "Obsah tohto článku nie je k dispozícii.",
        keywords: post?.seo?.keywords || post?.tags || ["blog", "článok"],
      },
      status: "published" as const,
    };
  };

  /**
   * Handle missing or corrupted blog post data
   */
  const handleCorruptedPost = (postId: string, error: Error): BlogPost => {
    logBlogError(error, "handleCorruptedPost", { postId });

    return getBlogPostFallbacks({
      id: postId,
      title: "Chyba pri načítaní článku",
      excerpt: "Vyskytla sa chyba pri načítaní tohto článku.",
      content:
        "# Chyba pri načítaní článku\n\nVyskytla sa chyba pri načítaní tohto článku. Skúste obnoviť stránku alebo sa vráťte neskôr.",
      author: "Systém",
      tags: ["chyba"],
    });
  };

  /**
   * Validate and sanitize image URLs
   */
  const validateImageUrl = (
    url: string | undefined
  ): { isValid: boolean; sanitizedUrl?: string; error?: string } => {
    try {
      if (!url || typeof url !== "string" || url.trim().length === 0) {
        return { isValid: false, error: "URL is empty or invalid" };
      }

      const trimmedUrl = url.trim();

      // Check for valid image extensions
      const validExtensions = [
        ".jpg",
        ".jpeg",
        ".png",
        ".webp",
        ".gif",
        ".svg",
      ];
      const hasValidExtension = validExtensions.some((ext) =>
        trimmedUrl.toLowerCase().endsWith(ext)
      );

      if (!hasValidExtension) {
        return { isValid: false, error: "Invalid image file extension" };
      }

      // Basic URL validation
      try {
        new URL(
          trimmedUrl.startsWith("/")
            ? `https://example.com${trimmedUrl}`
            : trimmedUrl
        );
      } catch {
        return { isValid: false, error: "Invalid URL format" };
      }

      return { isValid: true, sanitizedUrl: trimmedUrl };
    } catch (error) {
      return { isValid: false, error: "Validation failed" };
    }
  };

  /**
   * Create a safe image component props with fallbacks
   */
  const createSafeImageProps = (
    src: string | undefined,
    alt: string,
    fallbackSrc?: string
  ) => {
    const validation = validateImageUrl(src);

    return {
      src: validation.isValid ? validation.sanitizedUrl : fallbackSrc,
      alt: alt || "Obrázok článku",
      onError: (event: Event) => handleImageError(event, fallbackSrc),
      loading: "lazy" as const,
      class: "transition-opacity duration-300",
    };
  };

  return {
    handleImageError,
    safeFormatDate,
    safeGetReadingTime,
    safeTruncate,
    sanitizePostForDisplay,
    safeNavigate,
    logBlogError,
    withErrorBoundary,
    validateBlogPostData,
    getBlogPostFallbacks,
    handleCorruptedPost,
    validateImageUrl,
    createSafeImageProps,
  };
};
