<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader />

    <!-- Breadcrumb -->
    <div class="bg-white border-b border-gray-200 hidden sm:block">
      <div class="max-w-7xl mx-auto mobile-px py-3">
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
          <span class="text-gray-900 font-medium">{{
            sellerProfile?.name || "Predávajúci"
          }}</span>
        </nav>
      </div>
    </div>

    <!-- Loading state -->
    <main v-if="isLoading" class="max-w-7xl mx-auto mobile-px py-4 sm:py-8">
      <div class="animate-pulse">
        <div class="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div class="flex items-center space-x-4">
            <div class="w-20 h-20 bg-gray-200 rounded-full"></div>
            <div class="space-y-2">
              <div class="h-6 bg-gray-200 rounded w-48"></div>
              <div class="h-4 bg-gray-200 rounded w-32"></div>
            </div>
          </div>
        </div>
        <div
          class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
        >
          <div
            v-for="i in 8"
            :key="i"
            class="bg-white rounded-lg shadow-sm h-80 animate-pulse"
          ></div>
        </div>
      </div>
    </main>

    <!-- Error state -->
    <main v-else-if="error" class="max-w-7xl mx-auto mobile-px py-4 sm:py-8">
      <div class="text-center py-12">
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
        <NuxtLink
          to="/"
          class="inline-flex items-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          Späť na hlavnú
        </NuxtLink>
      </div>
    </main>

    <!-- Seller profile and ads -->
    <main v-else class="max-w-7xl mx-auto mobile-px py-4 sm:py-8">
      <!-- Seller Profile Card -->
      <div class="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6 sm:mb-8">
        <div
          class="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6"
        >
          <!-- Profile Picture -->
          <div
            class="w-20 h-20 sm:w-24 sm:h-24 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0"
          >
            <span class="text-white text-2xl sm:text-3xl font-medium">
              {{ (sellerProfile?.name || "U").charAt(0).toUpperCase() }}
            </span>
          </div>

          <!-- Profile Info -->
          <div class="flex-1 min-w-0">
            <h1 class="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
              {{ sellerProfile?.name || "Používateľ" }}
            </h1>
            <div
              class="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-6 text-sm text-gray-600"
            >
              <div class="flex items-center">
                <svg
                  class="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <span>{{ sellerProfile?.location || "Neznáma lokalita" }}</span>
              </div>
              <div class="flex items-center">
                <svg
                  class="w-4 h-4 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 7V3a4 4 0 118 0v4m-4 6v6m-4-6h8m-8 0V9a2 2 0 012-2h4a2 2 0 012 2v2"
                  />
                </svg>
                <span>Člen od {{ formatDate(sellerProfile?.created_at) }}</span>
              </div>
              <div class="flex items-center">
                <svg
                  class="w-4 h-4 mr-2"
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
                <span>{{ sellerAds.length }} aktívnych inzerátov</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Ads Section -->
      <div class="mb-6">
        <h2 class="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
          Inzeráty od {{ sellerProfile?.name || "tohto predávajúceho" }}
        </h2>

        <!-- Filter and Sort -->
        <div class="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div class="flex flex-col sm:flex-row gap-4">
            <div class="flex-1">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Hľadať v inzerátoch..."
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                @input="filterAds"
              />
            </div>
            <div class="sm:w-48">
              <select
                v-model="sortBy"
                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                @change="sortAds"
              >
                <option value="newest">Najnovšie</option>
                <option value="oldest">Najstaršie</option>
                <option value="price_asc">Cena vzostupne</option>
                <option value="price_desc">Cena zostupne</option>
                <option value="title">Názov A-Z</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <!-- Ads Grid -->
      <div
        v-if="filteredAds.length > 0"
        class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6"
      >
        <AdCard v-for="ad in filteredAds" :key="ad.id" :ad="ad" />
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
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
            />
          </svg>
        </div>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">
          {{ searchQuery ? "Žiadne výsledky" : "Žiadne inzeráty" }}
        </h3>
        <p class="text-gray-600">
          {{
            searchQuery
              ? "Skúste zmeniť vyhľadávacie kritériá"
              : "Tento predávajúci zatiaľ nemá žiadne aktívne inzeráty"
          }}
        </p>
      </div>
    </main>

    <!-- Footer -->
    <AppFooter class="hidden md:block" />

    <!-- Mobile Navigation -->
    <MobileNavigation />
  </div>
</template>

<script setup lang="ts">
import type { Advertisement } from "~/composables/useAds";

definePageMeta({
  layout: false,
  ssr: true,
  middleware: "no-auth",
});

// Get route params
const route = useRoute();
const sellerId = route.params.id as string;

// Composables
const { getAds, formatPrice, formatDate } = useAds();
const supabase = useSupabaseClient();

// Component state
const isLoading = ref(true);
const error = ref("");
const sellerProfile = ref<any>(null);
const sellerAds = ref<Advertisement[]>([]);
const filteredAds = ref<Advertisement[]>([]);
const searchQuery = ref("");
const sortBy = ref("newest");

// Load seller profile and ads
const loadSellerData = async () => {
  try {
    isLoading.value = true;
    error.value = "";

    // Load seller profile
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", sellerId)
      .single();

    if (profileError) {
      throw new Error("Predávajúci sa nenašiel");
    }

    if (!profile) {
      throw new Error("Predávajúci sa nenašiel");
    }

    sellerProfile.value = profile;

    // Load seller's ads
    const { data: ads, error: adsError } = await supabase
      .from("ads")
      .select(
        `
        *,
        profiles:user_id (
          id,
          name,
          picture,
          location
        )
      `
      )
      .eq("user_id", sellerId)
      .eq("status", "ACTIVE")
      .order("created_at", { ascending: false });

    if (adsError) {
      throw adsError;
    }

    sellerAds.value = ads || [];
    filteredAds.value = ads || [];
  } catch (err: any) {
    console.error("Error loading seller data:", err);
    error.value =
      err.message || "Nastala chyba pri načítavaní údajov predávajúceho";
  } finally {
    isLoading.value = false;
  }
};

// Filter ads based on search query
const filterAds = () => {
  if (!searchQuery.value.trim()) {
    filteredAds.value = [...sellerAds.value];
  } else {
    const query = searchQuery.value.toLowerCase();
    filteredAds.value = sellerAds.value.filter(
      (ad) =>
        ad.title.toLowerCase().includes(query) ||
        ad.description.toLowerCase().includes(query) ||
        ad.category.toLowerCase().includes(query)
    );
  }
  sortAds();
};

// Sort ads
const sortAds = () => {
  filteredAds.value.sort((a, b) => {
    switch (sortBy.value) {
      case "title":
        return a.title.localeCompare(b.title);
      case "price_asc":
        return a.price - b.price;
      case "price_desc":
        return b.price - a.price;
      case "oldest":
        return (
          new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
        );
      case "newest":
      default:
        return (
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
    }
  });
};

// Watch for search query changes
watch(searchQuery, filterAds);

// Load data on mount
await loadSellerData();

// SEO
useHead({
  title: `${sellerProfile.value?.name || "Predávajúci"} - Inzeráty - Topbyt`,
  meta: [
    {
      name: "description",
      content: `Všetky inzeráty od ${
        sellerProfile.value?.name || "tohto predávajúceho"
      } na Topbyt. Nájdite kvalitné produkty a služby.`,
    },
  ],
});
</script>
