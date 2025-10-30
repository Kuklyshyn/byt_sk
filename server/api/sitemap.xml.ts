// Working sitemap generation for Topbyt marketplace
import { createClient } from "@supabase/supabase-js";
import { blogPosts } from "~/data/blog-posts";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.baseUrl || "http://localhost:3000";

  // Static routes
  const allRoutes = [
    { url: "/", changefreq: "daily", priority: 1.0 },
    { url: "/ads", changefreq: "hourly", priority: 0.9 },
    { url: "/categories", changefreq: "weekly", priority: 0.8 },
    { url: "/regions", changefreq: "monthly", priority: 0.7 },
    { url: "/blog", changefreq: "daily", priority: 0.8 },
    { url: "/legal/ochrana-sukromia", changefreq: "monthly", priority: 0.3 },
    { url: "/legal/pomoc", changefreq: "monthly", priority: 0.4 },
    { url: "/legal/kontakt", changefreq: "monthly", priority: 0.5 },
    { url: "/legal/pravidla", changefreq: "monthly", priority: 0.3 },
    {
      url: "/legal/podmienky-pouzivania",
      changefreq: "monthly",
      priority: 0.3,
    },
    {
      url: "/legal/zasady-ochrany-sukromia",
      changefreq: "monthly",
      priority: 0.3,
    },
    { url: "/legal/cookies", changefreq: "monthly", priority: 0.3 },
  ];

  // Add blog posts to sitemap
  const publishedBlogPosts = blogPosts.filter(
    (post) => post.status === "published"
  );
  publishedBlogPosts.forEach((post) => {
    allRoutes.push({
      url: `/blog/${post.slug}`,
      changefreq: "weekly",
      priority: 0.7,
      lastmod: post.updatedAt || post.publishedAt,
    });
  });

  // Add blog tag pages
  const uniqueTags = [
    ...new Set(publishedBlogPosts.flatMap((post) => post.tags)),
  ];
  uniqueTags.forEach((tag) => {
    allRoutes.push({
      url: `/blog?tag=${encodeURIComponent(tag)}`,
      changefreq: "weekly",
      priority: 0.6,
      lastmod: new Date().toISOString(),
    });
  });

  // Add dynamic routes from database
  try {
    const supabaseUrl = config.supabaseUrl || config.public.supabaseUrl;
    const supabaseKey = config.supabaseAnonKey || config.public.supabaseAnonKey;

    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey);

      // Get active ads
      const { data: ads, error } = await supabase
        .from("ads")
        .select("id, updated_at")
        .eq("status", "ACTIVE")
        .order("updated_at", { ascending: false });

      if (ads && ads.length > 0) {
        ads.forEach((ad: any) => {
          allRoutes.push({
            url: `/ads/${ad.id}`,
            changefreq: "daily",
            priority: 0.6,
            lastmod: ad.updated_at,
          });
        });
      }

      // Get categories
      const { data: categories } = await supabase
        .from("categories")
        .select("slug, updated_at");

      if (categories && categories.length > 0) {
        categories.forEach((category: any) => {
          allRoutes.push({
            url: `/categories/${category.slug}`,
            changefreq: "weekly",
            priority: 0.7,
            lastmod: category.updated_at,
          });
        });
      }

      // Get regions
      const { data: regions } = await supabase
        .from("regions")
        .select("slug, updated_at");

      if (regions && regions.length > 0) {
        regions.forEach((region: any) => {
          allRoutes.push({
            url: `/regions/${region.slug}`,
            changefreq: "weekly",
            priority: 0.6,
            lastmod: region.updated_at,
          });
        });
      }
    }
  } catch (error) {
    // Continue with static routes if database fails
  }

  // Generate XML sitemap
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (route) => `  <url>
    <loc>${baseUrl}${route.url}</loc>
    <lastmod>${route.lastmod || new Date().toISOString()}</lastmod>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  setHeader(event, "Content-Type", "application/xml");
  setHeader(event, "Cache-Control", "max-age=3600");

  return sitemap;
});
