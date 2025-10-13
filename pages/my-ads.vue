<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader @show-auth="showAuthModal = true" />

    <!-- Main content -->
    <main class="max-w-7xl mx-auto px-4 py-8">
      <!-- Page Header -->
      <div class="flex items-center justify-between mb-8">
        <div>
          <h1 class="text-3xl font-bold text-gray-900 mb-2">Moje inzeráty</h1>
          <p class="text-gray-600">
            Spravujte svoje inzeráty a sledujte ich výkonnosť
          </p>
        </div>
        <div class="flex space-x-3">
          <NuxtLink
            to="/messages"
            class="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center"
          >
            <svg
              class="w-5 h-5 mr-2"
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
            Správy
          </NuxtLink>
          <NuxtLink
            to="/create-ad"
            class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center"
          >
            <svg
              class="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 6v6m0 0v6m0-6h6m-6 0H6"
              />
            </svg>
            Pridať inzerát
          </NuxtLink>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center">
            <div class="p-3 bg-green-100 rounded-lg">
              <svg
                class="w-6 h-6 text-green-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Aktívne</p>
              <p class="text-2xl font-bold text-gray-900">{{ stats.active }}</p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center">
            <div class="p-3 bg-blue-100 rounded-lg">
              <svg
                class="w-6 h-6 text-blue-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                />
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Predané</p>
              <p class="text-2xl font-bold text-gray-900">{{ stats.sold }}</p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center">
            <div class="p-3 bg-yellow-100 rounded-lg">
              <svg
                class="w-6 h-6 text-yellow-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Vypršané</p>
              <p class="text-2xl font-bold text-gray-900">
                {{ stats.expired }}
              </p>
            </div>
          </div>
        </div>

        <div class="bg-white rounded-lg shadow-sm p-6">
          <div class="flex items-center">
            <div class="p-3 bg-gray-100 rounded-lg">
              <svg
                class="w-6 h-6 text-gray-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z"
                />
              </svg>
            </div>
            <div class="ml-4">
              <p class="text-sm font-medium text-gray-600">Celkom</p>
              <p class="text-2xl font-bold text-gray-900">{{ stats.total }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Lifecycle Management Panel -->
      <div
        v-if="expiringAds.length > 0"
        class="bg-yellow-50 border border-yellow-200 rounded-lg p-6 mb-8"
      >
        <div class="flex items-start">
          <div class="flex-shrink-0">
            <svg
              class="w-6 h-6 text-yellow-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <div class="ml-3 flex-1">
            <h3 class="text-lg font-medium text-yellow-800">
              Inzeráty čoskoro vyprší
            </h3>
            <p class="mt-1 text-sm text-yellow-700">
              Máte {{ expiringAds.length }}
              {{
                expiringAds.length === 1
                  ? "inzerát, ktorý vyprší"
                  : "inzeráty, ktoré vyprší"
              }}
              v najbližších 3 dňoch.
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
              <button
                @click="renewExpiring"
                :disabled="isUpdating"
                class="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-yellow-800 bg-yellow-100 hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:opacity-50"
              >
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
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Obnoviť všetky
              </button>
              <button
                @click="showExpiringDetails = !showExpiringDetails"
                class="inline-flex items-center px-3 py-2 border border-yellow-300 text-sm leading-4 font-medium rounded-md text-yellow-800 bg-white hover:bg-yellow-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
              >
                {{ showExpiringDetails ? "Skryť" : "Zobraziť" }} detaily
              </button>
            </div>

            <!-- Expiring ads details -->
            <div v-if="showExpiringDetails" class="mt-4 space-y-2">
              <div
                v-for="ad in expiringAds.slice(0, 5)"
                :key="ad.id"
                class="flex items-center justify-between bg-white rounded-lg p-3 border border-yellow-200"
              >
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-medium text-gray-900 truncate">
                    {{ ad.title }}
                  </p>
                  <p class="text-xs text-gray-500">
                    Vyprší za {{ getDaysUntilExpiry(ad.created_at) }}
                    {{
                      getDaysUntilExpiry(ad.created_at) === 1 ? "deň" : "dni"
                    }}
                  </p>
                </div>
                <button
                  @click="renewSingleAd(ad.id)"
                  :disabled="isUpdating"
                  class="ml-3 inline-flex items-center px-2 py-1 border border-transparent text-xs font-medium rounded text-yellow-800 bg-yellow-100 hover:bg-yellow-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500 disabled:opacity-50"
                >
                  Obnoviť
                </button>
              </div>
              <p v-if="expiringAds.length > 5" class="text-xs text-yellow-700">
                ... a ďalších {{ expiringAds.length - 5 }} inzerátov
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Bulk Actions -->
      <div
        v-if="selectedAds.length > 0"
        class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <span class="text-sm font-medium text-blue-800">
              Vybrané: {{ selectedAds.length }}
              {{ selectedAds.length === 1 ? "inzerát" : "inzeráty" }}
            </span>
          </div>
          <div class="flex space-x-2">
            <button
              @click="bulkRenew"
              :disabled="isUpdating"
              class="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-blue-800 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
            >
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
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Obnoviť
            </button>
            <button
              @click="bulkMarkAsSold"
              :disabled="isUpdating"
              class="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-green-800 bg-green-100 hover:bg-green-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
            >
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
                  d="M5 13l4 4L19 7"
                />
              </svg>
              Označiť ako predané
            </button>
            <button
              @click="clearSelection"
              class="inline-flex items-center px-3 py-2 border border-gray-300 text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Zrušiť výber
            </button>
          </div>
        </div>
      </div>

      <!-- Filters -->
      <div class="bg-white rounded-lg shadow-sm p-6 mb-8">
        <div class="flex flex-col md:flex-row gap-4">
          <div class="flex-1">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Hľadať v mojich inzerátoch..."
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              @input="filterAds"
            />
          </div>
          <select
            v-model="statusFilter"
            @change="filterAds"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          >
            <option value="">Všetky stavy</option>
            <option value="ACTIVE">Aktívne</option>
            <option value="SOLD">Predané</option>
            <option value="EXPIRED">Vypršané</option>
          </select>
          <select
            v-model="sortBy"
            @change="sortAds"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          >
            <option value="created_at">Najnovšie</option>
            <option value="title">Názov</option>
            <option value="price">Cena</option>
            <option value="expires_at">Platnosť</option>
          </select>
        </div>
      </div>

      <!-- Loading State -->
      <div
        v-if="isLoading"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div
          v-for="i in 6"
          :key="i"
          class="bg-white rounded-lg shadow-sm p-6 animate-pulse"
        >
          <div class="h-48 bg-gray-200 rounded-lg mb-4"></div>
          <div class="h-4 bg-gray-200 rounded mb-2"></div>
          <div class="h-4 bg-gray-200 rounded w-2/3"></div>
        </div>
      </div>

      <!-- Error State -->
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
          @click="loadUserAds"
          class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          Skúsiť znovu
        </button>
      </div>

      <!-- Ads Grid -->
      <div
        v-else-if="filteredAds.length > 0"
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        <div
          v-for="ad in filteredAds"
          :key="ad.id"
          class="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow"
        >
          <!-- Ad Image -->
          <div class="relative h-48 bg-gray-100">
            <!-- Selection checkbox -->
            <div class="absolute top-2 right-2 z-10">
              <input
                type="checkbox"
                :checked="selectedAds.includes(ad.id)"
                @change="toggleAdSelection(ad.id)"
                class="w-5 h-5 text-orange-600 bg-white border-2 border-gray-300 rounded focus:ring-orange-500 focus:ring-2"
              />
            </div>
            <img
              v-if="ad.images && ad.images.length > 0"
              :src="ad.images[0]"
              :alt="ad.title"
              class="w-full h-full object-cover"
            />
            <div v-else class="w-full h-full flex items-center justify-center">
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

            <!-- Lifecycle Status Badge -->
            <div
              class="absolute top-3 right-3 px-2 py-1 text-xs font-semibold rounded-full"
              :class="
                getExpiryStatus(ad.created_at, ad.status).bgColor +
                ' ' +
                getExpiryStatus(ad.created_at, ad.status).color
              "
            >
              {{ getExpiryStatus(ad.created_at, ad.status).text }}
            </div>
          </div>

          <!-- Ad Content -->
          <div class="p-6">
            <h3 class="font-semibold text-gray-900 mb-2 line-clamp-2">
              {{ ad.title }}
            </h3>
            <p class="text-2xl font-bold text-orange-600 mb-3">
              {{ formatPrice(ad.price) }}
            </p>

            <div class="space-y-2 text-sm text-gray-600 mb-4">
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
                {{ ad.location }}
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
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                Vytvorené: {{ formatDate(ad.created_at) }}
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
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Vyprší: {{ formatDate(ad.expires_at) }}
              </div>
            </div>

            <!-- Actions -->
            <div class="flex flex-wrap gap-2">
              <NuxtLink
                :to="`/ads/${ad.id}`"
                class="flex-1 text-center px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm"
              >
                Zobraziť
              </NuxtLink>
              <NuxtLink
                :to="`/ads/${ad.id}/edit`"
                class="flex-1 text-center px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors text-sm"
              >
                Upraviť
              </NuxtLink>
              <button
                v-if="ad.status === 'ACTIVE'"
                @click="markAdAsSoldWrapper(ad.id)"
                class="flex-1 px-3 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors text-sm"
                :disabled="isUpdating"
              >
                Predané
              </button>
              <button
                v-if="ad.status === 'EXPIRED'"
                @click="renewAdWrapper(ad.id)"
                class="flex-1 px-3 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm"
                :disabled="isUpdating"
              >
                Obnoviť
              </button>
              <button
                @click="deleteAd(ad.id)"
                class="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors text-sm"
                :disabled="isUpdating"
              >
                Zmazať
              </button>
            </div>
          </div>
        </div>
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
          {{
            searchQuery || statusFilter
              ? "Žiadne inzeráty nevyhovujú filtrom"
              : "Zatiaľ nemáte žiadne inzeráty"
          }}
        </h3>
        <p class="text-gray-600 mb-4">
          {{
            searchQuery || statusFilter
              ? "Skúste zmeniť filtre alebo vyhľadávací dotaz"
              : "Začnite predávať pridaním svojho prvého inzerátu"
          }}
        </p>
        <NuxtLink
          v-if="!searchQuery && !statusFilter"
          to="/create-ad"
          class="inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          <svg
            class="w-5 h-5 mr-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
          Pridať prvý inzerát
        </NuxtLink>
      </div>
    </main>

    <!-- Footer -->
    <AppFooter />

    <!-- Authentication Modal -->
    <SimpleAuthModal
      :is-open="showAuthModal"
      @close="showAuthModal = false"
      @success="handleAuthSuccess"
    />
  </div>
</template>

<script setup lang="ts">
// My ads page with authentication modal

const showAuthModal = ref(false);

// Handle authentication success
const handleAuthSuccess = () => {
  showAuthModal.value = false;
};
import type { Advertisement } from "~/composables/useAds";

definePageMeta({
  layout: false,
  middleware: "auth",
  ssr: false,
});

// Composables
const {
  getUserAds,
  markAsSold: markAdAsSold,
  renewAd: renewAdById,
  deleteAd: deleteAdById,
  formatPrice,
  formatDate,
} = useAds();

const {
  renewAd,
  markAsSold,
  reactivateAd,
  getAdLifecycleStats,
  getAdsExpiringSoon,
  getDaysUntilExpiry,
  isExpiringSoon,
  getExpiryStatus,
  renewMultipleAds,
  markMultipleAsSold,
} = useAdLifecycle();

// Component state
const isLoading = ref(true);
const isUpdating = ref(false);
const error = ref("");
const userAds = ref<Advertisement[]>([]);
const lifecycleStats = ref<any>({});
const expiringAds = ref<Advertisement[]>([]);
const selectedAds = ref<string[]>([]);
const showBulkActions = ref(false);
const filteredAds = ref<Advertisement[]>([]);

// Filters
const searchQuery = ref("");
const statusFilter = ref("");
const sortBy = ref("created_at");

// Stats
const stats = computed(() => {
  const active = userAds.value.filter((ad) => ad.status === "ACTIVE").length;
  const sold = userAds.value.filter((ad) => ad.status === "SOLD").length;
  const expired = userAds.value.filter((ad) => ad.status === "EXPIRED").length;
  const total = userAds.value.length;

  return { active, sold, expired, total };
});

// Load user ads
const loadUserAds = async () => {
  try {
    isLoading.value = true;
    error.value = "";

    // Check authentication
    const supabase = useSupabaseClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      error.value = "Nie ste prihlásený";
      return;
    }

    userAds.value = await getUserAds();

    filterAds();
  } catch (err: any) {
    console.error("Error loading user ads:", err);
    error.value = err.message || "Nastala chyba pri načítavaní inzerátov";
  } finally {
    isLoading.value = false;
  }
};

