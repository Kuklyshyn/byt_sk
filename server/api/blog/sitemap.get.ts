// Blog-specific sitemap generation endpoint with enhanced SEO features
import { blogPosts } from "~/data/blog-posts";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.baseUrl || "https://topbyt.sk";

  try {
    // Get published blog posts sorted by publication date
    const publishedPosts = blogPosts
      .filter((post) => post.status === "published")
      .sort(
        (a, b) =>
          new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
      );

    // Generate blog sitemap entries
    const blogRoutes = [];

    // Add blog listing page
    blogRoutes.push({
      url: "/blog",
      changefreq: "daily",
      priority: 0.8,
      lastmod:
        publishedPosts.length > 0
          ? publishedPosts[0].updatedAt || publishedPosts[0].publishedAt
          : new Date().toISOString(),
    });

    // Add individual blog posts with enhanced metadata
    publishedPosts.forEach((post) => {
      blogRoutes.push({
        url: `/blog/${post.slug}`,
        changefreq: "weekly",
        priority: 0.7,
        lastmod: post.updatedAt || post.publishedAt,
        // Additional metadata for news sitemap compatibility
        publication_date: post.publishedAt,
        title: post.title,
        keywords: post.tags.join(", "),
      });
    });

    // Add tag pages with better priority calculation
    const uniqueTags = [
      ...new Set(publishedPosts.flatMap((post) => post.tags)),
    ];
    uniqueTags.forEach((tag) => {
      const tagPostCount = publishedPosts.filter((post) =>
        post.tags.includes(tag)
      ).length;
      const priority = Math.min(0.6, 0.3 + tagPostCount * 0.05); // Higher priority for tags with more posts

      blogRoutes.push({
        url: `/blog?tag=${encodeURIComponent(tag)}`,
        changefreq: "weekly",
        priority: priority,
        lastmod: new Date().toISOString(),
      });
    });

    // Generate XML sitemap for blog with enhanced schema
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:news="http://www.google.com/schemas/sitemap-news/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${blogRoutes
  .map((route) => {
    let urlXml = `  <url>
    <loc>${baseUrl}${route.url}</loc>
    <lastmod>${route.lastmod}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>`;

    // Add news sitemap data for individual blog posts
    if (route.publication_date && route.title) {
      const publicationDate = new Date(route.publication_date);
      const isRecent =
        Date.now() - publicationDate.getTime() < 2 * 24 * 60 * 60 * 1000; // Within 2 days

      if (isRecent) {
        urlXml += `
    <news:news>
      <news:publication>
        <news:name>Topbyt Blog</news:name>
        <news:language>sk</news:language>
      </news:publication>
      <news:publication_date>${route.publication_date}</news:publication_date>
      <news:title>${route.title
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")}</news:title>
      <news:keywords>${route.keywords}</news:keywords>
    </news:news>`;
      }
    }

    urlXml += `
  </url>`;
    return urlXml;
  })
  .join("\n")}
</urlset>`;

    setHeader(event, "Content-Type", "application/xml");
    setHeader(event, "Cache-Control", "max-age=3600, s-maxage=7200");
    setHeader(event, "X-Robots-Tag", "noindex"); // Sitemap itself shouldn't be indexed

    return sitemap;
  } catch (error) {
    console.error("Error generating blog sitemap:", error);

    // Return minimal sitemap on error
    const errorSitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}/blog</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
</urlset>`;

    setHeader(event, "Content-Type", "application/xml");
    return errorSitemap;
  }
});
