<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader />
    <!-- Hero Section -->
    <section class="bg-gradient-to-br from-orange-500 to-orange-600 text-white">
      <div class="max-w-7xl mx-auto px-4 py-16">
        <div class="text-center">
          <h1
            class="text-3xl sm:text-4xl md:text-6xl font-bold mb-4 sm:mb-6 leading-tight"
          >
            Nehnuteľnosti na Slovensku<br />
            <span class="text-orange-200"
              >Predaj a prenájom nehnuteľností online</span
            >
          </h1>
          <p
            class="text-lg sm:text-xl md:text-2xl text-orange-100 mb-6 sm:mb-8 max-w-3xl mx-auto px-4"
          >
            Nehnuteľnosti zdarma – Topbyt.sk. Ponuky z celého Slovenska,
            hypotekárna kalkulačka a rady pre kupujúcich. Jednoducho, rýchlo a
            bezpečne.
          </p>

          <!-- Search Bar -->
          <div class="max-w-6xl mx-auto px-4">
            <div class="bg-white rounded-2xl shadow-2xl p-2 sm:p-3">
              <div class="flex flex-col sm:flex-row gap-2">
                <div class="flex-1">
                  <SearchAutocomplete
                    v-model="searchQuery"
                    placeholder="Čo hľadáte?"
                    class="[ &>div>input]:px-6 [&>div>input]:py-4 [&>div>input]:text-lg [&>div>input]:rounded-xl [&>div>input]:focus:ring-0"
                    @search="handleSearch"
                    @suggestion-selected="handleSuggestionSelected"
                  />
                </div>
                <div class="flex flex-col sm:flex-row gap-2">
                  <LocationSelector
                    v-model="searchLocation"
                    placeholder="Lokalita (napr. Bratislava, Košice...)"
                    @location-selected="handleLocationSelected"
                  />
                  <select
                    v-model="searchCategory"
                    class="px-3 py-3 sm:px-4 sm:py-4 text-gray-900 border rounded-xl focus:outline-none focus:ring-0 text-base"
                  >
                    <option value="">Všetky typy nehnuteľností</option>
                    <option
                      v-for="category in categories"
                      :key="category.id"
                      :value="category.id"
                    >
                      {{ category.name }}
                    </option>
                  </select>

                  <button
                    @click="handleSearch"
                    class="px-6 py-3 sm:px-8 sm:py-4 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold rounded-xl transition-colors touch-manipulation flex items-center justify-center"
                  >
                    <svg
                      class="w-5 h-5 sm:mr-2"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                    <span class="hidden sm:inline">Hľadať</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Popular Categories -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4">
        <div class="text-center mb-12">
          <h2 class="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Populárne kategórie
          </h2>
          <p class="text-lg text-gray-600">
            Vyberte si z najvyhľadávanejších kategórií nehnuteľností
          </p>
        </div>

        <div
          class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-6"
        >
          <NuxtLink
            v-for="category in popularCategories"
            :key="category.id"
            :to="`/properties?property_type=${category.id}`"
            class="group bg-white rounded-2xl shadow-sm hover:shadow-lg active:shadow-md transition-all duration-300 p-3 sm:p-6 text-center border border-gray-100 hover:border-orange-200 active:scale-95 touch-manipulation"
          >
            <div
              class="text-2xl sm:text-4xl mb-2 sm:mb-4 group-hover:scale-110 transition-transform duration-300"
            >
              {{ category.icon }}
            </div>
            <h3
              class="font-semibold text-gray-900 group-hover:text-orange-500 transition-colors text-xs sm:text-base"
            >
              {{ category.name }}
            </h3>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Featured Ads -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h2 class="text-3xl font-bold text-gray-900 mb-2">
              Odporúčané nehnuteľnosti
            </h2>
            <p class="text-gray-600">Najlepšie ponuky pre vás</p>
          </div>
          <NuxtLink
            to="/properties"
            class="text-orange-500 hover:text-orange-600 font-semibold flex items-center"
          >
            Zobraziť všetky
            <svg
              class="w-4 h-4 ml-1"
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
          </NuxtLink>
        </div>

        <!-- Featured Ads Grid - Always maintain grid structure -->
        <div
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
        >
          <!-- Loading State -->
          <template v-if="isLoadingFeatured">
            <div
              v-for="i in 4"
              :key="i"
              class="bg-gray-100 rounded-2xl h-80 animate-pulse"
            ></div>
          </template>

          <!-- Featured Ads -->
          <template v-else>
            <AdCard
              v-for="property in featuredAds"
              :key="property.id"
              :property="property"
              :featured="true"
            />
          </template>
        </div>

        <!-- Empty State (if needed) -->
        <div
          v-if="!isLoadingFeatured && featuredAds.length === 0"
          class="text-center py-12"
        >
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
          <h3 class="text-lg font-semibold text-gray-900 mb-2">
            Zatiaľ žiadne nehnuteľnosti
          </h3>
          <p class="text-gray-600 mb-4">Buďte prvý, kto pridá nehnuteľnosť!</p>
          <NuxtLink
            to="/create-property"
            class="inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Pridať nehnuteľnosť
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Recent Ads -->
    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h2 class="text-3xl font-bold text-gray-900 mb-2">
              Najnovšie nehnuteľnosti
            </h2>
            <p class="text-gray-600">Čerstvo pridané ponuky</p>
          </div>
          <NuxtLink
            to="/properties"
            class="text-orange-500 hover:text-orange-600 font-semibold flex items-center"
          >
            Zobraziť všetky
            <svg
              class="w-4 h-4 ml-1"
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
          </NuxtLink>
        </div>

        <!-- Recent Ads Grid - Always maintain grid structure -->
        <div
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full"
        >
          <!-- Loading State -->
          <template v-if="isLoadingRecent">
            <div
              v-for="i in 8"
              :key="i"
              class="bg-gray-100 rounded-2xl h-80 animate-pulse"
            ></div>
          </template>

          <!-- Recent Ads -->
          <template v-else>
            <AdCard
              v-for="property in recentAds"
              :key="property.id"
              :property="property"
            />
          </template>
        </div>
      </div>
    </section>

    <!-- Tools: mortgage calculator + Ukrainian guide -->
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4">
        <div class="grid md:grid-cols-2 gap-6">
          <NuxtLink
            to="/hypotecna-kalkulacka"
            class="group block rounded-2xl border border-gray-200 p-8 hover:border-orange-300 hover:shadow-lg transition"
          >
            <div class="text-4xl mb-4">🧮</div>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">
              Hypotekárna kalkulačka
            </h2>
            <p class="text-gray-600 mb-4">
              Vypočítajte si mesačnú splátku, celkový preplatok a splátkový
              kalendár. Zadajte cenu nehnuteľnosti, vlastné zdroje, úrok a
              dobu splácania.
            </p>
            <span class="text-orange-500 font-semibold group-hover:underline"
              >Otvoriť kalkulačku →</span
            >
          </NuxtLink>
          <NuxtLink
            to="/ukrajinci"
            class="group block rounded-2xl border border-gray-200 p-8 hover:border-orange-300 hover:shadow-lg transition"
          >
            <div class="text-4xl mb-4">🇺🇦</div>
            <h2 class="text-2xl font-bold text-gray-900 mb-2" lang="uk">
              Нерухомість у Словаччині для українців
            </h2>
            <p class="text-gray-600 mb-4" lang="uk">
              Як купити або орендувати житло, що потрібно для іпотеки та
              калькулятор іпотеки українською мовою.
            </p>
            <span
              class="text-orange-500 font-semibold group-hover:underline"
              lang="uk"
              >Відкрити сторінку →</span
            >
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Latest blog posts -->
    <section v-if="latestPosts.length" class="py-16">
      <div class="max-w-7xl mx-auto px-4">
        <div class="flex items-center justify-between mb-8">
          <div>
            <h2 class="text-3xl font-bold text-gray-900 mb-2">Z nášho blogu</h2>
            <p class="text-gray-600">Rady o kúpe, predaji a financovaní bývania</p>
          </div>
          <NuxtLink
            to="/blog"
            class="text-orange-500 hover:text-orange-600 font-semibold"
          >
            Všetky články →
          </NuxtLink>
        </div>
        <div class="grid md:grid-cols-3 gap-6">
          <NuxtLink
            v-for="post in latestPosts"
            :key="post.id"
            :to="`/blog/${post.slug}`"
            class="group bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition"
          >
            <p class="text-xs text-gray-500 mb-2">
              {{ formatPostDate(post.publishedAt) }}
            </p>
            <h3
              class="text-lg font-semibold text-gray-900 group-hover:text-orange-600 mb-2"
            >
              {{ post.title }}
            </h3>
            <p class="text-sm text-gray-600 line-clamp-3">{{ post.excerpt }}</p>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Call to Action -->
    <section class="py-16 bg-gradient-to-r from-orange-500 to-orange-600">
      <div class="max-w-4xl mx-auto px-4 text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-6">
          Pripravení začať?
        </h2>
        <p class="text-xl text-orange-100 mb-8">
          Pridajte svoju nehnuteľnosť zdarma alebo si nájdite ďalšie bývanie
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink
            to="/properties"
            class="px-8 py-4 bg-white text-orange-500 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
          >
            Prehliadať nehnuteľnosti
          </NuxtLink>
          <NuxtLink
            v-if="!isAuthenticated"
            to="/auth/login"
            class="px-8 py-4 bg-orange-700 text-white font-semibold rounded-xl hover:bg-orange-800 transition-colors inline-block text-center"
          >
            Prihlásiť sa
          </NuxtLink>
          <NuxtLink
            v-else
            to="/create-property"
            class="px-8 py-4 bg-orange-700 text-white font-semibold rounded-xl hover:bg-orange-800 transition-colors"
          >
            Pridať nehnuteľnosť
          </NuxtLink>
          <NuxtLink
            v-if="isAuthenticated"
            to="/messages"
            class="px-8 py-4 bg-white text-orange-500 font-semibold rounded-xl hover:bg-gray-50 transition-colors flex items-center justify-center space-x-2"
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
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.959 8.959 0 01-4.906-1.471L3 21l2.471-5.094A8.959 8.959 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"
              />
            </svg>
            <span>Moje správy</span>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
