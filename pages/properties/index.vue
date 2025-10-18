<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader />

    <!-- Main Content -->
    <div class="max-w-7xl mx-auto px-4 py-8">
      <!-- Page Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          Nehnuteľnosti na Slovensku
        </h1>
        <p class="text-gray-600">
          {{
            totalProperties > 0
              ? `Nájdených ${totalProperties} nehnuteľností`
              : "Hľadáme nehnuteľnosti..."
          }}
        </p>
      </div>

      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Filters Sidebar -->
        <div class="lg:w-80 flex-shrink-0">
          <div class="sticky top-8">
            <PropertyFilters v-model="filters" @apply="handleFiltersApply" />
          </div>
        </div>

        <!-- Properties List -->
        <div class="flex-1">
          <!-- Search Bar -->
          <div class="mb-6 space-y-4">
            <PropertySearchAutocomplete
              v-model="searchQuery"
              placeholder="Hľadať nehnuteľnosti..."
              @search="handleSearch"
              @suggestion-selected="handleSuggestionSelected"
            />
          </div>

          <!-- Sort Options -->
          <div class="flex items-center justify-between mb-6">
            <div class="flex items-center space-x-4">
              <span class="text-sm text-gray-600">Zoradiť podľa:</span>
              <select
                v-model="sortBy"
                @change="handleSortChange"
                class="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-sm"
              >
                <option value="created_at">Najnovšie</option>
                <option value="price">Cena (vzostupne)</option>
                <option value="price_desc">Cena (zostupne)</option>
                <option value="area_total">Plocha (vzostupne)</option>
                <option value="area_total_desc">Plocha (zostupne)</option>
              </select>
            </div>

            <!-- View Toggle -->
            <div class="flex items-center space-x-2">
              <button
                @click="viewMode = 'grid'"
                :class="[
                  'p-2 rounded-lg transition-colors',
                  viewMode === 'grid'
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50',
                ]"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
                  />
                </svg>
              </button>
              <button
                @click="viewMode = 'list'"
                :class="[
                  'p-2 rounded-lg transition-colors',
                  viewMode === 'list'
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50',
                ]"
              >
                <svg
                  class="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 6h16M4 10h16M4 14h16M4 18h16"
                  />
                </svg>
              </button>
            </div>
          </div>

          <!-- Properties Grid/List -->
          <div v-if="properties.length > 0">
            <!-- Grid View -->
            <div
              v-if="viewMode === 'grid'"
              class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              <AdCard
                v-for="property in properties"
                :key="property.id"
                :property="property"
              />
            </div>

            <!-- List View -->
            <div v-else class="space-y-4">
              <AdCard
                v-for="property in properties"
                :key="property.id"
                :property="property"
                :list-view="true"
              />
            </div>

            <!-- Load More Button -->
            <div v-if="hasMore" class="text-center mt-8">
              <button
                @click="loadMore"
                :disabled="isLoading"
                class="px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <span v-if="isLoading" class="flex items-center">
                  <svg
                    class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      class="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      stroke-width="4"
                    ></circle>
                    <path
                      class="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Načítavam...
                </span>
                <span v-else>Načítať viac</span>
              </button>
            </div>
          </div>

          <!-- Loading State -->
          <div
            v-else-if="isLoading"
            class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6"
          >
            <div
              v-for="i in 6"
              :key="i"
              class="bg-white rounded-2xl h-80 animate-pulse"
            ></div>
          </div>

          <!-- Empty State -->
          <div v-else class="text-center py-12">
            <div class="text-gray-400 mb-4">
              <svg
                class="w-16 h-16 mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M8 5a2 2 0 012-2h4a2 2 0 012 2v2H8V5z"
                />
              </svg>
            </div>
            <h3 class="text-lg font-semibold text-gray-900 mb-2">
              Žiadne nehnuteľnosti nenájdené
            </h3>
            <p class="text-gray-600 mb-4">
              Skúste zmeniť filtre alebo vyhľadávacie kritériá
            </p>
            <button
              @click="clearFilters"
              class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              Vymazať filtre
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
import type { PropertyFilters, RealEstateProperty } from "~/types";

// Page meta
definePageMeta({
  layout: false,
});

