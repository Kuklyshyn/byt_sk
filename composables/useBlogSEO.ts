// Blog-specific SEO composable for Topbyt blog system
// Provides SEO functionality for blog listing and individual blog posts

import type { BlogPost } from "~/types/blog";

export const useBlogSEO = () => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.baseUrl || "https://topbyt.sk";

  // Set blog listing page SEO
  const setBlogListingSEO = (tag?: string) => {
    let title = "Blog - Topbyt | Rady a tipy o nehnuteľnostiach";
    let description =
      "Prečítajte si najnovšie články o nehnuteľnostiach, investíciách a trendoch na slovenskom trhu. Praktické rady a odborné analýzy.";
    let url = `${baseUrl}/blog`;
    let keywords = [
      "blog",
      "nehnuteľnosti",
      "rady",
      "tipy",
      "slovensko",
      "investície",
      "trh",
    ];
    let image = `${baseUrl}/blog/og-blog.jpg`;

    if (tag) {
      title = `${tag} - Blog Topbyt | Články o nehnuteľnostiach`;
      description = `Všetky články v kategórii ${tag}. Odborné rady a tipy o nehnuteľnostiach na Slovensku.`;
      url = `${baseUrl}/blog?tag=${encodeURIComponent(tag)}`;
      keywords = [tag, "blog", "nehnuteľnosti", "články", "slovensko"];
    }

    // Generate structured data for blog listing
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "Topbyt Blog",
      description:
        "Blog o nehnuteľnostiach, investíciách a trendoch na slovenskom trhu",
      url: url,
      publisher: {
        "@type": "Organization",
        name: "Topbyt",
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/logo.png`,
          width: 200,
          height: 60,
        },
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
      },
      inLanguage: "sk-SK",
      about: {
        "@type": "Thing",
        name: "Nehnuteľnosti na Slovensku",
        description:
          "Informácie o nehnuteľnostiach, investíciách a realitnom trhu na Slovensku",
      },
    };

    useHead({
      title,
      meta: [
        {
          name: "description",
          content: description,
        },
        {
          name: "keywords",
          content: keywords.join(", "),
        },
        {
          name: "robots",
          content: "index, follow",
        },
        {
          name: "author",
          content: "Topbyt Team",
        },
        // Open Graph tags
        {
          property: "og:title",
          content: title,
        },
        {
          property: "og:description",
          content: description,
        },
        {
          property: "og:url",
          content: url,
        },
        {
          property: "og:type",
          content: "website",
        },
        {
          property: "og:site_name",
          content: "Topbyt",
        },
        {
          property: "og:image",
          content: image,
        },
        {
          property: "og:image:width",
          content: "1200",
        },
        {
          property: "og:image:height",
          content: "630",
        },
        {
          property: "og:image:alt",
          content: "Topbyt Blog - Články o nehnuteľnostiach",
        },
        {
          property: "og:locale",
          content: "sk_SK",
        },
        // Twitter Card tags
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          name: "twitter:site",
          content: "@topbyt_sk",
        },
        {
          name: "twitter:creator",
          content: "@topbyt_sk",
        },
        {
          name: "twitter:title",
          content: title,
        },
        {
          name: "twitter:description",
          content: description,
        },
        {
          name: "twitter:image",
          content: image,
        },
        {
          name: "twitter:image:alt",
          content: "Topbyt Blog - Články o nehnuteľnostiach",
        },
      ],
      link: [
        {
          rel: "canonical",
          href: url,
        },
        {
          rel: "alternate",
          type: "application/rss+xml",
          title: "Topbyt Blog RSS",
          href: `${baseUrl}/blog/rss.xml`,
        },
      ],
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify(structuredData),
        },
      ],
    });
  };

  // Set individual blog post SEO
  const setBlogPostSEO = (
    post: BlogPost,
    breadcrumbs?: Array<{ name: string; url: string }>
  ) => {
    const title = post.seo.metaTitle || `${post.title} | Topbyt Blog`;
    const description = post.seo.metaDescription || post.excerpt;
    const url = `${baseUrl}/blog/${post.slug}`;
    const image = post.featuredImage || `${baseUrl}/blog/og-blog.jpg`;
    const keywords = post.seo.keywords || post.tags;
    const wordCount = post.content.split(/\s+/).length;
    const readingTime = Math.ceil(wordCount / 200); // Assuming 200 words per minute

    // Generate Article structured data
    const articleStructuredData = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      image: {
        "@type": "ImageObject",
        url: image,
        width: 1200,
        height: 630,
      },
      author: {
        "@type": "Organization",
        name: post.author,
        url: baseUrl,
      },
      publisher: {
        "@type": "Organization",
        name: "Topbyt",
        url: baseUrl,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/logo.png`,
          width: 200,
          height: 60,
        },
      },
      datePublished: post.publishedAt,
      dateModified: post.updatedAt || post.publishedAt,
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": url,
      },
      articleSection: "Nehnuteľnosti",
      keywords: Array.isArray(keywords) ? keywords : [keywords],
      wordCount: wordCount,
      timeRequired: `PT${readingTime}M`,
      url: url,
      inLanguage: "sk-SK",
      isPartOf: {
        "@type": "Blog",
        name: "Topbyt Blog",
        url: `${baseUrl}/blog`,
      },
      about: {
        "@type": "Thing",
        name: "Nehnuteľnosti",
        description: "Informácie o nehnuteľnostiach na Slovensku",
      },
    };

    // Generate breadcrumb structured data
    const breadcrumbStructuredData = breadcrumbs
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: breadcrumbs.map((crumb, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: crumb.name,
            item: `${baseUrl}${crumb.url}`,
          })),
        }
      : null;

    useHead({
      title,
      meta: [
        {
          name: "description",
          content: description,
        },
        {
          name: "keywords",
          content: Array.isArray(keywords) ? keywords.join(", ") : keywords,
        },
        {
          name: "author",
          content: post.author,
        },
        {
          name: "robots",
          content: "index, follow",
        },
        {
          name: "article:published_time",
          content: post.publishedAt,
        },
        {
          name: "article:modified_time",
          content: post.updatedAt || post.publishedAt,
        },
        {
          name: "article:author",
          content: post.author,
        },
        {
          name: "article:section",
          content: "Nehnuteľnosti",
        },
        {
          name: "article:tag",
          content: post.tags.join(", "),
        },
        // Open Graph tags
        {
          property: "og:title",
          content: title,
        },
        {
          property: "og:description",
          content: description,
        },
        {
          property: "og:url",
          content: url,
        },
        {
          property: "og:type",
          content: "article",
        },
        {
          property: "og:site_name",
          content: "Topbyt",
        },
        {
          property: "og:image",
          content: image,
        },
        {
          property: "og:image:width",
          content: "1200",
        },
        {
          property: "og:image:height",
          content: "630",
        },
        {
          property: "og:image:alt",
          content: post.title,
        },
        {
          property: "og:locale",
          content: "sk_SK",
        },
        {
          property: "og:article:published_time",
          content: post.publishedAt,
        },
        {
          property: "og:article:modified_time",
          content: post.updatedAt || post.publishedAt,
        },
        {
          property: "og:article:author",
          content: post.author,
        },
        {
          property: "og:article:section",
          content: "Nehnuteľnosti",
        },
        {
          property: "og:article:tag",
          content: post.tags.join(", "),
        },
        // Twitter Card tags
        {
          name: "twitter:card",
          content: "summary_large_image",
        },
        {
          name: "twitter:site",
          content: "@topbyt_sk",
        },
        {
          name: "twitter:creator",
          content: "@topbyt_sk",
        },
        {
          name: "twitter:title",
          content: title,
        },
        {
          name: "twitter:description",
          content: description,
        },
        {
          name: "twitter:image",
          content: image,
        },
        {
          name: "twitter:image:alt",
          content: post.title,
        },
        {
          name: "twitter:label1",
          content: "Čas čítania",
        },
        {
          name: "twitter:data1",
          content: `${readingTime} min`,
        },
        {
          name: "twitter:label2",
          content: "Autor",
        },
        {
          name: "twitter:data2",
          content: post.author,
        },
      ],
      link: [
        {
          rel: "canonical",
          href: url,
        },
        {
          rel: "amphtml",
          href: `${url}/amp`,
        },
      ],
      script: [
        {
          type: "application/ld+json",
          innerHTML: JSON.stringify(articleStructuredData),
        },
        ...(breadcrumbStructuredData
          ? [
              {
                type: "application/ld+json",
                innerHTML: JSON.stringify(breadcrumbStructuredData),
              },
            ]
          : []),
      ],
    });
  };

  // Generate blog sitemap entries
  const generateBlogSitemapEntries = (posts: BlogPost[]) => {
    const entries = [];

    // Add blog listing page
    entries.push({
      url: "/blog",
      changefreq: "daily",
      priority: 0.8,
      lastmod:
        posts.length > 0
          ? posts[0].updatedAt || posts[0].publishedAt
          : new Date().toISOString(),
    });

    // Add individual blog posts
    posts
      .filter((post) => post.status === "published")
      .forEach((post) => {
        entries.push({
          url: `/blog/${post.slug}`,
          changefreq: "weekly",
          priority: 0.7,
          lastmod: post.updatedAt || post.publishedAt,
        });
      });

    // Add tag pages (if we have unique tags)
    const uniqueTags = [...new Set(posts.flatMap((post) => post.tags))];
    uniqueTags.forEach((tag) => {
      entries.push({
        url: `/blog?tag=${encodeURIComponent(tag)}`,
        changefreq: "weekly",
        priority: 0.6,
        lastmod: new Date().toISOString(),
      });
    });

    return entries;
  };

  // Generate meta tags for blog post sharing
  const generateBlogPostMetaTags = (post: BlogPost) => {
    const title = post.seo.metaTitle || `${post.title} | Topbyt Blog`;
    const description = post.seo.metaDescription || post.excerpt;
    const image = post.featuredImage || `${baseUrl}/blog/og-blog.jpg`;
    const url = `${baseUrl}/blog/${post.slug}`;

    return {
      title,
      description,
      image,
      url,
      keywords: post.seo.keywords || post.tags,
      author: post.author,
      publishedAt: post.publishedAt,
      updatedAt: post.updatedAt,
    };
  };

  // Generate structured data for blog search results
  const generateBlogSearchStructuredData = (
    posts: BlogPost[],
    searchQuery?: string
  ) => {
    return {
      "@context": "https://schema.org",
      "@type": "SearchResultsPage",
      name: searchQuery
        ? `Výsledky vyhľadávania pre "${searchQuery}"`
        : "Blog články",
      description: searchQuery
        ? `Výsledky vyhľadávania blog článkov pre "${searchQuery}"`
        : "Všetky blog články o nehnuteľnostiach",
      url: searchQuery
        ? `${baseUrl}/blog?search=${encodeURIComponent(searchQuery)}`
        : `${baseUrl}/blog`,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: posts.length,
        itemListElement: posts.map((post, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            url: `${baseUrl}/blog/${post.slug}`,
            datePublished: post.publishedAt,
            author: {
              "@type": "Organization",
              name: post.author,
            },
          },
        })),
      },
    };
  };

  return {
    setBlogListingSEO,
    setBlogPostSEO,
    generateBlogSitemapEntries,
    generateBlogPostMetaTags,
    generateBlogSearchStructuredData,
  };
};
