// Generate XML sitemap for SEO
export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.baseUrl || "http://localhost:3000";

  // Set proper content type
  setHeader(event, "Content-Type", "application/xml");

  try {
    const supabase = createClient(config.supabaseUrl, config.supabaseAnonKey);

    // Get all active ads
    const { data: ads } = await supabase
      .from("ads")
      .select("id, updated_at, category")
      .eq("status", "active")
      .order("updated_at", { ascending: false })
      .limit(50000); // Sitemap limit

    // Get categories
    const categories = [...new Set(ads?.map((ad) => ad.category) || [])];

    // Get blog posts (import from local data)
    const { blogPosts } = await import("~/data/blog-posts");
    const publishedPosts = blogPosts.filter(
      (post) => post.status === "published"
    );
    const blogTags = [...new Set(publishedPosts.flatMap((post) => post.tags))];

    // Generate sitemap XML
    const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <!-- Homepage -->
  <url>
    <loc>${baseUrl}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
  
  <!-- Blog listing page -->
  <url>
    <loc>${baseUrl}/blog</loc>
    <lastmod>${
      publishedPosts.length > 0
        ? new Date(
            publishedPosts[0].updatedAt || publishedPosts[0].publishedAt
          ).toISOString()
        : new Date().toISOString()
    }</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>
  
  <!-- Individual blog posts -->
  ${publishedPosts
    .map(
      (post) => `
  <url>
    <loc>${baseUrl}/blog/${post.slug}</loc>
    <lastmod>${new Date(
      post.updatedAt || post.publishedAt
    ).toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`
    )
    .join("")}
  
  <!-- Blog tag pages -->
  ${blogTags
    .map(
      (tag) => `
  <url>
    <loc>${baseUrl}/blog?tag=${encodeURIComponent(tag)}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`
    )
    .join("")}
  
  <!-- Category pages -->
  ${categories
    .map(
      (category) => `
  <url>
    <loc>${baseUrl}/category/${encodeURIComponent(category)}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>0.8</priority>
  </url>`
    )
    .join("")}
  
  <!-- All ads page -->
  <url>
    <loc>${baseUrl}/ads</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>hourly</changefreq>
    <priority>0.9</priority>
  </url>
  
  <!-- Individual ad pages -->
  ${
    ads
      ?.map(
        (ad) => `
  <url>
    <loc>${baseUrl}/ads/${ad.id}</loc>
    <lastmod>${new Date(ad.updated_at).toISOString()}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`
      )
      .join("") || ""
  }
  
  <!-- Static pages -->
  <url>
    <loc>${baseUrl}/create-ad</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
</urlset>`;

    return sitemap;
  } catch (error) {
    console.error("Error generating sitemap:", error);

    // Return minimal sitemap on error
    return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${baseUrl}</loc>
    <lastmod>${new Date().toISOString()}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>`;
  }
});
