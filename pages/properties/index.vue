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
          <div class="mb-6">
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
  const urlFilters = parsePropertySearchUrl(route.fullPath);
  filters.value = urlFilters;

  if (urlFilters.search) {
    searchQuery.value = urlFilters.search;
  }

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

// Load real estate properties from properties table - simplified version
const loadRealEstateProperties = async (
  filters: any,
  page: number,
  limit: number
) => {
  try {
    console.log("🔍 Starting to load properties...");

    // Direct Supabase query to properties table
    const supabase = useSupabaseClient();
    const { data: properties, error } = await supabase
      .from("properties")
      .select("*")
      .eq("status", "active")
      .limit(limit);

    if (error) {
      console.error("❌ Supabase error:", error);
      return { properties: [], hasMore: false, total: 0 };
    }

    console.log(
      "✅ Raw properties from Supabase:",
      properties?.length || 0,
      properties
    );

    if (!properties || properties.length === 0) {
      console.log("⚠️ No properties found in database");
      return { properties: [], hasMore: false, total: 0 };
    }

    return {
      properties: properties,
      hasMore: false,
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

    // Load only from ads table for now
    console.log("🚀 Loading properties with filters:", searchFilters);

    const propertiesResult = await loadRealEstateProperties(
      searchFilters,
      page,
      ITEMS_PER_PAGE
    );

    // Use properties results
    let combinedProperties = [...propertiesResult.properties];

    // Debug logging
    console.log(
      "📊 Properties from properties table:",
      propertiesResult.properties.length
    );
    console.log("📋 Final combined properties:", combinedProperties.length);
    console.log("📄 Combined properties data:", combinedProperties);

    // Sort combined results
    if (searchFilters.sortBy) {
      combinedProperties.sort((a, b) => {
        let aValue: any = a[searchFilters.sortBy!];
        let bValue: any = b[searchFilters.sortBy!];

        if (
          searchFilters.sortBy === "price" ||
          searchFilters.sortBy === "area_total"
        ) {
          aValue = Number(aValue) || 0;
          bValue = Number(bValue) || 0;
        } else if (searchFilters.sortBy === "created_at") {
          aValue = new Date(aValue).getTime();
          bValue = new Date(bValue).getTime();
        }

        if (searchFilters.sortOrder === "desc") {
          return bValue - aValue;
        }
        return aValue - bValue;
      });
    }

    // Paginate combined results
    const startIndex = (page - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;
    const paginatedProperties = combinedProperties.slice(startIndex, endIndex);

    if (reset) {
      properties.value = paginatedProperties;
      currentPage.value = 1;
    } else {
      properties.value.push(...paginatedProperties);
    }

    hasMore.value = combinedProperties.length > endIndex;
    totalProperties.value = combinedProperties.length;

    // Debug final state
    console.log("Final properties.value:", properties.value.length);
    console.log("Final properties data:", properties.value);
    console.log("Total properties:", totalProperties.value);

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
});

// SEO
const { setPropertyListingSEO } = useSEO();
onMounted(() => {
  setPropertyListingSEO();
});
</script>
