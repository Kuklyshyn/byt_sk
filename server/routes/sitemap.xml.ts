// Single sitemap for the whole site: static pages, blog posts and active listings.
import { createClient } from "@supabase/supabase-js";
import { blogPosts } from "~/data/blog-posts";

interface SitemapEntry {
  url: string;
  changefreq: string;
  priority: number;
  lastmod?: string;
}

const escapeXml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig();
  const baseUrl = config.public.siteUrl;
  const now = new Date().toISOString();

  const entries: SitemapEntry[] = [
    { url: "/", changefreq: "daily", priority: 1.0 },
    { url: "/properties", changefreq: "hourly", priority: 0.9 },
    { url: "/hypotecna-kalkulacka", changefreq: "monthly", priority: 0.8 },
    { url: "/ukrajinci", changefreq: "monthly", priority: 0.8 },
    { url: "/blog", changefreq: "daily", priority: 0.8 },
    { url: "/categories", changefreq: "weekly", priority: 0.6 },
    { url: "/regions", changefreq: "monthly", priority: 0.5 },
    { url: "/legal/kontakt", changefreq: "monthly", priority: 0.4 },
    { url: "/legal/pomoc", changefreq: "monthly", priority: 0.4 },
    { url: "/legal/pravidla", changefreq: "monthly", priority: 0.3 },
    { url: "/legal/ochrana-sukromia", changefreq: "monthly", priority: 0.3 },
    { url: "/legal/podmienky-pouzivania", changefreq: "monthly", priority: 0.3 },
    { url: "/legal/zasady-ochrany-sukromia", changefreq: "monthly", priority: 0.3 },
    { url: "/legal/cookies", changefreq: "monthly", priority: 0.3 },
  ];

  for (const post of blogPosts.filter((p) => p.status === "published")) {
    entries.push({
      url: `/blog/${post.slug}`,
      changefreq: "monthly",
      priority: 0.7,
      lastmod: post.updatedAt || post.publishedAt,
    });
  }

  // Active listings – the sitemap still works with static pages if the database is unreachable
  try {
    const supabaseUrl = config.supabaseUrl || config.public.supabaseUrl;
    const supabaseKey = config.supabaseAnonKey || config.public.supabaseAnonKey;

    if (supabaseUrl && supabaseKey) {
      const supabase = createClient(supabaseUrl, supabaseKey);
      const { data } = await supabase
        .from("properties")
        .select("id, updated_at")
        .eq("status", "active")
        .order("updated_at", { ascending: false })
        .limit(5000);

      for (const row of data ?? []) {
        entries.push({
          url: `/properties/${row.id}`,
          changefreq: "weekly",
          priority: 0.6,
          lastmod: row.updated_at,
        });
      }
    }
  } catch {
    // keep static entries
  }

  const body = entries
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(baseUrl + entry.url)}</loc>
    <lastmod>${new Date(entry.lastmod || now).toISOString()}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority.toFixed(1)}</priority>
  </url>`
    )
    .join("\n");

  setHeader(event, "Content-Type", "application/xml; charset=utf-8");
  setHeader(event, "Cache-Control", "public, max-age=3600, s-maxage=3600");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${body}
</urlset>`;
});
