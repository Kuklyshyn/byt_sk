<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200">
    <div class="px-4 py-3 border-b border-gray-200">
      <h3 class="text-lg font-medium text-gray-900">Uložené vyhľadávania</h3>
      <p class="text-sm text-gray-600 mt-1">
        Uložte si často používané vyhľadávania pre rýchly prístup
      </p>
    </div>

    <div class="p-4">
      <!-- Save Current Search -->
      <div
        v-if="canSaveCurrentSearch"
        class="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg"
      >
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <h4 class="text-sm font-medium text-orange-800">
              Uložiť aktuálne vyhľadávanie
            </h4>
            <p class="text-xs text-orange-600 mt-1">
              {{ getCurrentSearchDescription() }}
            </p>
          </div>
          <button
            @click="showSaveDialog = true"
            class="ml-3 px-3 py-1 bg-orange-500 text-white text-xs rounded-md hover:bg-orange-600 transition-colors"
          >
            Uložiť
          </button>
        </div>
      </div>

      <!-- Saved Searches List -->
      <div v-if="savedSearches.length > 0" class="space-y-2">
        <div
          v-for="search in savedSearches"
          :key="search.id"
          class="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <div class="flex-1 min-w-0">
            <h4 class="text-sm font-medium text-gray-900 truncate">
              {{ search.name }}
            </h4>
            <p class="text-xs text-gray-600 mt-1">
              {{ getSearchDescription(search) }}
            </p>
            <div class="flex items-center space-x-2 mt-2">
              <span
                class="inline-flex items-center px-2 py-1 rounded-full text-xs bg-blue-100 text-blue-800"
              >
                <svg
                  class="w-3 h-3 mr-1"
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
                {{ getResultCount(search) }} výsledkov
              </span>
            </div>
          </div>

          <div class="flex items-center space-x-2 ml-3">
            <button
              @click="loadSearch(search)"
              class="p-2 text-gray-400 hover:text-orange-500 transition-colors"
              title="Načítať vyhľadávanie"
            >
              <svg
                class="w-4 h-4"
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
            </button>
            <button
              @click="deleteSearch(search.id)"
              class="p-2 text-gray-400 hover:text-red-500 transition-colors"
              title="Vymazať"
            >
              <svg
                class="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-8">
        <svg
          class="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
          />
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900">
          Žiadne uložené vyhľadávania
        </h3>
        <p class="mt-1 text-sm text-gray-500">
          Uložte si vyhľadávania pre rýchly prístup k obľúbeným filtrom
        </p>
      </div>
    </div>

    <!-- Save Dialog -->
    <div
      v-if="showSaveDialog"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      @click.self="showSaveDialog = false"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full">
        <div class="px-6 py-4 border-b border-gray-200">
          <h3 class="text-lg font-medium text-gray-900">Uložiť vyhľadávanie</h3>
        </div>

        <div class="px-6 py-4">
          <div class="mb-4">
            <label
              for="searchName"
              class="block text-sm font-medium text-gray-700 mb-2"
            >
              Názov vyhľadávania
            </label>
            <input
              id="searchName"
              v-model="saveSearchName"
              type="text"
              placeholder="Napr. iPhone v Bratislave"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              @keyup.enter="saveCurrentSearch"
            />
          </div>

          <div class="text-sm text-gray-600">
            <p class="font-medium mb-2">Vyhľadávanie bude obsahovať:</p>
            <ul class="space-y-1">
              <li v-if="currentFilters.query" class="flex items-center">
                <span class="w-2 h-2 bg-orange-500 rounded-full mr-2"></span>
                Hľadaný výraz: "{{ currentFilters.query }}"
              </li>
              <li v-if="currentFilters.category" class="flex items-center">
                <span class="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
                Kategória:
                {{ getCategoryName(currentFilters.category) }}
              </li>
              <li v-if="currentFilters.location" class="flex items-center">
                <span class="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
                Lokalita: {{ currentFilters.location }}
              </li>
              <li
                v-if="currentFilters.minPrice || currentFilters.maxPrice"
                class="flex items-center"
              >
                <span class="w-2 h-2 bg-purple-500 rounded-full mr-2"></span>
                Cena: {{ getPriceRangeText() }}
              </li>
            </ul>
          </div>
        </div>

        <div
          class="px-6 py-4 border-t border-gray-200 flex justify-end space-x-3"
        >
          <button
            @click="showSaveDialog = false"
            class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
          >
            Zrušiť
          </button>
          <button
            @click="saveCurrentSearch"
            :disabled="!saveSearchName.trim() || isSaving"
            class="px-4 py-2 text-sm font-medium text-white bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed rounded-md transition-colors"
          >
            {{ isSaving ? "Ukladám..." : "Uložiť" }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SearchFiltersTemp } from "~/composables/useAdvancedSearch";