// Homepage with authentication modal
import type { RealEstateProperty } from "~/types";
import type { PropertyCategory } from "~/types";

// Enable SSR for SEO
definePageMeta({
  layout: false,
  ssr: true,
});

// Composables
const { isAuthenticated } = useAuth();
const { getProperties, formatPrice, formatDate } = useRealEstate();
const { getMainPropertyCategories } = usePropertyCategories();
// Grab the client during setup (before any await) so it is also available on the server
const supabase = useSupabaseClient();

// Component state
const searchQuery = ref("");
const searchLocation = ref("");
const searchCategory = ref("");

// Data
const categories = ref<PropertyCategory[]>([]);
const featuredAds = ref<RealEstateProperty[]>([]);
const recentAds = ref<RealEstateProperty[]>([]);
const isLoadingFeatured = ref(true);
const isLoadingRecent = ref(true);

// Popular property categories
const popularCategories = [
  { id: "apartment", name: "Byty", icon: "🏠" },
  { id: "house", name: "Domy", icon: "🏡" },
  { id: "land", name: "Pozemky", icon: "🌾" },
  { id: "commercial", name: "Komerčné nehnuteľnosti", icon: "🏢" },
  { id: "garage", name: "Garáže", icon: "🚗" },
];

// Load featured properties from properties table
const loadFeaturedFromProperties = async (
  limit: number
): Promise<RealEstateProperty[]> => {
  try {
    const { data: properties, error } = await supabase
      .from("properties")
      .select("*")
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .limit(limit);

    if (error) {
      console.error("❌ Error loading featured properties:", error);
      return [];
    }

    

    if (!properties || properties.length === 0) {
      return [];
    }

    // Properties are already in the correct format
    
    return properties;
  } catch (error) {
    console.error("❌ Error in loadFeaturedFromProperties:", error);
    return [];
  }
};

