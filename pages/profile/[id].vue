<template>
  <div class="container mx-auto px-4 py-8">
    <!-- Loading state -->
    <div v-if="isLoading" class="text-center py-12">
      <div
        class="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"
      ></div>
      <p class="text-gray-600">Načítavam profil...</p>
    </div>

    <!-- Error state -->
    <div v-else-if="error" class="text-center py-12">
      <div
        class="bg-red-50 border border-red-200 rounded-lg p-8 max-w-md mx-auto"
      >
        <svg
          class="w-12 h-12 text-red-500 mx-auto mb-4"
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
        <h2 class="text-xl font-semibold text-gray-900 mb-2">
          Profil sa nenašiel
        </h2>
        <p class="text-gray-600 mb-4">{{ error }}</p>
        <NuxtLink to="/" class="btn-primary"> Späť na hlavnú </NuxtLink>
      </div>
    </div>

    <!-- Profile content -->
    <div v-else-if="profile" class="max-w-4xl mx-auto">
      <!-- Profile header -->
      <div class="bg-white rounded-lg shadow-card p-8 mb-8">
        <div class="flex items-start space-x-6">
          <!-- Avatar -->
          <img
            v-if="profile.picture"
            :src="profile.picture"
            :alt="profile.name"
            class="h-24 w-24 rounded-full object-cover"
          />
          <div
            v-else
            class="h-24 w-24 rounded-full bg-orange-500 flex items-center justify-center"
          >
            <span class="text-white text-3xl font-medium">
              {{ profile.name.charAt(0).toUpperCase() }}
            </span>
          </div>

          <!-- Profile info -->
          <div class="flex-1">
            <h1 class="text-3xl font-bold text-primary-teal mb-2">
              {{ profile.name }}
            </h1>

            <div class="space-y-2 text-gray-600">
              <div v-if="profile.location" class="flex items-center">
                <svg
                  class="w-5 h-5 mr-2 text-gray-400"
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
                {{ profile.location }}
              </div>

              <div class="flex items-center">
                <svg
                  class="w-5 h-5 mr-2 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Člen od {{ formatDate(profile.created_at) }}
              </div>
            </div>

            <!-- Contact info (only for authenticated users) -->
            <div
              v-if="isAuthenticated && profile.phone"
              class="mt-4 p-4 bg-gray-50 rounded-lg"
            >
              <h3 class="text-sm font-medium text-gray-900 mb-2">
                Kontaktné údaje
              </h3>
              <div class="flex items-center text-gray-600">
                <svg
                  class="w-4 h-4 mr-2 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a
                  :href="`tel:${profile.phone}`"
                  class="hover:text-orange-500 transition-colors"
                >
                  {{ formatPhoneNumber(profile.phone) }}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- User's ads -->
      <div class="bg-white rounded-lg shadow-card p-8">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-2xl font-bold text-primary-teal">
            Inzeráty od {{ profile.name }}
          </h2>
          <span class="text-sm text-gray-500">
            {{ userAds.length }}
            {{
              userAds.length === 1
                ? "inzerát"
                : userAds.length < 5
                ? "inzeráty"
                : "inzerátov"
            }}
          </span>
        </div>

        <!-- Loading ads -->
        <div v-if="adsLoading" class="text-center py-8">
          <div
            class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto mb-4"
          ></div>
          <p class="text-gray-600">Načítavam inzeráty...</p>
        </div>

        <!-- No ads -->
        <div v-else-if="userAds.length === 0" class="text-center py-8">
          <svg
            class="w-16 h-16 text-gray-300 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
            />
          </svg>
          <h3 class="text-lg font-medium text-gray-900 mb-2">
            Žiadne inzeráty
          </h3>
          <p class="text-gray-600">
            Tento používateľ zatiaľ nepridál žiadne inzeráty.
          </p>
        </div>

        <!-- Ads grid -->
        <div
          v-else
          class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <NuxtLink
            v-for="ad in userAds"
            :key="ad.id"
            :to="`/properties/${ad.id}`"
            class="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
          >
            <!-- Ad image placeholder -->
            <div class="h-48 bg-gray-200 flex items-center justify-center">
              <svg
                class="w-12 h-12 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                />
              </svg>
            </div>

            <!-- Ad content -->
            <div class="p-4">
              <h3 class="font-semibold text-gray-900 mb-2 line-clamp-2">
                {{ ad.title }}
              </h3>
              <p class="text-2xl font-bold text-orange-500 mb-2">
                {{ formatPrice(ad.price) }}
              </p>
              <div class="flex items-center text-sm text-gray-500">
                <svg
                  class="w-4 h-4 mr-1"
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
                {{ ad.city }}
              </div>
              <div class="text-xs text-gray-400 mt-2">
                {{ formatDate(ad.created_at) }}
              </div>
            </div>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Public seller profile page

const route = useRoute();
const { isAuthenticated } = useAuth();
const { getProfile, formatPhoneNumber } = useProfile();
const supabase = useSupabaseClient();

// Component state
const isLoading = ref(true);
const adsLoading = ref(true);
const error = ref("");
const profile = ref<any>(null);
const userAds = ref<any[]>([]);

// Get profile ID from route
const profileId = route.params.id as string;

// Load seller profile
const loadProfile = async () => {
  try {
    isLoading.value = true;

    const { data, error: profileError } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", profileId)
      .single();

    if (profileError) {
      throw new Error("Profil sa nenašiel");
    }

    profile.value = data;
  } catch (err: any) {
    console.error("Error loading profile:", err);
    error.value = err.message || "Nepodarilo sa načítať profil";
  } finally {
    isLoading.value = false;
  }
};

// Load user's ads
const loadUserAds = async () => {
  try {
    adsLoading.value = true;

    const { data, error: adsError } = await supabase
      .from("properties")
      .select("*")
      .eq("user_id", profileId)
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .limit(12);

    if (adsError) {
      throw adsError;
    }

    userAds.value = data || [];
  } catch (err: any) {
    console.error("Error loading user ads:", err);
    // Don't show error for ads, just show empty state
  } finally {
    adsLoading.value = false;
  }
};

// Format price helper
const formatPrice = (price: number) => {
  return new Intl.NumberFormat("sk-SK", {
    style: "currency",
    currency: "EUR",
  }).format(price);
};

// Format date helper
const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString("sk-SK", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

// Load data on mount
onMounted(async () => {
  await loadProfile();
  if (profile.value) {
    await loadUserAds();
  }
});

// SEO
useHead(() => ({
  title: profile.value ? `${profile.value.name} - Topbyt` : "Profil - Topbyt",
  meta: [
    {
      name: "description",
      content: profile.value
        ? `Pozrite si profil a inzeráty od ${profile.value.name} na Topbyt`
        : "Profil používateľa na Topbyt",
    },
  ],
}));
</script>
