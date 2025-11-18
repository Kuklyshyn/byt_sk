export default defineNuxtPlugin(() => {
  const supabase = useSupabaseClient();

  // Add custom headers to all requests
  if (process.client) {
    // Store original fetch function
    const originalFetch = supabase.rest.fetch;

    // Override fetch to add proper headers
    supabase.rest.fetch = async function (url: string, options: any = {}) {
      // Ensure proper headers are set
      const headers = {
        Accept: "application/json",
        "Content-Type": "application/json",
        "Accept-Profile": "public",
        Prefer: "return=representation",
        ...options.headers,
      };

      const modifiedOptions = {
        ...options,
        headers,
      };

      try {
        const response = await originalFetch.call(this, url, modifiedOptions);
        return response;
      } catch (error) {
        if (process.dev) {
          console.error("Supabase request failed:", error);
        }
        throw error;
      }
    };
  }
});