// Composables
const route = useRoute();
const router = useRouter();
const { searchProperties, parsePropertySearchUrl, buildPropertySearchUrl } =
  usePropertySearch();
const { getAds } = useAds();

// Component state
const properties = ref<RealEstateProperty[]>([]);
const filters = ref<PropertyFilters>({});
const searchQuery = ref("");
const sortBy = ref("created_at");
const viewMode = ref<"grid" | "list">("grid");
const isLoading = ref(false);
const hasMore = ref(false);
const totalProperties = ref(0);
const currentPage = ref(1);

const ITEMS_PER_PAGE = 12;

// Parse URL parameters on mount
const parseUrlParams = () => {
  console.log("🔍 Parsing URL params from:", route.fullPath);
  console.log("🔍 Route query:", route.query);

  const urlFilters = parsePropertySearchUrl(route.fullPath);
  console.log("🔍 Parsed URL filters:", urlFilters);
  filters.value = urlFilters;

  if (urlFilters.search) {
    searchQuery.value = urlFilters.search;
  }

  // Handle location parameter - use from urlFilters first, then from route.query
  if (urlFilters.location) {
    console.log("📍 Setting location from urlFilters:", urlFilters.location);
    filters.value.location = urlFilters.location;
    filters.value.city = urlFilters.location;
  } else {
    const locationParam = route.query.location as string;
    if (locationParam) {
      const decodedLocation = decodeURIComponent(locationParam);
      console.log("📍 Raw locationParam:", locationParam);
      console.log("📍 Decoded location:", decodedLocation);
      console.log("📍 Setting location from route.query:", decodedLocation);
      filters.value.location = decodedLocation;
      filters.value.city = decodedLocation;
    }
  }

  console.log("📍 Final filters:", filters.value);

  // Handle sort parameter
  const sortParam = route.query.sort as string;
  if (sortParam) {
    sortBy.value = sortParam;
  }
};

// Update URL when filters change
const updateUrl = () => {
  const searchFilters = {
    ...filters.value,
    search: searchQuery.value || undefined,
    sortBy: sortBy.value !== "created_at" ? sortBy.value : undefined,
    sortOrder: sortBy.value.endsWith("_desc") ? "desc" : "asc",
  };

  const url = buildPropertySearchUrl(searchFilters);
  router.replace(url);
};

// Load real estate properties from properties table with filters
const loadRealEstateProperties = async (
  filters: any,
  page: number,
  limit: number
) => {
  try {
    console.log("🔍 Starting to load properties with filters:", filters);

    // Direct Supabase query to properties table
    const supabase = useSupabaseClient();
    let query = supabase.from("properties").select("*").eq("status", "active");

    // Apply filters
    if (filters.location || filters.city) {
      const locationFilter = filters.location || filters.city;
      console.log("📍 Applying location filter:", locationFilter);

      // Search in city field (case insensitive)
      query = query.ilike("city", `%${locationFilter}%`);
    }

    if (filters.property_type && filters.property_type.length > 0) {
      console.log("🏠 Applying property_type filter:", filters.property_type);
      query = query.in("property_type", filters.property_type);
    }

    if (filters.transaction_type) {
      console.log(
        "💰 Applying transaction_type filter:",
        filters.transaction_type
      );
      query = query.eq("transaction_type", filters.transaction_type);
    }

    if (filters.min_price) {
      console.log("💵 Applying min_price filter:", filters.min_price);
      query = query.gte("price", filters.min_price);
    }

    if (filters.max_price) {
      console.log("💵 Applying max_price filter:", filters.max_price);
      query = query.lte("price", filters.max_price);
    }

    if (filters.min_area) {
      console.log("📐 Applying min_area filter:", filters.min_area);
      query = query.gte("area_total", filters.min_area);
    }

    if (filters.max_area) {
      console.log("📐 Applying max_area filter:", filters.max_area);
      query = query.lte("area_total", filters.max_area);
    }

    if (filters.rooms && filters.rooms.length > 0) {
      console.log("🚪 Applying rooms filter:", filters.rooms);
      query = query.in("rooms", filters.rooms);
    }

    // Apply search query
    if (filters.search) {
      console.log("🔍 Applying search filter:", filters.search);
      query = query.or(
        `title.ilike.%${filters.search}%,description.ilike.%${filters.search}%,city.ilike.%${filters.search}%`
      );
    }

    // Apply sorting
    if (filters.sortBy) {
      const sortOrder = filters.sortOrder === "desc" ? false : true;
      console.log(
        "📊 Applying sort:",
        filters.sortBy,
        sortOrder ? "asc" : "desc"
      );
      query = query.order(filters.sortBy, { ascending: sortOrder });
    } else {
      query = query.order("created_at", { ascending: false });
    }

    // Apply pagination
    const offset = (page - 1) * limit;
    query = query.range(offset, offset + limit - 1);

    const { data: properties, error } = await query;

    if (error) {
      console.error("❌ Supabase error:", error);
      return { properties: [], hasMore: false, total: 0 };
    }

    console.log(
      "✅ Filtered properties from Supabase:",
      properties?.length || 0,
      properties
    );

    if (!properties || properties.length === 0) {
      console.log("⚠️ No properties found matching filters");
      return { properties: [], hasMore: false, total: 0 };
    }

    return {
      properties: properties,
      hasMore: properties.length === limit, // If we got full page, there might be more
      total: properties.length,
    };
  } catch (error) {
    console.error("❌ Error loading real estate properties:", error);
    return { properties: [], hasMore: false, total: 0 };
  }
};

