// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },

  // Set source directory
  srcDir: "./",

  // Nitro configuration
  nitro: {
    experimental: {
      wasm: false, // Disable WebAssembly for security
    },
  },

  // Enable TypeScript strict mode
  typescript: {
    strict: true,
    typeCheck: false, // Disable for now to avoid build issues
  },

  // Enable SSR
  ssr: true,

  // Default <head> rendered on the server for every page.
  // Individual pages override title/description/canonical via useSeoMeta/useHead.
  app: {
    head: {
      htmlAttrs: { lang: "sk" },
      title: "Topbyt – nehnuteľnosti na Slovensku",
      meta: [
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        {
          name: "description",
          content:
            "Topbyt.sk – predaj a prenájom bytov, domov a pozemkov na Slovensku. Inzercia zdarma, hypotekárna kalkulačka a blog o bývaní.",
        },
        { name: "theme-color", content: "#002f34" },
        { property: "og:site_name", content: "Topbyt" },
        { property: "og:locale", content: "sk_SK" },
        { property: "og:type", content: "website" },
        {
          property: "og:image",
          content: "https://www.topbyt.sk/og-image.jpg",
        },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "icon", type: "image/svg+xml", href: "/logo.svg" },
      ],
      // Google AdSense. public/ads.txt must name the same publisher ID.
      script: [
        {
          src: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8276734101437667",
          async: true,
          crossorigin: "anonymous",
        },
      ],
    },
  },

  // Legacy URLs (the old "ads" model was replaced by "properties")
  routeRules: {
    "/ads": { redirect: { to: "/properties", statusCode: 301 } },
    "/ads/**": { redirect: { to: "/properties", statusCode: 301 } },
    "/create-ad": { redirect: { to: "/create-property", statusCode: 301 } },
  },

  // Modules
  modules: [
    "@nuxtjs/supabase",
    "@nuxtjs/tailwindcss",
    "nuxt-gtag",
  ],

  // Google Analytics configuration
  gtag: {
    id: "G-KQGNN7GLLK",
    // Consent mode. In the EEA, UK and Switzerland Analytics and ads storage stay denied until the
    // visitor answers the Google AdSense privacy message, which sends the consent update.
    // Elsewhere no message is shown and tags run as before.
    initCommands: [
      [
        "consent",
        "default",
        {
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
          analytics_storage: "denied",
          wait_for_update: 500,
          region: [
            "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE",
            "GR", "HU", "IS", "IE", "IT", "LV", "LI", "LT", "LU", "MT", "NL",
            "NO", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "GB", "CH",
          ],
        },
      ],
    ],
  },

  // Supabase configuration
  supabase: {
    url: process.env.SUPABASE_URL,
    key: process.env.SUPABASE_ANON_KEY,
    // Route protection is done per page with the "auth" middleware (middleware/auth.ts).
    // The module-level redirect sent guests to /login for *every* unlisted URL, including
    // /robots.txt, new public pages and 404s.
    redirect: false,
    cookieOptions: {
      maxAge: 60 * 60 * 8, // 8 hours
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production", // Only secure in production
    },
  },

  // i18n handled by custom plugin

  // CSS configuration
  css: ["~/assets/css/mobile.css"],

  // Runtime config for environment variables
  runtimeConfig: {
    // Private keys (only available on server-side)
    resendApiKey: process.env.RESEND_API_KEY,
    supabaseUrl: process.env.SUPABASE_URL,
    supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
    baseUrl: process.env.BASE_URL || "https://www.topbyt.sk",
    // Public keys (exposed to client-side)
    public: {
      supabaseUrl: process.env.SUPABASE_URL,
      supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
      baseUrl: process.env.BASE_URL || "https://www.topbyt.sk",
      // Canonical origin used for SEO tags, sitemap and structured data
      siteUrl: process.env.SITE_URL || "https://www.topbyt.sk",
    },
  },
});
