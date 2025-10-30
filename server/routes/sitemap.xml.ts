// Alternative sitemap route
import { createClient } from "@supabase/supabase-js";

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.baseUrl || "https://topbyt.sk";

  // Static routes
  const staticRoutes = [
    { url: "/", changefreq: "daily", priority: 1.0 },
    { url: "/ads", changefreq: "hourly", priority: 0.9 },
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

  const dynamicRoutes: any[] = [];

  try {
    // Create Supabase client
    const supabaseUrl = config.supabaseUrl || config.public.supabaseUrl;
    const supabaseKey = config.supabaseAnonKey || config.public.supabaseAnonKey;

    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey);

      // Get all ads first to debug
      const { data: allAds, error: allError } = await supabase
        .from("ads")
        .select("id, status, updated_at")
        .limit(5);

      // Get active ads
      const { data: ads, error: adsError } = await supabase
        .from("ads")
        .select("id, updated_at")
        .eq("status", "ACTIVE");

      if (ads && ads.length > 0) {
        ads.forEach((ad: any) => {
          dynamicRoutes.push({
            url: `/ads/${ad.id}`,
            changefreq: "daily",
            priority: 0.6,
            lastmod: ad.updated_at,
          });
        });
      }
    }
  } catch (error) {
    console.error("Sitemap Route: Error:", error);
  }

  const allRoutes = [...staticRoutes, ...dynamicRoutes];

  // Generate XML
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

  // Set headers
  setHeader(event, "Content-Type", "application/xml");
  setHeader(event, "Cache-Control", "max-age=3600");

  return sitemap;
});
