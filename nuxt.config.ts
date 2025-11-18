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

  // Modules
  modules: [
    "@nuxtjs/supabase",
    "@nuxtjs/tailwindcss",
    "@nuxtjs/sitemap",
    "nuxt-gtag",
  ],

  // Google Analytics configuration
  gtag: {
    id: "G-KQGNN7GLLK",
  },

  // Supabase configuration
  supabase: {
    url: process.env.SUPABASE_URL,
    key: process.env.SUPABASE_ANON_KEY,
    redirectOptions: {
      login: "/auth/login",
      callback: "/auth/callback",
      exclude: [
        "/",
        "/hello",
        "/test",
        "/simple",
        "/basic",
        "/ads",
        "/blog",
        "/blog/**",
        "/ads/**",
        "/properties",
        "/properties/**",
        "/legal/**",
        "/auth/**",
      ],
    },
    cookieOptions: {
      maxAge: 60 * 60 * 8, // 8 hours
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production", // Only secure in production
    },
  },

  // Sitemap configuration
  site: {
    url: process.env.BASE_URL || "https://topbyt.sk",
    name: "Topbyt - Nehnuteľnosti na Slovensku",
    description:
      "Nehnuteľnosti na Slovensku. Predaj a prenájom nehnuteľností online. Byty, domy, pozemky zdarma – Topbyt.sk",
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
    baseUrl: process.env.BASE_URL || "https://topbyt.sk",
    // Public keys (exposed to client-side)
    public: {
      supabaseUrl: process.env.SUPABASE_URL,
      supabaseAnonKey: process.env.SUPABASE_ANON_KEY,
      baseUrl: process.env.BASE_URL || "https://topbyt.sk",
    },
  },
});
