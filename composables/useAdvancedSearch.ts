// Advanced search composable with enhanced filtering and sorting
// Provides comprehensive search functionality with Supabase integration

export interface SearchFiltersTemp {
  query?: string;
  category?: string;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  status?: string;
  sortBy?: "newest" | "oldest" | "price_asc" | "price_desc" | "relevance";
  userId?: string;
}

export interface SearchSuggestion {
  type: "category" | "location" | "query";
  value: string;
  label: string;
  count?: number;
}

export interface SearchResult {
  ads: Advertisement[];
  total: number;
  hasMore: boolean;
  suggestions?: SearchSuggestion[];
}

export const useAdvancedSearch = () => {
  const supabase = useSupabaseClient();
  const { $i18n } = useNuxtApp();

  // State
  const isLoading = ref(false);
  const searchHistory = ref<string[]>([]);
  const savedSearches = ref<SearchFiltersTemp[]>([]);

  // Get search suggestions based on query
  const getSearchSuggestions = async (
    query: string
  ): Promise<SearchSuggestion[]> => {
    if (!query || query.length < 2) return [];

    try {
      const suggestions: SearchSuggestion[] = [];

      // Get category suggestions
      const { data: categories } = await supabase
        .from("categories")
        .select("id, name")
        .ilike("name", `%${query}%`)
        .limit(5);

      if (categories) {
        categories.forEach((category) => {
          suggestions.push({
            type: "category",
            value: category.id,
            label: category.name,
          });
        });
      }

      // Get location suggestions from existing ads
      const { data: locations } = await supabase
        .from("ads")
        .select("location")
        .ilike("location", `%${query}%`)
        .limit(5);

      if (locations) {
        const uniqueLocations = [...new Set(locations.map((l) => l.location))];
        uniqueLocations.forEach((location) => {
          suggestions.push({
            type: "location",
            value: location,
            label: location,
          });
        });
      }

      // Get query suggestions from ad titles
      const { data: titles } = await supabase
        .from("ads")
        .select("title")
        .ilike("title", `%${query}%`)
        .eq("status", "ACTIVE")
        .limit(5);

      if (titles) {
        titles.forEach((ad) => {
          // Extract relevant words from title
          const words = ad.title.toLowerCase().split(" ");
          const relevantWords = words.filter(
            (word) => word.includes(query.toLowerCase()) && word.length > 2
          );

          relevantWords.forEach((word) => {
            if (!suggestions.find((s) => s.value === word)) {
              suggestions.push({
                type: "query",
                value: word,
                label: word,
              });
            }
          });
        });
      }

      return suggestions.slice(0, 10);
    } catch (error) {
      console.error("Error getting search suggestions:", error);
      return [];
    }
  };

  // Advanced search with multiple filters and sorting
  const searchAds = async (
    filters: SearchFiltersTemp,
    page: number = 1,
    limit: number = 20
  ): Promise<SearchResult> => {
    try {
      isLoading.value = true;

      let query = supabase
        .from("ads")
        .select(
          `
          *,
          profiles:user_id (
            id,
            name,
            picture
          )
        `,
          { count: "exact" }
        )
        .eq("status", filters.status || "ACTIVE");

      // Text search in title and description
      if (filters.query) {
        const searchTerms = filters.query
          .trim()
          .split(" ")
          .filter((term) => term.length > 0);

        if (searchTerms.length === 1) {
          // Single term search
          query = query.or(
            `title.ilike.%${searchTerms[0]}%,description.ilike.%${searchTerms[0]}%`
          );
        } else {
          // Multiple terms search - all terms must be present
          searchTerms.forEach((term) => {
            query = query.or(
              `title.ilike.%${term}%,description.ilike.%${term}%`
            );
          });
        }
      }

      // Category filter
      if (filters.category) {
        query = query.eq("category", filters.category);
      }

      // Location filter
      if (filters.location) {
        query = query.ilike("location", `%${filters.location}%`);
      }

      // Price range filter
      if (filters.minPrice !== undefined && filters.minPrice > 0) {
        query = query.gte("price", filters.minPrice);
      }
      if (filters.maxPrice !== undefined && filters.maxPrice > 0) {
        query = query.lte("price", filters.maxPrice);
      }

      // User filter (for "my ads" functionality)
      if (filters.userId) {
        query = query.eq("user_id", filters.userId);
      }

      // Sorting
      switch (filters.sortBy) {
        case "oldest":
          query = query.order("created_at", { ascending: true });
          break;
        case "price_asc":
          query = query.order("price", { ascending: true });
          break;
        case "price_desc":
          query = query.order("price", { ascending: false });
          break;
        case "relevance":
          // For relevance, we'll order by updated_at desc as a simple relevance score
          query = query.order("updated_at", { ascending: false });
          break;
        case "newest":
        default:
          query = query.order("created_at", { ascending: false });
          break;
      }

      // Pagination
      const from = (page - 1) * limit;
      const to = from + limit - 1;
      query = query.range(from, to);

      const { data, error, count } = await query;

      if (error) {
        throw error;
      }

      // Add to search history if there's a query
      if (filters.query && filters.query.trim()) {
        addToSearchHistory(filters.query.trim());
      }

      return {
        ads: data || [],
        total: count || 0,
        hasMore: (count || 0) > page * limit,
        suggestions: filters.query
          ? await getSearchSuggestions(filters.query)
          : undefined,
      };
    } catch (error) {
      console.error("Error searching ads:", error);
      return {
        ads: [],
        total: 0,
        hasMore: false,
      };
    } finally {
      isLoading.value = false;
    }
  };

  // Get popular search terms
  const getPopularSearches = async (): Promise<string[]> => {
    try {
      // Get most common words from ad titles
      const { data } = await supabase
        .from("ads")
        .select("title")
        .eq("status", "ACTIVE")
        .limit(100);

      if (!data) return [];

      // Extract and count words
      const wordCount: Record<string, number> = {};
      const commonWords = [
        "a",
        "an",
        "the",
        "and",
        "or",
        "but",
        "in",
        "on",
        "at",
        "to",
        "for",
        "of",
        "with",
        "by",
        "na",
        "v",
        "za",
        "pre",
        "od",
        "do",
        "so",
        "bez",
      ];

      data.forEach((ad) => {
        const words = ad.title.toLowerCase().split(/\s+/);
        words.forEach((word) => {
          const cleanWord = word.replace(/[^\w]/g, "");
          if (cleanWord.length > 2 && !commonWords.includes(cleanWord)) {
            wordCount[cleanWord] = (wordCount[cleanWord] || 0) + 1;
          }
        });
      });

      // Return top 10 most common words
      return Object.entries(wordCount)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 10)
        .map(([word]) => word);
    } catch (error) {
      console.error("Error getting popular searches:", error);
      return [];
    }
  };

  // Add to search history
  const addToSearchHistory = (query: string) => {
    const history = searchHistory.value;
    const index = history.indexOf(query);

    if (index > -1) {
      history.splice(index, 1);
    }

    history.unshift(query);

    // Keep only last 10 searches
    if (history.length > 10) {
      history.splice(10);
    }

    // Save to localStorage
    if (process.client) {
      localStorage.setItem("search_history", JSON.stringify(history));
    }
  };

  // Load search history from localStorage
  const loadSearchHistory = () => {
    if (process.client) {
      const saved = localStorage.getItem("search_history");
      if (saved) {
        try {
          searchHistory.value = JSON.parse(saved);
        } catch (error) {
          console.error("Error loading search history:", error);
        }
      }
    }
  };

  // Clear search history
  const clearSearchHistory = () => {
    searchHistory.value = [];
    if (process.client) {
      localStorage.removeItem("search_history");
    }
  };

  // Save search for later
  const saveSearch = async (filters: SearchFiltersTemp, name: string) => {
    const user = useSupabaseUser();
    if (!user.value?.id) return;

    try {
      const { error } = await supabase.from("saved_searches").insert({
        user_id: user.value.id,
        name,
        filters: JSON.stringify(filters),
        created_at: new Date().toISOString(),
      });

      if (error) throw error;

      // Update local state
      await loadSavedSearches();
    } catch (error) {
      console.error("Error saving search:", error);
      throw error;
    }
  };

  // Load saved searches
  const loadSavedSearches = async () => {
    const user = useSupabaseUser();
    if (!user.value?.id) return;

    try {
      const { data, error } = await supabase
        .from("saved_searches")
        .select("*")
        .eq("user_id", user.value.id)
        .order("created_at", { ascending: false });

      if (error) throw error;

      savedSearches.value = (data || []).map((search) => ({
        ...JSON.parse(search.filters),
        id: search.id,
        name: search.name,
      }));
    } catch (error) {
      console.error("Error loading saved searches:", error);
    }
  };

  // Delete saved search
  const deleteSavedSearch = async (searchId: string) => {
    try {
      const { error } = await supabase
        .from("saved_searches")
        .delete()
        .eq("id", searchId);

      if (error) throw error;

      // Update local state
      await loadSavedSearches();
    } catch (error) {
      console.error("Error deleting saved search:", error);
      throw error;
    }
  };

  // Get search result count without fetching ads
  const getSearchCount = async (filters: SearchFiltersTemp): Promise<number> => {
    try {
      let query = supabase
        .from("ads")
        .select("*", { count: "exact", head: true })
        .eq("status", filters.status || "ACTIVE");

      // Apply same filters as searchAds
      if (filters.query) {
        const searchTerms = filters.query
          .trim()
          .split(" ")
          .filter((term) => term.length > 0);
        if (searchTerms.length === 1) {
          query = query.or(
            `title.ilike.%${searchTerms[0]}%,description.ilike.%${searchTerms[0]}%`
          );
        } else {
          searchTerms.forEach((term) => {
            query = query.or(
              `title.ilike.%${term}%,description.ilike.%${term}%`
            );
          });
        }
      }

      if (filters.category) {
        query = query.eq("category", filters.category);
      }

      if (filters.location) {
        query = query.ilike("location", `%${filters.location}%`);
      }

      if (filters.minPrice !== undefined && filters.minPrice > 0) {
        query = query.gte("price", filters.minPrice);
      }

      if (filters.maxPrice !== undefined && filters.maxPrice > 0) {
        query = query.lte("price", filters.maxPrice);
      }

      if (filters.userId) {
        query = query.eq("user_id", filters.userId);
      }

      const { count, error } = await query;

      if (error) throw error;

      return count || 0;
    } catch (error) {
      console.error("Error getting search count:", error);
      return 0;
    }
  };

  // Initialize
  onMounted(() => {
    loadSearchHistory();
    loadSavedSearches();
  });

  return {
    // State
    isLoading: readonly(isLoading),
    searchHistory: readonly(searchHistory),
    savedSearches: readonly(savedSearches),

    // Methods
    searchAds,
    getSearchSuggestions,
    getPopularSearches,
    getSearchCount,
    addToSearchHistory,
    clearSearchHistory,
    saveSearch,
    loadSavedSearches,
    deleteSavedSearch,
  };
};
