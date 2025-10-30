<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader />

    <!-- Breadcrumb -->
    <div class="bg-white border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 py-3">
        <nav class="flex items-center space-x-2 text-sm">
          <NuxtLink to="/" class="text-gray-500 hover:text-gray-700"
            >Domov</NuxtLink
          >
          <svg
            class="w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
          <NuxtLink to="/ads" class="text-gray-500 hover:text-gray-700"
            >Inzeráty</NuxtLink
          >
          <svg
            class="w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            />
          </svg>
          <span class="text-gray-900 font-medium">{{ categoryName }}</span>
        </nav>
      </div>
    </div>

    <!-- Main content -->
    <main class="max-w-7xl mx-auto px-4 py-8">
      <!-- Category Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          {{ categoryName }}
        </h1>
        <p class="text-gray-600">
          {{ totalCount > 0 ? `${totalCount} inzerátov` : "Žiadne inzeráty" }} v
          tejto kategórii
        </p>
      </div>

      <!-- Search and Filters -->
      <div class="bg-white rounded-lg shadow-sm p-6 mb-8">
        <form @submit.prevent="handleSearch" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <!-- Search Query -->
            <div class="md:col-span-2">
              <label
                for="search"
                class="block text-sm font-medium text-gray-700 mb-1"
              >
                Hľadať v kategórii
              </label>
              <input
                id="search"
                v-model="searchForm.query"
                type="text"
                :placeholder="`Hľadať v ${categoryName.toLowerCase()}...`"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <!-- Location Filter -->
            <div>
              <LocationSelector v-model="searchForm.location" />
            </div>
          </div>

          <!-- Price Range -->
          <div class="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
            <div>
              <label
                for="minPrice"
                class="block text-sm font-medium text-gray-700 mb-1"
              >
                Cena od (€)
              </label>
              <input
                id="minPrice"
                v-model.number="searchForm.minPrice"
                type="number"
                min="0"
                step="0.01"
                placeholder="0"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <div>
              <label
                for="maxPrice"
                class="block text-sm font-medium text-gray-700 mb-1"
              >
                Cena do (€)
              </label>
              <input
                id="maxPrice"
                v-model.number="searchForm.maxPrice"
                type="number"
                min="0"
                step="0.01"
                placeholder="Bez limitu"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            <!-- Sort -->
            <div>
              <label
                for="sort"
                class="block text-sm font-medium text-gray-700 mb-1"
              >
                Zoradiť podľa
              </label>
              <select
                id="sort"
                v-model="searchForm.sortBy"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                <option value="created_at_desc">Najnovšie</option>
                <option value="created_at_asc">Najstaršie</option>
                <option value="price_asc">Cena: od najnižšej</option>
                <option value="price_desc">Cena: od najvyššej</option>
              </select>
            </div>

            <div class="flex gap-2">
              <button
                type="submit"
                class="flex-1 bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium transition-colors"
              >
                Hľadať
              </button>
              <button
                type="button"
                @click="clearSearch"
                class="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors"
              >
                Vymazať
              </button>
            </div>
          </div>
        </form>

        <!-- Active Filters Display -->
        <div v-if="hasActiveFilters" class="mt-4 flex flex-wrap gap-2">
          <span class="text-sm text-gray-600">Aktívne filtre:</span>
          <span
            v-if="searchForm.query"
            class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800"
          >
            "{{ searchForm.query }}"
            <button
              @click="
                searchForm.query = '';
                handleSearch();
              "
              class="ml-1 hover:text-orange-900"
            >
              ×
            </button>
          </span>
          <span
            v-if="searchForm.location"
            class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800"
          >
            {{ searchForm.location }}
            <button
              @click="
                searchForm.location = '';
                handleSearch();
              "
              class="ml-1 hover:text-green-900"
            >
              ×
            </button>
          </span>
          <span
            v-if="searchForm.minPrice || searchForm.maxPrice"
            class="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800"
          >
            {{ formatPriceRange() }}
            <button
              @click="
                searchForm.minPrice = null;
                searchForm.maxPrice = null;
                handleSearch();
              "
              class="ml-1 hover:text-purple-900"
            >
              ×
            </button>
          </span>
        </div>
      </div>

      <!-- Loading state -->
      <div
        v-if="isLoading"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <div
          v-for="i in 8"
          :key="i"
          class="bg-white rounded-lg shadow-sm overflow-hidden animate-pulse"
        >
          <div class="h-48 bg-gray-200"></div>
          <div class="p-4 space-y-3">
            <div class="h-4 bg-gray-200 rounded w-3/4"></div>
            <div class="h-4 bg-gray-200 rounded w-1/2"></div>
            <div class="h-6 bg-gray-200 rounded w-1/3"></div>
          </div>
        </div>
      </div>

      <!-- Error state -->
      <div v-else-if="error" class="text-center py-12">
        <div class="text-red-500 mb-4">
          <svg
            class="w-12 h-12 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>
        <h2 class="text-xl font-semibold text-gray-900 mb-2">
          Chyba pri načítavaní
        </h2>
        <p class="text-gray-600 mb-4">{{ error }}</p>
        <button
          @click="loadAds"
          class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          Skúsiť znovu
        </button>
      </div>

      <!-- Ads grid -->
      <div
        v-else-if="ads.length > 0"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AdCard v-for="ad in ads" :key="ad.id" :ad="ad" />
      </div>

      <!-- Empty state -->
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
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
            />
          </svg>
        </div>
        <h2 class="text-xl font-semibold text-gray-900 mb-2">
          Žiadne inzeráty v tejto kategórii
        </h2>
        <p class="text-gray-600 mb-4">
          Zatiaľ tu nie sú žiadne inzeráty v kategórii {{ categoryName }}.
        </p>
        <NuxtLink
          to="/create-ad"
          class="inline-flex items-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          Pridať prvý inzerát
        </NuxtLink>
      </div>

      <!-- Load more button -->
      <div v-if="ads.length > 0 && hasMore" class="text-center mt-8">
        <button
          @click="loadMore"
          :disabled="isLoadingMore"
          class="px-6 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
        >
          {{ isLoadingMore ? "Načítavam..." : "Načítať viac" }}
        </button>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import type { Advertisement } from "~/composables/useAds";