// Load recent properties from properties table
const loadRecentFromProperties = async (
  limit: number
): Promise<RealEstateProperty[]> => {
  try {
    const { data: properties, error } = await supabase
      .from("properties")
      .select("*")
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .range(4, 4 + limit - 1); // Skip first 4 (featured)

    if (error) {
      console.error("❌ Error loading recent properties:", error);
      return [];
    }

    

    if (!properties || properties.length === 0) {
      return [];
    }

    // Properties are already in the correct format
    
    return properties;
  } catch (error) {
    console.error("❌ Error in loadRecentFromProperties:", error);
    return [];
  }
};

// Load data (shared between server render and hydration via the Nuxt payload)
const { data: homeData } = await useAsyncData("home-data", async () => {
  const [mainCategories, featured, recent] = await Promise.all([
    getMainPropertyCategories().catch(() => [] as PropertyCategory[]),
    loadFeaturedFromProperties(4),
    loadRecentFromProperties(8),
  ]);
  return { categories: mainCategories, featured, recent };
});

categories.value = homeData.value?.categories ?? [];
featuredAds.value = homeData.value?.featured ?? [];
recentAds.value = homeData.value?.recent ?? [];
isLoadingFeatured.value = false;
isLoadingRecent.value = false;

// Handle search
const handleSearch = () => {
  const params = new URLSearchParams();

  if (searchQuery.value.trim()) {
    params.set("q", searchQuery.value.trim());
  }

  if (searchLocation.value.trim()) {
    params.set("location", searchLocation.value.trim());
  }

  if (searchCategory.value) {
    params.set("property_type", searchCategory.value);
  }

  const queryString = params.toString();
  navigateTo(`/properties${queryString ? "?" + queryString : ""}`);
};

// Handle location selection
const handleLocationSelected = (location: string) => {
  searchLocation.value = location;
};

// Handle suggestion selection
const handleSuggestionSelected = (suggestion: any) => {
  if (suggestion.type === "property_type") {
    searchCategory.value = suggestion.value;
    searchQuery.value = "";
  } else if (suggestion.type === "location") {
    const params = new URLSearchParams();
    params.set("location", suggestion.value);
    navigateTo(`/properties?${params.toString()}`);
  } else {
    // For query suggestions, just search with the suggested term
    searchQuery.value = suggestion.label;
    handleSearch();
  }
};

// Check for login requirement and redirect to login page
const route = useRoute();
if (route.query.login === "required") {
  navigateTo("/auth/login");
}

// Enhanced SEO with structured data
const { setHomepageSEO } = useSEO();
const { setOrganizationSchema, setWebsiteSchema } = useStructuredData();

// Called during setup so the tags are part of the server-rendered HTML
setHomepageSEO();
setOrganizationSchema();
setWebsiteSchema();

const { getPublishedPosts } = useBlog();
const latestPosts = getPublishedPosts()
  .sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )
  .slice(0, 3);

const formatPostDate = (value: string) =>
  new Intl.DateTimeFormat("sk-SK", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));

</script>
