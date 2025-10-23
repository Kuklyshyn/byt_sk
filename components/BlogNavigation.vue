<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
    <!-- Search Bar -->
    <div class="mb-4">
      <div class="relative">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Hľadať v článkoch..."
          class="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          @input="handleSearch"
          @keyup.enter="handleSearch"
        />
        <div
          class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
        >
          <svg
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
        </div>
        <button
          v-if="searchQuery"
          @click="clearSearch"
          class="absolute inset-y-0 right-0 pr-3 flex items-center"
        >
          <svg
            class="w-4 h-4 text-gray-400 hover:text-gray-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Filters Row -->
    <div class="flex flex-wrap gap-3 items-center">
      <!-- Tag Filter -->
      <div class="flex-1 min-w-0">
        <select
          v-model="selectedTag"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
          @change="handleTagChange"
        >
          <option value="">Všetky kategórie</option>
          <option v-for="tag in availableTags" :key="tag" :value="tag">
            {{ tag }} ({{ getTagCount(tag) }})
          </option>
        </select>
      </div>

      <!-- Author Filter -->
      <div class="flex-1 min-w-0">
        <select
          v-model="selectedAuthor"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
          @change="handleAuthorChange"
        >
          <option value="">Všetci autori</option>
          <option
            v-for="author in availableAuthors"
            :key="author"
            :value="author"
          >
            {{ author }}
          </option>
        </select>
      </div>

      <!-- Sort Options -->
      <div class="flex-1 min-w-0">
        <select
          v-model="sortBy"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
          @change="handleSortChange"
        >
          <option value="newest">Najnovšie</option>
          <option value="oldest">Najstaršie</option>
          <option value="title">Podľa názvu</option>
          <option value="updated">Posledne aktualizované</option>
        </select>
      </div>

      <!-- Clear Filters Button -->
      <button
        v-if="hasActiveFilters"
        @click="clearAllFilters"
        class="px-4 py-2 text-sm text-orange-600 hover:text-orange-700 hover:bg-orange-50 rounded-lg transition-colors flex items-center"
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
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
        Vymazať
      </button>
    </div>

    <!-- Active Filters Display -->
    <div v-if="hasActiveFilters" class="mt-3 flex flex-wrap gap-2">
      <span
        v-if="searchQuery"
        class="inline-flex items-center px-3 py-1 rounded-full text-sm bg-orange-100 text-orange-800"
      >
        Hľadanie: "{{ searchQuery }}"
        <button @click="clearSearch" class="ml-2 hover:text-orange-900">
          <svg
            class="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </span>

      <span
        v-if="selectedTag"
        class="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
      >
        Kategória: {{ selectedTag }}
        <button
          @click="
            selectedTag = '';
            handleTagChange();
          "
          class="ml-2 hover:text-blue-900"
        >
          <svg
            class="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </span>

      <span
        v-if="selectedAuthor"
        class="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800"
      >
        Autor: {{ selectedAuthor }}
        <button
          @click="
            selectedAuthor = '';
            handleAuthorChange();
          "
          class="ml-2 hover:text-green-900"
        >
          <svg
            class="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </span>
    </div>

    <!-- Results Count -->
    <div v-if="showResultsCount" class="mt-3 text-sm text-gray-600">
      {{
        resultsCount === 1
          ? "Nájdený 1 článok"
          : `Nájdených ${resultsCount} článkov`
      }}
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  availableTags: string[];
  availableAuthors: string[];
  resultsCount?: number;
  showResultsCount?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  resultsCount: 0,
  showResultsCount: false,
});

// Emits
const emit = defineEmits<{
  search: [query: string];
  tagFilter: [tag: string];
  authorFilter: [author: string];
  sortChange: [sortBy: string];
  clearFilters: [];
}>();

// Reactive state
const searchQuery = ref("");
const selectedTag = ref("");
const selectedAuthor = ref("");
const sortBy = ref("newest");

// Composables
const { getAllPosts } = useBlog();

// Computed properties
const hasActiveFilters = computed(() => {
  return !!(searchQuery.value || selectedTag.value || selectedAuthor.value);
});

// Get tag count for display
const getTagCount = (tag: string) => {
  const posts = getAllPosts();
  return posts.filter(
    (post) =>
      post.status === "published" &&
      post.tags.some((postTag) => postTag.toLowerCase() === tag.toLowerCase())
  ).length;
};

// Debounced search
let searchTimeout: NodeJS.Timeout;
const handleSearch = () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    emit("search", searchQuery.value);
  }, 300);
};

// Filter handlers
const handleTagChange = () => {
  emit("tagFilter", selectedTag.value);
};

const handleAuthorChange = () => {
  emit("authorFilter", selectedAuthor.value);
};

const handleSortChange = () => {
  emit("sortChange", sortBy.value);
};

// Clear functions
const clearSearch = () => {
  searchQuery.value = "";
  emit("search", "");
};

const clearAllFilters = () => {
  searchQuery.value = "";
  selectedTag.value = "";
  selectedAuthor.value = "";
  sortBy.value = "newest";
  emit("clearFilters");
};

// Initialize from URL params if available
onMounted(() => {
  const route = useRoute();

  // Set initial values from URL params
  if (route.query.q) {
    searchQuery.value = route.query.q as string;
  }
  if (route.query.tag) {
    selectedTag.value = route.query.tag as string;
  }
  if (route.query.author) {
    selectedAuthor.value = route.query.author as string;
  }
  if (route.query.sort) {
    sortBy.value = route.query.sort as string;
  }
});

// Watch for external changes and update URL
const router = useRouter();
const route = useRoute();

const updateURL = () => {
  const query: Record<string, string> = {};

  if (searchQuery.value) query.q = searchQuery.value;
  if (selectedTag.value) query.tag = selectedTag.value;
  if (selectedAuthor.value) query.author = selectedAuthor.value;
  if (sortBy.value !== "newest") query.sort = sortBy.value;

  router.push({
    path: route.path,
    query: Object.keys(query).length > 0 ? query : undefined,
  });
};

// Watch for changes and update URL
watch(
  [searchQuery, selectedTag, selectedAuthor, sortBy],
  () => {
    updateURL();
  },
  { deep: true }
);
</script>
