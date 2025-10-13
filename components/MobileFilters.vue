<template>
  <!-- Mobile Filter Button -->
  <div class="md:hidden">
    <TouchButton
      @click="showFilters = true"
      variant="outline"
      size="md"
      class="w-full mb-4"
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
          d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z"
        />
      </svg>
      Filtre a vyhľadávanie
      <span
        v-if="activeFiltersCount > 0"
        class="ml-2 bg-orange-500 text-white text-xs rounded-full px-2 py-1"
      >
        {{ activeFiltersCount }}
      </span>
    </TouchButton>
  </div>

  <!-- Mobile Filter Modal -->
  <div
    v-if="showFilters"
    class="fixed inset-0 bg-black bg-opacity-50 z-50 md:hidden"
    @click.self="showFilters = false"
  >
    <div
      class="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl max-h-[90vh] overflow-hidden mobile-fade-in"
    >
      <!-- Header -->
      <div
        class="flex items-center justify-between p-4 border-b border-gray-200 sticky top-0 bg-white"
      >
        <h3 class="text-lg font-semibold text-gray-900">
          Filtre a vyhľadávanie
        </h3>
        <button
          @click="showFilters = false"
          class="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors min-touch"
        >
          <svg
            class="w-6 h-6"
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

      <!-- Filter Content -->
      <div
        class="p-4 overflow-y-auto smooth-scroll"
        style="max-height: calc(90vh - 140px)"
      >
        <form @submit.prevent="applyFilters" class="space-y-6">
          <!-- Search Query -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Vyhľadávanie
            </label>
            <input
              v-model="localFilters.query"
              type="text"
              placeholder="Čo hľadáte?"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            />
          </div>

          <!-- Category -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Kategória
            </label>
            <select
              v-model="localFilters.category"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            >
              <option value="">Všetky kategórie</option>
              <option
                v-for="category in categories"
                :key="category.id"
                :value="category.id"
              >
                {{ category.name }}
              </option>
            </select>
          </div>

          <!-- Location -->
          <div>
            <LocationSelector v-model="localFilters.location" />
          </div>

          <!-- Price Range -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Cenové rozpätie (€)
            </label>
            <div class="grid grid-cols-2 gap-3">
              <input
                v-model.number="localFilters.minPrice"
                type="number"
                min="0"
                step="0.01"
                placeholder="Od"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              />
              <input
                v-model.number="localFilters.maxPrice"
                type="number"
                min="0"
                step="0.01"
                placeholder="Do"
                class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              />
            </div>
          </div>

          <!-- Sort By -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Zoradiť podľa
            </label>
            <select
              v-model="localFilters.sortBy"
              class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            >
              <option value="newest">Najnovšie</option>
              <option value="oldest">Najstaršie</option>
              <option value="price_asc">Cena: od najnižšej</option>
              <option value="price_desc">Cena: od najvyššej</option>
              <option value="relevance">Relevantnosť</option>
            </select>
          </div>
        </form>
      </div>

      <!-- Footer Actions -->
      <div class="p-4 border-t border-gray-200 bg-white sticky bottom-0">
        <div class="flex gap-3">
          <button
            @click="clearFilters"
            class="flex-1 px-4 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 font-medium transition-colors"
          >
            Vymazať
          </button>
          <button
            @click="applyFilters"
            class="flex-1 px-4 py-3 text-white bg-orange-500 rounded-lg hover:bg-orange-600 font-medium transition-colors"
          >
            Použiť filtre
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  filters: {
    query: string;
    category: string;
    location: string;
    minPrice: number | null;
    maxPrice: number | null;
    sortBy: string;
  };
  categories: Array<{ id: string; name: string }>;
}

interface Emits {
  (e: "update:filters", filters: any): void;
  (e: "search"): void;
  (e: "clear"): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

// Composables removed - using direct Slovak text

// Component state
const showFilters = ref(false);
const localFilters = ref({ ...props.filters });

// Computed
const activeFiltersCount = computed(() => {
  let count = 0;
  if (localFilters.value.query) count++;
  if (localFilters.value.category) count++;
  if (localFilters.value.location) count++;
  if (localFilters.value.minPrice !== null && localFilters.value.minPrice > 0)
    count++;
  if (localFilters.value.maxPrice !== null && localFilters.value.maxPrice > 0)
    count++;
  if (localFilters.value.sortBy !== "newest") count++;
  return count;
});

// Methods
const applyFilters = () => {
  emit("update:filters", { ...localFilters.value });
  emit("search");
  showFilters.value = false;
};

const clearFilters = () => {
  localFilters.value = {
    query: "",
    category: "",
    location: "",
    minPrice: null,
    maxPrice: null,
    sortBy: "newest",
  };
  emit("update:filters", { ...localFilters.value });
  emit("clear");
  showFilters.value = false;
};

// Watch for prop changes
watch(
  () => props.filters,
  (newFilters) => {
    localFilters.value = { ...newFilters };
  },
  { deep: true }
);

// Prevent body scroll when modal is open
watch(showFilters, (isOpen) => {
  if (process.client) {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }
});

// Cleanup on unmount
onUnmounted(() => {
  if (process.client) {
    document.body.style.overflow = "";
  }
});
</script>