// Filter ads
const filterAds = () => {
  let filtered = [...userAds.value];

  // Filter by search query
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    filtered = filtered.filter(
      (ad) =>
        ad.title.toLowerCase().includes(query) ||
        ad.description.toLowerCase().includes(query) ||
        ad.location.toLowerCase().includes(query)
    );
  }

  // Filter by status
  if (statusFilter.value) {
    filtered = filtered.filter((ad) => ad.status === statusFilter.value);
  }

  filteredAds.value = filtered;
  sortAds();
};

// Sort ads
const sortAds = () => {
  filteredAds.value.sort((a, b) => {
    switch (sortBy.value) {
      case "title":
        return a.title.localeCompare(b.title);
      case "price":
        return b.price - a.price;
      case "expires_at":
        return (
          new Date(a.expires_at).getTime() - new Date(b.expires_at).getTime()
        );
      case "created_at":
      default:
        return (
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
    }
  });
};

// Wrapper functions for lifecycle operations
const markAdAsSoldWrapper = async (adId: string) => {
  try {
    isUpdating.value = true;
    await markAsSold(adId);
    await loadUserAds();
    await loadLifecycleData();
  } catch (err: any) {
    console.error("Error marking ad as sold:", err);
    error.value =
      "Chyba pri označovaní ako predané: " + (err.message || "Neznáma chyba");
  } finally {
    isUpdating.value = false;
  }
};

const renewAdWrapper = async (adId: string) => {
  try {
    isUpdating.value = true;
    await renewAd(adId);
    await loadUserAds();
    await loadLifecycleData();
  } catch (err: any) {
    console.error("Error renewing ad:", err);
    error.value =
      "Chyba pri obnovovaní inzerátu: " + (err.message || "Neznáma chyba");
  } finally {
    isUpdating.value = false;
  }
};

// Delete ad
const deleteAd = async (adId: string) => {
  if (
    !confirm(
      "Naozaj chcete zmazať tento inzerát? Táto akcia sa nedá vrátiť späť."
    )
  ) {
    return;
  }

  try {
    isUpdating.value = true;
    await deleteAdById(adId);
    await loadUserAds(); // Reload to get updated data
  } catch (err: any) {
    console.error("Error deleting ad:", err);
    alert("Chyba pri mazaní inzerátu: " + (err.message || "Neznáma chyba"));
  } finally {
    isUpdating.value = false;
  }
};

// Wrapper for isExpiringSoon from useAdLifecycle
const isAdExpiringSoon = (ad: Advertisement): boolean => {
  return isExpiringSoon(ad.created_at, 7) && ad.status === "ACTIVE";
};

// Get status styling
const getStatusClass = (status: string) => {
  switch (status) {
    case "ACTIVE":
      return "bg-green-100 text-green-800";
    case "SOLD":
      return "bg-blue-100 text-blue-800";
    case "EXPIRED":
      return "bg-yellow-100 text-yellow-800";
    case "DELETED":
      return "bg-red-100 text-red-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

// Get status text
const getStatusText = (status: string) => {
  switch (status) {
    case "ACTIVE":
      return "Aktívny";
    case "SOLD":
      return "Predaný";
    case "EXPIRED":
      return "Vypršal";
    case "DELETED":
      return "Zmazaný";
    default:
      return status;
  }
};

// Additional state for lifecycle management
const showExpiringDetails = ref(false);

// Load lifecycle data
const loadLifecycleData = async () => {
  try {
    lifecycleStats.value = await getAdLifecycleStats();
    expiringAds.value = await getAdsExpiringSoon(3);
  } catch (error) {
    console.error("Error loading lifecycle data:", error);
  }
};

// Renew single ad
const renewSingleAd = async (adId: string) => {
  try {
    isUpdating.value = true;
    await renewAd(adId);
    await loadUserAds();
    await loadLifecycleData();
  } catch (error) {
    console.error("Error renewing ad:", error);
    error.value = "Chyba pri obnovovaní inzerátu";
  } finally {
    isUpdating.value = false;
  }
};

// Renew all expiring ads
const renewExpiring = async () => {
  try {
    isUpdating.value = true;
    const adIds = expiringAds.value.map((ad) => ad.id);
    const results = await renewMultipleAds(adIds);

    if (results.failed.length > 0) {
      error.value = `Nepodarilo sa obnoviť ${results.failed.length} inzerátov`;
    }

    await loadUserAds();
    await loadLifecycleData();
  } catch (error) {
    console.error("Error renewing expiring ads:", error);
    error.value = "Chyba pri obnovovaní inzerátov";
  } finally {
    isUpdating.value = false;
  }
};

// Bulk operations
const bulkRenew = async () => {
  try {
    isUpdating.value = true;
    const results = await renewMultipleAds(selectedAds.value);

    if (results.failed.length > 0) {
      error.value = `Nepodarilo sa obnoviť ${results.failed.length} inzerátov`;
    }

    selectedAds.value = [];
    await loadUserAds();
    await loadLifecycleData();
  } catch (error) {
    console.error("Error bulk renewing ads:", error);
    error.value = "Chyba pri hromadnom obnovovaní inzerátov";
  } finally {
    isUpdating.value = false;
  }
};

const bulkMarkAsSold = async () => {
  try {
    isUpdating.value = true;
    const results = await markMultipleAsSold(selectedAds.value);

    if (results.failed.length > 0) {
      error.value = `Nepodarilo sa označiť ${results.failed.length} inzerátov ako predané`;
    }

    selectedAds.value = [];
    await loadUserAds();
    await loadLifecycleData();
  } catch (error) {
    console.error("Error bulk marking ads as sold:", error);
    error.value = "Chyba pri hromadnom označovaní inzerátov ako predané";
  } finally {
    isUpdating.value = false;
  }
};

const clearSelection = () => {
  selectedAds.value = [];
};

// Toggle ad selection
const toggleAdSelection = (adId: string) => {
  const index = selectedAds.value.indexOf(adId);
  if (index > -1) {
    selectedAds.value.splice(index, 1);
  } else {
    selectedAds.value.push(adId);
  }
};

// Load data on mount
onMounted(async () => {
  await loadUserAds();
  await loadLifecycleData();
});

// SEO
useHead({
  title: "Moje inzeráty - Bezplatná inzercia na Slovensku | Tralo",
  meta: [
    {
      name: "description",
      content:
        "Spravujte svoje inzeráty na Tralo. Sledujte výkonnosť, upravujte a obnovujte svoje ponuky.",
    },
  ],
});
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
