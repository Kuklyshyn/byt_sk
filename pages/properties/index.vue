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
// Client taken during setup (before any await) so it also works on the server
const supabase = useSupabaseClient();
const config = useRuntimeConfig();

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

  // Handle location parameter - use from urlFilters first, then from route.query
  if (urlFilters.location) {
    filters.value.location = urlFilters.location;
    filters.value.city = urlFilters.location;
  } else {
    const locationParam = route.query.location as string;
    if (locationParam) {
      const decodedLocation = decodeURIComponent(locationParam);

      filters.value.location = decodedLocation;
      filters.value.city = decodedLocation;
    }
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

// Load real estate properties from properties table with filters
const loadRealEstateProperties = async (
  filters: any,
  page: number,
  limit: number
) => {
  try {
    // Direct Supabase query to properties table
    let query = supabase.from("properties").select("*").eq("status", "active");

    // Apply filters
    if (filters.location || filters.city) {
      const locationFilter = filters.location || filters.city;

      // Search in city field (case insensitive)
      query = query.ilike("city", `%${locationFilter}%`);
    }

    if (filters.property_type && filters.property_type.length > 0) {
      query = query.in("property_type", filters.property_type);
    }

    if (filters.transaction_type) {
      query = query.eq("transaction_type", filters.transaction_type);
    }

    if (filters.min_price) {
      query = query.gte("price", filters.min_price);
    }

    if (filters.max_price) {
      query = query.lte("price", filters.max_price);
    }

    if (filters.min_area) {
      query = query.gte("area_total", filters.min_area);
    }

    if (filters.max_area) {
      query = query.lte("area_total", filters.max_area);
    }

    if (filters.rooms && filters.rooms.length > 0) {
      query = query.in("rooms", filters.rooms);
    }

    // Apply search query
    if (filters.search) {
      query = query.or(
        `title.ilike.%${filters.search}%,description.ilike.%${filters.search}%,city.ilike.%${filters.search}%`
      );
    }

    // Apply sorting
    if (filters.sortBy) {
      const sortOrder = filters.sortOrder === "desc" ? false : true;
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

    if (!properties || properties.length === 0) {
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

    const propertiesResult = await loadRealEstateProperties(
      searchFilters,
      page,
      ITEMS_PER_PAGE
    );

    if (reset) {
      properties.value = propertiesResult.properties;
      currentPage.value = 1;
    } else {
      properties.value.push(...propertiesResult.properties);
    }

    hasMore.value = propertiesResult.hasMore;
    totalProperties.value = propertiesResult.properties.length; // This is current page count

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

// Initial load happens on the server, so crawlers and users get listings in the first response
parseUrlParams();
const { data: initialResult } = await useAsyncData(
  `properties:${route.fullPath}`,
  () =>
    loadRealEstateProperties(
      {
        ...filters.value,
        search: searchQuery.value || undefined,
        sortBy: sortBy.value.replace("_desc", ""),
        sortOrder: sortBy.value.endsWith("_desc") ? "desc" : "asc",
      },
      1,
      ITEMS_PER_PAGE
    )
);
properties.value = initialResult.value?.properties ?? [];
hasMore.value = initialResult.value?.hasMore ?? false;
totalProperties.value = properties.value.length;

// SEO: landing pages for type / deal / city get their own title and canonical;
// free-text searches are kept out of the index.
const typeNames: Record<string, string> = {
  apartment: "Byty",
  house: "Domy",
  land: "Pozemky",
  commercial: "Komerčné nehnuteľnosti",
  garage: "Garáže",
};

const seo = computed(() => {
  const type = filters.value.property_type?.length === 1
    ? typeNames[filters.value.property_type[0] as string]
    : undefined;
  const deal =
    filters.value.transaction_type === "rent"
      ? "na prenájom"
      : filters.value.transaction_type === "sale"
      ? "na predaj"
      : "";
  const city = (filters.value.city || filters.value.location || "").trim();

  const subject = type || "Nehnuteľnosti";
  const title = [subject, deal, city ? `v lokalite ${city}` : ""]
    .filter(Boolean)
    .join(" ");

  const params = new URLSearchParams();
  if (type) params.set("property_type", filters.value.property_type![0] as string);
  if (filters.value.transaction_type)
    params.set("transaction_type", filters.value.transaction_type as string);
  if (city) params.set("location", city);
  const query = params.toString();

  return {
    title: `${title} | Topbyt`,
    description: `${title}: aktuálne ponuky bytov, domov a pozemkov na Slovensku. Ceny, fotky a kontakt na predajcu. Inzercia zdarma na Topbyt.sk.`,
    canonical: `${config.public.siteUrl}/properties${query ? "?" + query : ""}`,
    indexable: !searchQuery.value.trim() && properties.value.length > 0,
  };
});

useHead(() => ({
  title: seo.value.title,
  meta: [
    { name: "description", content: seo.value.description },
    { name: "robots", content: seo.value.indexable ? "index, follow" : "noindex, follow" },
    { property: "og:title", content: seo.value.title },
    { property: "og:description", content: seo.value.description },
    { property: "og:url", content: seo.value.canonical },
  ],
  link: [{ key: "canonical", rel: "canonical", href: seo.value.canonical }],
}));
</script>