// Load properties
const loadProperties = async (reset = true) => {
  if (isLoading.value) return;

  isLoading.value = true;

  try {
    const page = reset ? 1 : currentPage.value;
    const searchFilters = {
      ...filters.value,
      search: searchQuery.value || undefined,
      sortBy: sortBy.value.replace("_desc", "") as any,
      sortOrder: sortBy.value.endsWith("_desc") ? "desc" : ("asc" as any),
    };

    console.log("🚀 Loading properties with filters:", searchFilters);

    const propertiesResult = await loadRealEstateProperties(
      searchFilters,
      page,
      ITEMS_PER_PAGE
    );

    // Debug logging
    console.log("📊 Properties loaded:", propertiesResult.properties.length);
    console.log("📄 Properties data:", propertiesResult.properties);

    if (reset) {
      properties.value = propertiesResult.properties;
      currentPage.value = 1;
    } else {
      properties.value.push(...propertiesResult.properties);
    }

    hasMore.value = propertiesResult.hasMore;
    totalProperties.value = propertiesResult.properties.length; // This is current page count

    // Debug final state
    console.log("Final properties.value:", properties.value.length);
    console.log("Has more:", hasMore.value);

    if (!reset) {
      currentPage.value++;
    }
  } catch (error) {
    console.error("Error loading properties:", error);
  } finally {
    isLoading.value = false;
  }
};

// Handle filters apply
const handleFiltersApply = (newFilters: PropertyFilters) => {
  console.log("🔧 Properties page - Filters applied:", newFilters);
  filters.value = newFilters;
  updateUrl();
  loadProperties(true);
};

// Handle search
const handleSearch = (query: string) => {
  searchQuery.value = query;
  updateUrl();
  loadProperties(true);
};

// Handle suggestion selected
const handleSuggestionSelected = (suggestion: any) => {
  if (suggestion.type === "property_type") {
    filters.value.property_type = [suggestion.value];
  } else if (suggestion.type === "location") {
    filters.value.city = suggestion.value;
  } else {
    searchQuery.value = suggestion.value;
  }

  updateUrl();
  loadProperties(true);
};

// Handle sort change
const handleSortChange = () => {
  updateUrl();
  loadProperties(true);
};

// Load more properties
const loadMore = () => {
  loadProperties(false);
};

// Clear filters
const clearFilters = () => {
  filters.value = {};
  searchQuery.value = "";
  sortBy.value = "created_at";
  updateUrl();
  loadProperties(true);
};

// Watch route changes
watch(
  () => route.query,
  () => {
    parseUrlParams();
    loadProperties(true);
  },
  { deep: true }
);

// Initialize
onMounted(() => {
  parseUrlParams();
  loadProperties(true);

  // Debug selectedLocation after parsing
  nextTick(() => {
    console.log("🔍 After parseUrlParams - filters:", filters.value);
  });
});

// SEO
const { setPropertyListingSEO } = useSEO();
onMounted(() => {
  setPropertyListingSEO();
});
</script>