// Enable SSR for SEO
definePageMeta({
  layout: false,
  ssr: true,
});

// Route params
const route = useRoute();
const categorySlug = route.params.slug as string;

// Composables
const { getAds, formatPrice } = useAds();
const { getCategoryBySlug } = useCategories();

// Component state
const isLoading = ref(true);
const isLoadingMore = ref(false);
const error = ref("");
const ads = ref<Advertisement[]>([]);
const totalCount = ref(0);
const hasMore = ref(true);
const currentOffset = ref(0);
const pageSize = 20;

// Category info
const categoryName = ref("");
const categoryId = ref("");

// Search state
const searchForm = reactive({
  query: "",
  location: "",
  minPrice: null as number | null,
  maxPrice: null as number | null,
  sortBy: "created_at_desc",
});

// Computed
const hasActiveFilters = computed(() => {
  return !!(
    searchForm.query ||
    searchForm.location ||
    searchForm.minPrice ||
    searchForm.maxPrice
  );
});

// Load category info
const loadCategory = async () => {
  try {
    const category = await getCategoryBySlug(categorySlug);
    if (!category) {
      throw new Error("Kategória nebola nájdená");
    }
    categoryName.value = category.name;
    categoryId.value = category.id;
  } catch (err: any) {
    console.error("Error loading category:", err);
    error.value = err.message || "Nastala chyba pri načítavaní kategórie";
  }
};

// Load ads
const loadAds = async (append = false) => {
  try {
    if (!append) {
      isLoading.value = true;
      currentOffset.value = 0;
    } else {
      isLoadingMore.value = true;
    }

    error.value = "";

    // Build filters
    const filters: any = {
      category: categoryId.value,
    };

    if (searchForm.query.trim()) {
      filters.search = searchForm.query.trim();
    }

    if (searchForm.location.trim()) {
      filters.location = searchForm.location.trim();
    }

    if (searchForm.minPrice !== null && searchForm.minPrice > 0) {
      filters.minPrice = searchForm.minPrice;
    }

    if (searchForm.maxPrice !== null && searchForm.maxPrice > 0) {
      filters.maxPrice = searchForm.maxPrice;
    }

    // Add sorting
    if (searchForm.sortBy) {
      const [field, direction] = searchForm.sortBy.split("_");
      filters.sortBy = field;
      filters.sortOrder = direction;
    }

    const newAds = await getAds(filters, pageSize, currentOffset.value);

    if (append) {
      ads.value.push(...newAds);
    } else {
      ads.value = newAds;
    }

    // Check if there are more ads to load
    hasMore.value = newAds.length === pageSize;
    currentOffset.value += newAds.length;

    // Update total count (this would ideally come from the API)
    if (!append) {
      totalCount.value = newAds.length;
    }
  } catch (err: any) {
    console.error("Error loading ads:", err);
    error.value = err.message || "Nastala chyba pri načítavaní inzerátov";
  } finally {
    isLoading.value = false;
    isLoadingMore.value = false;
  }
};

// Handle search
const handleSearch = () => {
  loadAds(false);
};

// Clear search
const clearSearch = () => {
  searchForm.query = "";
  searchForm.location = "";
  searchForm.minPrice = null;
  searchForm.maxPrice = null;
  searchForm.sortBy = "created_at_desc";
  loadAds(false);
};

// Load more ads
const loadMore = () => {
  if (!isLoadingMore.value && hasMore.value) {
    loadAds(true);
  }
};

// Format price range for filter display
const formatPriceRange = () => {
  if (searchForm.minPrice && searchForm.maxPrice) {
    return `${formatPrice(searchForm.minPrice)} - ${formatPrice(
      searchForm.maxPrice
    )}`;
  } else if (searchForm.minPrice) {
    return `od ${formatPrice(searchForm.minPrice)}`;
  } else if (searchForm.maxPrice) {
    return `do ${formatPrice(searchForm.maxPrice)}`;
  }
  return "";
};

// Load data on mount
onMounted(async () => {
  await loadCategory();
  if (categoryId.value) {
    await loadAds();
  }
});

// Watch for route changes
watch(
  () => route.params.slug,
  async (newSlug) => {
    if (newSlug && newSlug !== categorySlug) {
      await loadCategory();
      if (categoryId.value) {
        await loadAds();
      }
    }
  }
);

// Set page title
useHead({
  title: computed(() =>
    categoryName.value ? `${categoryName.value} - Topbyt` : "Kategória - Topbyt"
  ),
  meta: [
    {
      name: "description",
      content: computed(
        () =>
          `Nájdite ${categoryName.value.toLowerCase()} inzeráty na Topbyt. ${
            totalCount.value
          } inzerátov v tejto kategórii.`
      ),
    },
  ],
});
</script>