interface Props {
  currentFilters: SearchFiltersTemp;
}

interface Emits {
  (e: "load-search", filters: SearchFiltersTemp): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

// Composables
const {
  savedSearches,
  saveSearch,
  deleteSavedSearch,
  loadSavedSearches,
  getSearchCount,
} = useAdvancedSearch();
const { formatPrice } = useLocalization();
const { $i18n } = useNuxtApp();

// Component state
const showSaveDialog = ref(false);
const saveSearchName = ref("");
const isSaving = ref(false);
const resultCounts = ref<Record<string, number>>({});

// Computed
const canSaveCurrentSearch = computed(() => {
  return !!(
    props.currentFilters.query ||
    props.currentFilters.category ||
    props.currentFilters.location ||
    props.currentFilters.minPrice ||
    props.currentFilters.maxPrice
  );
});

// Get current search description
const getCurrentSearchDescription = (): string => {
  const parts: string[] = [];

  if (props.currentFilters.query) {
    parts.push(`"${props.currentFilters.query}"`);
  }

  if (props.currentFilters.category) {
    parts.push($i18n.t("common.category"));
  }

  if (props.currentFilters.location) {
    parts.push($i18n.t("common.location"));
  }

  if (props.currentFilters.minPrice || props.currentFilters.maxPrice) {
    parts.push($i18n.t("common.price"));
  }

  return parts.join(", ");
};

// Get search description
const getSearchDescription = (search: SearchFiltersTemp): string => {
  const parts: string[] = [];

  if (search.query) {
    parts.push(`"${search.query}"`);
  }

  if (search.category) {
    parts.push(getCategoryName(search.category));
  }

  if (search.location) {
    parts.push(search.location);
  }

  if (search.minPrice || search.maxPrice) {
    parts.push(getPriceRangeText(search));
  }

  return parts.join(" • ");
};

// Get category name (simplified - in real app would fetch from categories)
const getCategoryName = (categoryId: string): string => {
  // This would normally fetch from categories data
  return categoryId;
};

// Get price range text
const getPriceRangeText = (
  filters: SearchFiltersTemp = props.currentFilters
): string => {
  if (filters.minPrice && filters.maxPrice) {
    return `${formatPrice(filters.minPrice)} - ${formatPrice(
      filters.maxPrice
    )}`;
  } else if (filters.minPrice) {
    return `${$i18n.t("search.priceFrom")} ${formatPrice(filters.minPrice)}`;
  } else if (filters.maxPrice) {
    return `${$i18n.t("search.priceTo")} ${formatPrice(filters.maxPrice)}`;
  }
  return "";
};

// Get result count for a search
const getResultCount = (search: SearchFiltersTemp): number => {
  return resultCounts.value[search.id || ""] || 0;
};

// Save current search
const saveCurrentSearch = async () => {
  if (!saveSearchName.value.trim()) return;

  try {
    isSaving.value = true;
    await saveSearch(props.currentFilters, saveSearchName.value.trim());
    showSaveDialog.value = false;
    saveSearchName.value = "";
  } catch (error) {
    console.error("Error saving search:", error);
    // Handle error (show toast, etc.)
  } finally {
    isSaving.value = false;
  }
};

// Load a saved search
const loadSearch = (search: SearchFiltersTemp) => {
  emit("load-search", search);
};

// Delete a saved search
const deleteSearch = async (searchId: string) => {
  if (confirm($i18n.t("search.confirmDeleteSearch"))) {
    try {
      await deleteSavedSearch(searchId);
    } catch (error) {
      console.error("Error deleting search:", error);
      // Handle error
    }
  }
};

// Load result counts for saved searches
const loadResultCounts = async () => {
  for (const search of savedSearches.value) {
    if (search.id) {
      try {
        const count = await getSearchCount(search);
        resultCounts.value[search.id] = count;
      } catch (error) {
        console.error("Error getting result count:", error);
      }
    }
  }
};

// Watch for changes in saved searches
watch(
  savedSearches,
  () => {
    loadResultCounts();
  },
  { immediate: true }
);

// Initialize
onMounted(() => {
  loadSavedSearches();
});
</script>
