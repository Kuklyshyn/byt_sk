<template>
  <div class="relative">
    <div class="relative">
      <input
        ref="searchInput"
        v-model="searchQuery"
        type="text"
        :placeholder="placeholder"
        class="w-full px-4 py-3 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
        @input="onInput"
        @focus="onFocus"
        @blur="onBlur"
        @keydown="onKeydown"
      />
      <div class="absolute inset-y-0 right-0 flex items-center pr-3">
        <svg
          v-if="!isLoading"
          class="w-5 h-5 text-gray-400"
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
        <svg
          v-else
          class="w-5 h-5 text-gray-400 animate-spin"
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
      </div>
    </div>

    <!-- Suggestions Dropdown -->
    <div
      v-if="
        showSuggestions && (suggestions.length > 0 || searchHistory.length > 0)
      "
      class="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-80 overflow-y-auto"
    >
      <!-- Search History -->
      <div v-if="searchHistory.length > 0 && !searchQuery" class="p-2">
        <div
          class="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wide"
        >
          Nedávne vyhľadávania
        </div>
        <button
          v-for="(item, index) in searchHistory.slice(0, 5)"
          :key="`history-${index}`"
          @click="selectHistoryItem(item)"
          class="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 rounded flex items-center"
        >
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
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          {{ item.query }}
        </button>
        <div class="border-t border-gray-100 my-2"></div>
      </div>

      <!-- Suggestions -->
      <div v-if="suggestions.length > 0" class="p-2">
        <div
          v-if="searchQuery"
          class="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wide"
        >
          Návrhy
        </div>
        <button
          v-for="(suggestion, index) in suggestions"
          :key="`suggestion-${index}`"
          :class="[
            'w-full px-3 py-2 text-left text-sm rounded flex items-center',
            selectedIndex === index
              ? 'bg-orange-50 text-orange-700'
              : 'text-gray-700 hover:bg-gray-50',
          ]"
          @click="selectSuggestion(suggestion)"
        >
          <span class="mr-2">{{ getSuggestionIcon(suggestion.type) }}</span>
          <div class="flex-1">
            <div class="font-medium">{{ suggestion.label }}</div>
            <div
              v-if="suggestion.type !== 'query'"
              class="text-xs text-gray-500"
            >
              {{ getSuggestionTypeLabel(suggestion.type) }}
            </div>
          </div>
        </button>
      </div>

      <!-- Popular Searches -->
      <div v-if="!searchQuery && popularSearches.length > 0" class="p-2">
        <div
          class="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wide"
        >
          Populárne vyhľadávania
        </div>
        <button
          v-for="(search, index) in popularSearches"
          :key="`popular-${index}`"
          @click="selectPopularSearch(search)"
          class="w-full px-3 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 rounded flex items-center"
        >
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
              d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
            />
          </svg>
          {{ search }}
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Suggestion {
  type: "property_type" | "location" | "query";
  label: string;
  value: string;
}

interface Props {
  modelValue: string;
  placeholder?: string;
}

interface Emits {
  (e: "update:modelValue", value: string): void;
  (e: "search", query: string): void;
  (e: "suggestion-selected", suggestion: Suggestion): void;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: "Hľadať nehnuteľnosti...",
});

const emit = defineEmits<Emits>();

// Composables
const {
  getPropertySearchSuggestions,
  getPopularPropertySearches,
  getPropertySearchHistory,
} = usePropertySearch();

// Component state
const searchInput = ref<HTMLInputElement>();
const searchQuery = ref(props.modelValue);
const suggestions = ref<Suggestion[]>([]);
const searchHistory = ref([]);
const popularSearches = ref<string[]>([]);
const showSuggestions = ref(false);
const isLoading = ref(false);
const selectedIndex = ref(-1);

// Debounced search
let searchTimeout: NodeJS.Timeout;

// Get suggestions
const getSuggestions = async (query: string) => {
  if (!query || query.length < 2) {
    suggestions.value = [];
    return;
  }

  isLoading.value = true;
  try {
    suggestions.value = await getPropertySearchSuggestions(query);
  } catch (error) {
    console.error("Error getting suggestions:", error);
    suggestions.value = [];
  } finally {
    isLoading.value = false;
  }
};

// Handle input
const onInput = () => {
  emit("update:modelValue", searchQuery.value);

  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    getSuggestions(searchQuery.value);
  }, 300);
};

// Handle focus
const onFocus = () => {
  showSuggestions.value = true;
  if (!searchQuery.value) {
    loadInitialData();
  }
};

// Handle blur
const onBlur = () => {
  // Delay hiding to allow click events on suggestions
  setTimeout(() => {
    showSuggestions.value = false;
    selectedIndex.value = -1;
  }, 200);
};

// Handle keyboard navigation
const onKeydown = (event: KeyboardEvent) => {
  if (!showSuggestions.value) return;

  const totalItems =
    suggestions.value.length +
    searchHistory.value.length +
    popularSearches.value.length;

  switch (event.key) {
    case "ArrowDown":
      event.preventDefault();
      selectedIndex.value = Math.min(selectedIndex.value + 1, totalItems - 1);
      break;
    case "ArrowUp":
      event.preventDefault();
      selectedIndex.value = Math.max(selectedIndex.value - 1, -1);
      break;
    case "Enter":
      event.preventDefault();
      if (selectedIndex.value >= 0) {
        // Select highlighted item
        if (selectedIndex.value < suggestions.value.length) {
          selectSuggestion(suggestions.value[selectedIndex.value]);
        }
      } else {
        // Search with current query
        performSearch();
      }
      break;
    case "Escape":
      showSuggestions.value = false;
      selectedIndex.value = -1;
      searchInput.value?.blur();
      break;
  }
};

// Select suggestion
const selectSuggestion = (suggestion: Suggestion) => {
  if (suggestion.type === "query") {
    searchQuery.value = suggestion.value;
    emit("update:modelValue", suggestion.value);
    performSearch();
  } else {
    emit("suggestion-selected", suggestion);
  }
  showSuggestions.value = false;
};

// Select history item
const selectHistoryItem = (item: any) => {
  searchQuery.value = item.query;
  emit("update:modelValue", item.query);
  performSearch();
  showSuggestions.value = false;
};

// Select popular search
const selectPopularSearch = (search: string) => {
  searchQuery.value = search;
  emit("update:modelValue", search);
  performSearch();
  showSuggestions.value = false;
};

// Perform search
const performSearch = () => {
  if (searchQuery.value.trim()) {
    emit("search", searchQuery.value.trim());
  }
};

// Load initial data
const loadInitialData = async () => {
  try {
    searchHistory.value = getPropertySearchHistory();
    popularSearches.value = getPopularPropertySearches();
  } catch (error) {
    console.error("Error loading initial data:", error);
  }
};

// Get suggestion icon
const getSuggestionIcon = (type: string) => {
  switch (type) {
    case "property_type":
      return "🏠";
    case "location":
      return "📍";
    case "query":
      return "🔍";
    default:
      return "🔍";
  }
};

// Get suggestion type label
const getSuggestionTypeLabel = (type: string) => {
  switch (type) {
    case "property_type":
      return "Typ nehnuteľnosti";
    case "location":
      return "Lokalita";
    default:
      return "";
  }
};

// Watch for external changes
watch(
  () => props.modelValue,
  (newValue) => {
    searchQuery.value = newValue;
  }
);

// Initialize
onMounted(() => {
  loadInitialData();
});

// Cleanup
onUnmounted(() => {
  clearTimeout(searchTimeout);
});
</script>
