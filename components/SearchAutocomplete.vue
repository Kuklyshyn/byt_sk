<template>
  <div class="relative">
    <div class="relative">
      <input
        ref="inputRef"
        v-model="query"
        type="text"
        :placeholder="placeholder"
        class="w-full px-4 py-3 pr-12 border border-gray-200 rounded-lg focus:outline-none text-gray-900 focus:ring-2 focus:ring-orange-500 focus:border-transparent"
        @input="handleInput"
        @focus="showSuggestions = true"
        @blur="handleBlur"
        @keydown="handleKeydown"
      />

      <!-- Search Icon -->
      <div class="absolute right-3 top-1/2 transform -translate-y-1/2">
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
        <div
          v-else
          class="animate-spin rounded-full h-5 w-5 border-b-2 border-orange-500"
        ></div>
      </div>
    </div>

    <!-- Suggestions Dropdown -->
    <div
      v-if="
        showSuggestions && (suggestions.length > 0 || searchHistory.length > 0)
      "
      class="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-80 overflow-y-auto"
    >
      <!-- Current Suggestions -->
      <div v-if="suggestions.length > 0">
        <div
          class="px-4 py-2 text-xs font-medium text-gray-500 bg-gray-50 border-b"
        >
          Návrhy
        </div>
        <button
          v-for="(suggestion, index) in suggestions"
          :key="`suggestion-${index}`"
          type="button"
          class="w-full px-4 py-3 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none border-b border-gray-100 last:border-b-0"
          :class="{
            'bg-gray-50': selectedIndex === index,
          }"
          @click="selectSuggestion(suggestion)"
        >
          <div class="flex items-center space-x-3">
            <!-- Icon based on suggestion type -->
            <div class="flex-shrink-0">
              <svg
                v-if="suggestion.type === 'category'"
                class="w-4 h-4 text-blue-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                />
              </svg>
              <svg
                v-else-if="suggestion.type === 'location'"
                class="w-4 h-4 text-green-500"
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
              <svg
                v-else
                class="w-4 h-4 text-gray-400"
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
            </div>

            <div class="flex-1 min-w-0">
              <div class="text-sm font-medium text-gray-900 truncate">
                {{ suggestion.label }}
              </div>
              <div
                v-if="suggestion.type !== 'query'"
                class="text-xs text-gray-500"
              >
                {{ getSuggestionTypeLabel(suggestion.type) }}
              </div>
            </div>

            <div v-if="suggestion.count" class="text-xs text-gray-400">
              {{ suggestion.count }}
            </div>
          </div>
        </button>
      </div>

      <!-- Search History -->
      <div v-if="searchHistory.length > 0 && !query">
        <div
          class="px-4 py-2 text-xs font-medium text-gray-500 bg-gray-50 border-b flex items-center justify-between"
        >
          Nedávne vyhľadávania
          <button
            type="button"
            @click="clearHistory"
            class="text-orange-500 hover:text-orange-600 text-xs"
          >
            Vymazať
          </button>
        </div>
        <button
          v-for="(historyItem, index) in searchHistory.slice(0, 5)"
          :key="`history-${index}`"
          type="button"
          class="w-full px-4 py-3 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none border-b border-gray-100 last:border-b-0"
          :class="{
            'bg-gray-50': selectedIndex === suggestions.length + index,
          }"
          @click="selectHistoryItem(historyItem)"
        >
          <div class="flex items-center space-x-3">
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
                d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span class="text-sm text-gray-700">{{ historyItem }}</span>
          </div>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { SearchSuggestion } from "~/composables/useAdvancedSearch";

interface Props {
  modelValue: string;
  placeholder?: string;
}

interface Emits {
  (e: "update:modelValue", value: string): void;
  (e: "search", query: string): void;
  (e: "suggestion-selected", suggestion: SearchSuggestion): void;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: "Hľadať...",
});

const emit = defineEmits<Emits>();

// Composables
const { getSearchSuggestions, searchHistory, clearSearchHistory } =
  useAdvancedSearch();
const { $i18n } = useNuxtApp();

// Component state
const inputRef = ref<HTMLInputElement>();
const query = ref(props.modelValue);
const suggestions = ref<SearchSuggestion[]>([]);
const showSuggestions = ref(false);
const isLoading = ref(false);
const selectedIndex = ref(-1);

// Debounced search for suggestions
let searchTimeout: NodeJS.Timeout;

// Watch for external changes to modelValue
watch(
  () => props.modelValue,
  (newValue) => {
    query.value = newValue;
  }
);

// Watch for query changes and emit to parent
watch(query, (newQuery) => {
  emit("update:modelValue", newQuery);
});

// Handle input changes
const handleInput = () => {
  selectedIndex.value = -1;

  if (searchTimeout) {
    clearTimeout(searchTimeout);
  }

  if (query.value.length >= 2) {
    isLoading.value = true;
    searchTimeout = setTimeout(async () => {
      try {
        suggestions.value = await getSearchSuggestions(query.value);
      } catch (error) {
        console.error("Error getting suggestions:", error);
        suggestions.value = [];
      } finally {
        isLoading.value = false;
      }
    }, 300);
  } else {
    suggestions.value = [];
    isLoading.value = false;
  }
};

// Handle blur event (with delay to allow click on suggestions)
const handleBlur = () => {
  setTimeout(() => {
    showSuggestions.value = false;
    selectedIndex.value = -1;
  }, 200);
};

// Handle keyboard navigation
const handleKeydown = (event: KeyboardEvent) => {
  const totalItems =
    suggestions.value.length + (query.value ? 0 : searchHistory.value.length);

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
        if (selectedIndex.value < suggestions.value.length) {
          selectSuggestion(suggestions.value[selectedIndex.value]);
        } else {
          const historyIndex = selectedIndex.value - suggestions.value.length;
          selectHistoryItem(searchHistory.value[historyIndex]);
        }
      } else {
        emit("search", query.value);
        showSuggestions.value = false;
      }
      break;
    case "Escape":
      showSuggestions.value = false;
      selectedIndex.value = -1;
      inputRef.value?.blur();
      break;
  }
};

// Select a suggestion
const selectSuggestion = (suggestion: SearchSuggestion) => {
  query.value = suggestion.label;
  showSuggestions.value = false;
  selectedIndex.value = -1;
  emit("suggestion-selected", suggestion);
  emit("search", suggestion.label);
};

// Select a history item
const selectHistoryItem = (historyItem: string) => {
  query.value = historyItem;
  showSuggestions.value = false;
  selectedIndex.value = -1;
  emit("search", historyItem);
};

// Clear search history
const clearHistory = () => {
  clearSearchHistory();
};

// Get suggestion type label
const getSuggestionTypeLabel = (type: string): string => {
  switch (type) {
    case "category":
      return $i18n.t("common.category");
    case "location":
      return $i18n.t("common.location");
    default:
      return "";
  }
};

// Focus input method (exposed to parent)
const focus = () => {
  inputRef.value?.focus();
};

defineExpose({
  focus,
});
</script>
