// Property search functionality composable
// Provides advanced search and filtering capabilities for real estate properties

import type {
  PropertyFilters,
  RealEstateProperty,
  PropertySearchResult,
  PropertyType,
  TransactionType,
  PropertyCondition,
  PropertyFeature,
} from "~/types";

export interface PropertySearchFilters extends PropertyFilters {
  sortBy?: "created_at" | "price" | "area_total" | "title";
  sortOrder?: "asc" | "desc";
}

export const usePropertySearch = () => {
  const { getProperties } = useRealEstate();

  // Perform property search with filters
  const searchProperties = async (
    filters: PropertySearchFilters = {},
    page = 1,
    limit = 20
  ): Promise<PropertySearchResult> => {
    const offset = (page - 1) * limit;

    try {
      // Get one extra to check if there are more
      const properties = await getProperties(filters, limit + 1, offset);

      const hasMore = properties.length > limit;
      const results = hasMore ? properties.slice(0, limit) : properties;

      // Apply client-side sorting if specified (for complex sorting not handled by DB)
      if (filters.sortBy && filters.sortBy !== "created_at") {
        results.sort((a, b) => {
          let aValue: any = a[filters.sortBy!];
          let bValue: any = b[filters.sortBy!];

          // Handle different data types
          if (filters.sortBy === "price" || filters.sortBy === "area_total") {
            aValue = Number(aValue) || 0;
            bValue = Number(bValue) || 0;
          } else if (filters.sortBy === "created_at") {
            aValue = new Date(aValue).getTime();
            bValue = new Date(bValue).getTime();
          } else {
            aValue = String(aValue || "").toLowerCase();
            bValue = String(bValue || "").toLowerCase();
          }

          if (filters.sortOrder === "desc") {
            return bValue > aValue ? 1 : bValue < aValue ? -1 : 0;
          } else {
            return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
          }
        });
      }

      return {
        properties: results,
        total: results.length, // Note: This is current page count, not total DB count
        hasMore,
        filters,
      };
    } catch (error) {
      console.error("Error performing property search:", error);
      return {
        properties: [],
        total: 0,
        hasMore: false,
        filters,
      };
    }
  };

  // Get search suggestions based on query
  const getPropertySearchSuggestions = async (
    query: string,
    limit = 8
  ): Promise<Array<{ type: string; label: string; value: string }>> => {
    if (!query || query.length < 2) {
      return [];
    }

    const suggestions: Array<{ type: string; label: string; value: string }> =
      [];

    try {
      // Property type suggestions
      const propertyTypes = [
        { id: "apartment", name: "Byty" },
        { id: "house", name: "Domy" },
        { id: "land", name: "Pozemky" },
        { id: "commercial", name: "Komerčné nehnuteľnosti" },
        { id: "garage", name: "Garáže" },
      ];

      propertyTypes.forEach((type) => {
        if (type.name.toLowerCase().includes(query.toLowerCase())) {
          suggestions.push({
            type: "property_type",
            label: type.name,
            value: type.id,
          });
        }
      });

      // Location suggestions (Slovak cities)
      const popularCities = [
        "Bratislava",
        "Košice",
        "Prešov",
        "Žilina",
        "Banská Bystrica",
        "Nitra",
        "Trnava",
        "Trenčín",
        "Martin",
        "Poprad",
      ];

      popularCities.forEach((city) => {
        if (city.toLowerCase().includes(query.toLowerCase())) {
          suggestions.push({
            type: "location",
            label: city,
            value: city.toLowerCase(),
          });
        }
      });

      // Common search terms
      const commonTerms = [
        "byt",
        "dom",
        "pozemok",
        "garáž",
        "kancelária",
        "predaj",
        "prenájom",
        "novostavba",
        "centrum",
        "balkón",
        "terasa",
        "záhrada",
        "parkovanie",
      ];

      commonTerms.forEach((term) => {
        if (term.toLowerCase().includes(query.toLowerCase())) {
          suggestions.push({
            type: "query",
            label: term,
            value: term,
          });
        }
      });

      return suggestions.slice(0, limit);
    } catch (error) {
      console.error("Error getting property search suggestions:", error);
      return [];
    }
  };

  // Build search URL with filters
  const buildPropertySearchUrl = (filters: PropertySearchFilters): string => {
    const params = new URLSearchParams();

    if (filters.search) params.set("q", filters.search);
    if (filters.location) params.set("location", filters.location);
    if (filters.property_type && filters.property_type.length > 0) {
      params.set("property_type", filters.property_type.join(","));
    }
    if (filters.transaction_type)
      params.set("transaction_type", filters.transaction_type);
    if (filters.region) params.set("region", filters.region);
    if (filters.city) params.set("city", filters.city);
    if (filters.district) params.set("district", filters.district);
    if (filters.min_price !== undefined)
      params.set("min_price", filters.min_price.toString());
    if (filters.max_price !== undefined)
      params.set("max_price", filters.max_price.toString());
    if (filters.min_area !== undefined)
      params.set("min_area", filters.min_area.toString());
    if (filters.max_area !== undefined)
      params.set("max_area", filters.max_area.toString());
    if (filters.rooms && filters.rooms.length > 0) {
      params.set("rooms", filters.rooms.join(","));
    }
    if (filters.floor_min !== undefined)
      params.set("floor_min", filters.floor_min.toString());
    if (filters.floor_max !== undefined)
      params.set("floor_max", filters.floor_max.toString());
    if (filters.building_year_min !== undefined) {
      params.set("building_year_min", filters.building_year_min.toString());
    }
    if (filters.building_year_max !== undefined) {
      params.set("building_year_max", filters.building_year_max.toString());
    }
    if (filters.condition && filters.condition.length > 0) {
      params.set("condition", filters.condition.join(","));
    }
    if (filters.features && filters.features.length > 0) {
      params.set("features", filters.features.join(","));
    }
    if (filters.sortBy) params.set("sortBy", filters.sortBy);
    if (filters.sortOrder) params.set("sortOrder", filters.sortOrder);

    return `/properties?${params.toString()}`;
  };

  // Parse search URL to filters
  const parsePropertySearchUrl = (url: string): PropertySearchFilters => {
    const urlObj = new URL(url, "http://localhost");
    const params = urlObj.searchParams;

    const filters: PropertySearchFilters = {
      search: params.get("q") || undefined,
      location: params.get("location") || undefined,
      transaction_type:
        (params.get("transaction_type") as TransactionType) || undefined,
      region: params.get("region") || undefined,
      city: params.get("city") || undefined,
      district: params.get("district") || undefined,
      min_price: params.get("min_price")
        ? Number(params.get("min_price"))
        : undefined,
      max_price: params.get("max_price")
        ? Number(params.get("max_price"))
        : undefined,
      min_area: params.get("min_area")
        ? Number(params.get("min_area"))
        : undefined,
      max_area: params.get("max_area")
        ? Number(params.get("max_area"))
        : undefined,
      floor_min: params.get("floor_min")
        ? Number(params.get("floor_min"))
        : undefined,
      floor_max: params.get("floor_max")
        ? Number(params.get("floor_max"))
        : undefined,
      building_year_min: params.get("building_year_min")
        ? Number(params.get("building_year_min"))
        : undefined,
      building_year_max: params.get("building_year_max")
        ? Number(params.get("building_year_max"))
        : undefined,
      sortBy:
        (params.get("sortBy") as
          | "created_at"
          | "price"
          | "area_total"
          | "title") || undefined,
      sortOrder: (params.get("sortOrder") as "asc" | "desc") || undefined,
    };

    // Parse arrays
    if (params.get("property_type")) {
      filters.property_type = params
        .get("property_type")!
        .split(",") as PropertyType[];
    }

    if (params.get("rooms")) {
      filters.rooms = params.get("rooms")!.split(",").map(Number);
    }

    if (params.get("condition")) {
      filters.condition = params
        .get("condition")!
        .split(",") as PropertyCondition[];
    }

    if (params.get("features")) {
      filters.features = params
        .get("features")!
        .split(",") as PropertyFeature[];
    }

    return filters;
  };

  // Get popular property searches
  const getPopularPropertySearches = (): string[] => {
    return [
      "Byt Bratislava",
      "Dom na predaj",
      "Pozemok",
      "Prenájom bytu",
      "Novostavba",
      "Garáž",
      "Kancelária",
      "Byt s balkónom",
    ];
  };

  // Save search to history (localStorage)
  const savePropertySearchToHistory = (
    query: string,
    filters?: PropertySearchFilters
  ) => {
    if (!query.trim()) return;

    try {
      const searchItem = {
        query,
        filters,
        timestamp: new Date().toISOString(),
      };

      const history = getPropertySearchHistory();
      const updatedHistory = [
        searchItem,
        ...history.filter((item) => item.query !== query),
      ].slice(0, 10);

      if (process.client) {
        localStorage.setItem(
          "propertySearchHistory",
          JSON.stringify(updatedHistory)
        );
      }
    } catch (error) {
      console.error("Error saving property search to history:", error);
    }
  };

  // Get property search history from localStorage
  const getPropertySearchHistory = (): Array<{
    query: string;
    filters?: PropertySearchFilters;
    timestamp: string;
  }> => {
    try {
      if (process.client) {
        const history = localStorage.getItem("propertySearchHistory");
        return history ? JSON.parse(history) : [];
      }
      return [];
    } catch (error) {
      console.error("Error getting property search history:", error);
      return [];
    }
  };

  // Clear property search history
  const clearPropertySearchHistory = () => {
    try {
      if (process.client) {
        localStorage.removeItem("propertySearchHistory");
      }
    } catch (error) {
      console.error("Error clearing property search history:", error);
    }
  };

  // Get saved property searches (favorites)
  const getSavedPropertySearches = (): Array<{
    name: string;
    filters: PropertySearchFilters;
    id: string;
  }> => {
    try {
      if (process.client) {
        const saved = localStorage.getItem("savedPropertySearches");
        return saved ? JSON.parse(saved) : [];
      }
      return [];
    } catch (error) {
      console.error("Error getting saved property searches:", error);
      return [];
    }
  };

  // Save property search as favorite
  const savePropertySearch = (name: string, filters: PropertySearchFilters) => {
    try {
      const searchItem = {
        id: Date.now().toString(),
        name,
        filters,
        created_at: new Date().toISOString(),
      };

      const saved = getSavedPropertySearches();
      const updated = [...saved, searchItem];

      if (process.client) {
        localStorage.setItem("savedPropertySearches", JSON.stringify(updated));
      }

      return searchItem.id;
    } catch (error) {
      console.error("Error saving property search:", error);
      return null;
    }
  };

  // Remove saved property search
  const removeSavedPropertySearch = (id: string) => {
    try {
      const saved = getSavedPropertySearches();
      const updated = saved.filter((item) => item.id !== id);

      if (process.client) {
        localStorage.setItem("savedPropertySearches", JSON.stringify(updated));
      }
    } catch (error) {
      console.error("Error removing saved property search:", error);
    }
  };

  // Get property search filters summary for display
  const getPropertySearchSummary = (filters: PropertySearchFilters): string => {
    const parts: string[] = [];

    if (filters.property_type && filters.property_type.length > 0) {
      const { formatPropertyTypeName } = usePropertyCategories();
      const types = filters.property_type.map((type) =>
        formatPropertyTypeName(type)
      );
      parts.push(types.join(", "));
    }

    if (filters.transaction_type) {
      const { formatTransactionTypeName } = usePropertyCategories();
      parts.push(formatTransactionTypeName(filters.transaction_type));
    }

    if (filters.city) {
      parts.push(filters.city);
    } else if (filters.region) {
      parts.push(filters.region);
    }

    if (filters.min_price || filters.max_price) {
      const { formatPrice } = useRealEstate();
      if (filters.min_price && filters.max_price) {
        parts.push(
          `${formatPrice(filters.min_price)} - ${formatPrice(
            filters.max_price
          )}`
        );
      } else if (filters.min_price) {
        parts.push(`od ${formatPrice(filters.min_price)}`);
      } else if (filters.max_price) {
        parts.push(`do ${formatPrice(filters.max_price)}`);
      }
    }

    if (filters.rooms && filters.rooms.length > 0) {
      if (filters.rooms.length === 1) {
        parts.push(
          `${filters.rooms[0]} ${filters.rooms[0] === 1 ? "izba" : "izby"}`
        );
      } else {
        parts.push(`${filters.rooms.join(", ")} izieb`);
      }
    }

    return parts.join(" • ") || "Všetky nehnuteľnosti";
  };

  // Validate search filters
  const validatePropertySearchFilters = (
    filters: PropertySearchFilters
  ): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];

    // Validate price range
    if (filters.min_price !== undefined && filters.max_price !== undefined) {
      if (filters.min_price > filters.max_price) {
        errors.push("Minimálna cena nemôže byť vyššia ako maximálna");
      }
    }

    // Validate area range
    if (filters.min_area !== undefined && filters.max_area !== undefined) {
      if (filters.min_area > filters.max_area) {
        errors.push("Minimálna plocha nemôže byť väčšia ako maximálna");
      }
    }

    // Validate floor range
    if (filters.floor_min !== undefined && filters.floor_max !== undefined) {
      if (filters.floor_min > filters.floor_max) {
        errors.push("Minimálny poschodie nemôže byť vyšší ako maximálny");
      }
    }

    // Validate building year range
    if (
      filters.building_year_min !== undefined &&
      filters.building_year_max !== undefined
    ) {
      if (filters.building_year_min > filters.building_year_max) {
        errors.push("Minimálny rok výstavby nemôže byť vyšší ako maximálny");
      }
    }

    // Validate numeric values
    if (filters.min_price !== undefined && filters.min_price < 0) {
      errors.push("Minimálna cena nemôže byť záporná");
    }

    if (filters.min_area !== undefined && filters.min_area < 0) {
      errors.push("Minimálna plocha nemôže byť záporná");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  };

  return {
    // Search functions
    searchProperties,
    getPropertySearchSuggestions,
    buildPropertySearchUrl,
    parsePropertySearchUrl,
    getPopularPropertySearches,

    // Search history
    savePropertySearchToHistory,
    getPropertySearchHistory,
    clearPropertySearchHistory,

    // Saved searches
    getSavedPropertySearches,
    savePropertySearch,
    removeSavedPropertySearch,

    // Utilities
    getPropertySearchSummary,
    validatePropertySearchFilters,
  };
};
