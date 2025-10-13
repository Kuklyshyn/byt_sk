// Search functionality composable
// Provides advanced search and filtering capabilities

export interface SearchFilters {
  query?: string;
  category?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  sortBy?: "created_at" | "price" | "title";
  sortOrder?: "asc" | "desc";
}

export interface SearchResultTemp {
  ads: Advertisement[];
  total: number;
  hasMore: boolean;
}

export const useSearch = () => {
  const { getAds } = useAds();

  // Perform search with filters
  const search = async (
    filters: SearchFilters = {},
    page = 1,
    limit = 20
  ): Promise<SearchResultTemp> => {
    const offset = (page - 1) * limit;

    try {
      // Convert search filters to ad filters
      const adFilters = {
        search: filters.query,
        category: filters.category,
        location: filters.location,
        minPrice: filters.minPrice,
        maxPrice: filters.maxPrice,
      };

      const ads = await getAds(adFilters, limit + 1, offset); // Get one extra to check if there are more

      const hasMore = ads.length > limit;
      const results = hasMore ? ads.slice(0, limit) : ads;

      // Apply sorting if specified
      if (filters.sortBy) {
        results.sort((a, b) => {
          let aValue: any = a[filters.sortBy!];
          let bValue: any = b[filters.sortBy!];

          // Handle different data types
          if (filters.sortBy === "price") {
            aValue = Number(aValue);
            bValue = Number(bValue);
          } else if (filters.sortBy === "created_at") {
            aValue = new Date(aValue).getTime();
            bValue = new Date(bValue).getTime();
          } else {
            aValue = String(aValue).toLowerCase();
            bValue = String(bValue).toLowerCase();
          }

          if (filters.sortOrder === "desc") {
            return bValue > aValue ? 1 : bValue < aValue ? -1 : 0;
          } else {
            return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
          }
        });
      }

      return {
        ads: results,
        total: results.length, // Note: This is not the total count, just current page count
        hasMore,
      };
    } catch (error) {
      console.error("Error performing search:", error);
      return {
        ads: [],
        total: 0,
        hasMore: false,
      };
    }
  };

  // Get search suggestions based on query
  const getSearchSuggestions = async (
    query: string,
    limit = 5
  ): Promise<string[]> => {
    if (!query || query.length < 2) {
      return [];
    }

    try {
      // This is a simplified version - in a real app you might want to store popular searches
      // or use a more sophisticated suggestion system
      const suggestions = [
        "Byt Bratislava",
        "Dom na predaj",
        "Pozemok",
        "Prenájom bytu",
        "Novostavba",
        "Garáž",
        "Kancelária",
        "Byt s balkónom",
        "Dom so záhradou",
        "Komerčné priestory",
      ];

      return suggestions
        .filter((suggestion) =>
          suggestion.toLowerCase().includes(query.toLowerCase())
        )
        .slice(0, limit);
    } catch (error) {
      console.error("Error getting search suggestions:", error);
      return [];
    }
  };

  // Build search URL with filters
  const buildSearchUrl = (filters: SearchFilters): string => {
    const params = new URLSearchParams();

    if (filters.query) params.set("q", filters.query);
    if (filters.category) params.set("category", filters.category);
    if (filters.location) params.set("location", filters.location);
    if (filters.minPrice !== undefined)
      params.set("minPrice", filters.minPrice.toString());
    if (filters.maxPrice !== undefined)
      params.set("maxPrice", filters.maxPrice.toString());
    if (filters.sortBy) params.set("sortBy", filters.sortBy);
    if (filters.sortOrder) params.set("sortOrder", filters.sortOrder);

    return `/ads?${params.toString()}`;
  };

  // Parse search URL to filters
  const parseSearchUrl = (url: string): SearchFilters => {
    const urlObj = new URL(url, "http://localhost");
    const params = urlObj.searchParams;

    return {
      query: params.get("q") || undefined,
      category: params.get("category") || undefined,
      location: params.get("location") || undefined,
      minPrice: params.get("minPrice")
        ? Number(params.get("minPrice"))
        : undefined,
      maxPrice: params.get("maxPrice")
        ? Number(params.get("maxPrice"))
        : undefined,
      sortBy:
        (params.get("sortBy") as "created_at" | "price" | "title") || undefined,
      sortOrder: (params.get("sortOrder") as "asc" | "desc") || undefined,
    };
  };

  // Get popular searches (mock data for now)
  const getPopularSearches = (): string[] => {
    return [
      "Byt Bratislava",
      "Dom na predaj",
      "Prenájom bytu",
      "Pozemok",
      "Novostavba",
      "Garáž",
      "Kancelária",
      "Byt s balkónom",
    ];
  };

  // Save search to history (localStorage)
  const saveSearchToHistory = (query: string) => {
    if (!query.trim()) return;

    try {
      const history = getSearchHistory();
      const updatedHistory = [
        query,
        ...history.filter((item) => item !== query),
      ].slice(0, 10);

      if (process.client) {
        localStorage.setItem("searchHistory", JSON.stringify(updatedHistory));
      }
    } catch (error) {
      console.error("Error saving search to history:", error);
    }
  };

  // Get search history from localStorage
  const getSearchHistory = (): string[] => {
    try {
      if (process.client) {
        const history = localStorage.getItem("searchHistory");
        return history ? JSON.parse(history) : [];
      }
      return [];
    } catch (error) {
      console.error("Error getting search history:", error);
      return [];
    }
  };

  // Clear search history
  const clearSearchHistory = () => {
    try {
      if (process.client) {
        localStorage.removeItem("searchHistory");
      }
    } catch (error) {
      console.error("Error clearing search history:", error);
    }
  };

  return {
    search,
    getSearchSuggestions,
    buildSearchUrl,
    parseSearchUrl,
    getPopularSearches,
    saveSearchToHistory,
    getSearchHistory,
    clearSearchHistory,
  };
};
