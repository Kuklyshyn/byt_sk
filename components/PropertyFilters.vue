<template>
  <div class="bg-white rounded-lg shadow-sm border border-gray-200">
    <!-- Filter Header -->
    <div
      class="px-4 py-3 border-b border-gray-200 flex items-center justify-between"
    >
      <h3 class="text-lg font-medium text-gray-900">Filtre</h3>
      <button
        v-if="hasActiveFilters"
        @click="clearAllFilters"
        class="text-sm text-orange-600 hover:text-orange-700 font-medium"
      >
        Vymazať všetko
      </button>
    </div>

    <div class="p-4 space-y-6">
      <!-- Property Type -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Typ nehnuteľnosti
        </label>
        <div class="space-y-2">
          <label
            v-for="type in propertyTypes"
            :key="type.id"
            class="flex items-center cursor-pointer"
          >
            <input
              v-model="localFilters.property_type"
              type="checkbox"
              :value="type.id"
              class="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
            />
            <span class="ml-2 text-sm text-gray-700">
              {{ type.icon }} {{ type.name }}
            </span>
          </label>
        </div>
      </div>

      <!-- Transaction Type -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Typ transakcie
        </label>
        <div class="space-y-2">
          <label
            v-for="type in transactionTypes"
            :key="type.id"
            class="flex items-center cursor-pointer"
          >
            <input
              v-model="localFilters.transaction_type"
              type="radio"
              :value="type.id"
              name="transaction_type"
              class="border-gray-300 text-orange-500 focus:ring-orange-500"
            />
            <span class="ml-2 text-sm text-gray-700">{{ type.name }}</span>
          </label>
        </div>
      </div>

      <!-- Location -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Lokalita
        </label>
        <LocationSelector
          v-model="localFilters.location"
          placeholder="Všetky lokality"
          @location-selected="onLocationSelected"
          class="w-full [&>select]:w-full [&>select]:px-3 [&>select]:py-2 [&>select]:border [&>select]:border-gray-300 [&>select]:rounded-lg [&>select]:focus:outline-none [&>select]:focus:ring-2 [&>select]:focus:ring-orange-500 [&>select]:focus:border-transparent [&>select]:text-sm [&>select]:bg-white"
        />
      </div>

      <!-- Price Range -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Cenové rozpätie (€)
        </label>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <input
              v-model.number="localFilters.min_price"
              type="number"
              min="0"
              step="1000"
              placeholder="Od"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
            />
          </div>
          <div>
            <input
              v-model.number="localFilters.max_price"
              type="number"
              min="0"
              step="1000"
              placeholder="Do"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
            />
          </div>
        </div>
      </div>

      <!-- Area Range -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Plocha (m²)
        </label>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <input
              v-model.number="localFilters.min_area"
              type="number"
              min="0"
              step="10"
              placeholder="Od"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
            />
          </div>
          <div>
            <input
              v-model.number="localFilters.max_area"
              type="number"
              min="0"
              step="10"
              placeholder="Do"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
            />
          </div>
        </div>
      </div>

      <!-- Rooms -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Počet izieb
        </label>
        <div class="flex flex-wrap gap-2">
          <label
            v-for="room in roomOptions"
            :key="room.value"
            class="flex items-center cursor-pointer"
          >
            <input
              v-model="localFilters.rooms"
              type="checkbox"
              :value="room.value"
              class="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
            />
            <span class="ml-2 text-sm text-gray-700">{{ room.label }}</span>
          </label>
        </div>
      </div>

      <!-- Floor Range -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Poschodie
        </label>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <input
              v-model.number="localFilters.floor_min"
              type="number"
              min="0"
              max="50"
              placeholder="Od"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
            />
          </div>
          <div>
            <input
              v-model.number="localFilters.floor_max"
              type="number"
              min="0"
              max="50"
              placeholder="Do"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
            />
          </div>
        </div>
      </div>

      <!-- Building Year -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Rok výstavby
        </label>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <input
              v-model.number="localFilters.building_year_min"
              type="number"
              :min="1800"
              :max="currentYear"
              placeholder="Od"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
            />
          </div>
          <div>
            <input
              v-model.number="localFilters.building_year_max"
              type="number"
              :min="1800"
              :max="currentYear + 5"
              placeholder="Do"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
            />
          </div>
        </div>
      </div>

      <!-- Condition -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Stav nehnuteľnosti
        </label>
        <div class="space-y-2">
          <label
            v-for="condition in conditionTypes"
            :key="condition.id"
            class="flex items-center cursor-pointer"
          >
            <input
              v-model="localFilters.condition"
              type="checkbox"
              :value="condition.id"
              class="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
            />
            <span class="ml-2 text-sm text-gray-700">{{ condition.name }}</span>
          </label>
        </div>
      </div>

      <!-- Features -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Vybavenie a vlastnosti
        </label>
        <div class="space-y-2 max-h-48 overflow-y-auto">
          <label
            v-for="feature in popularFeatures"
            :key="feature.id"
            class="flex items-center cursor-pointer"
          >
            <input
              v-model="localFilters.features"
              type="checkbox"
              :value="feature.id"
              class="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
            />
            <span class="ml-2 text-sm text-gray-700">{{ feature.name }}</span>
          </label>
        </div>
      </div>
    </div>

    <!-- Apply Filters Button -->
    <div class="px-4 py-3 border-t border-gray-200">
      <button
        @click="applyFilters"
        class="w-full px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium transition-colors"
      >
        Použiť filtre
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { PropertyFilters, SlovakRegion } from "~/types";

interface Props {
  modelValue: PropertyFilters;
}

interface Emits {
  (e: "update:modelValue", filters: PropertyFilters): void;
  (e: "apply", filters: PropertyFilters): void;
}

const props = defineProps<Props>();
const emit = defineEmits<Emits>();

// Composables
const {
  getMainSlovakRegions,
  getCitiesForRegion,
  getDistrictsForCity,
  getPropertyTypes,
  getTransactionTypes,
  getConditionTypes,
  getFeaturesList,
  getRoomsOptions,
} = usePropertyCategories();

// Local filters state - ensure arrays are properly initialized
const localFilters = reactive<PropertyFilters>({
  ...props.modelValue,
  // Ensure array fields are initialized as empty arrays if not provided
  property_type: props.modelValue.property_type || [],
  rooms: props.modelValue.rooms || [],
  condition: props.modelValue.condition || [],
  features: props.modelValue.features || [],
});

// Data for selects
const regions = ref<SlovakRegion[]>([]);
const cities = ref<SlovakRegion[]>([]);
const districts = ref<SlovakRegion[]>([]);
const propertyTypes = ref([]);
const transactionTypes = ref([]);
const conditionTypes = ref([]);
const features = ref([]);
const roomOptions = ref([]);

// Popular features (subset of all features)
const popularFeatures = computed(() => {
  const popular = [
    "balcony",
    "loggia",
    "terrace",
    "parking",
    "garage",
    "elevator",
    "cellar",
    "air_conditioning",
    "garden",
    "pool",
    "furnished",
  ];
  return features.value.filter((f) => popular.includes(f.id));
});

// Current year for building year filter
const currentYear = new Date().getFullYear();

// Check if there are active filters
const hasActiveFilters = computed(() => {
  return Object.values(localFilters).some((value) => {
    if (Array.isArray(value)) return value.length > 0;
    return value !== undefined && value !== null && value !== "";
  });
});

// Load data
const loadData = async () => {
  try {
    [
      regions.value,
      propertyTypes.value,
      transactionTypes.value,
      conditionTypes.value,
      features.value,
      roomOptions.value,
    ] = await Promise.all([
      getMainSlovakRegions(),
      getPropertyTypes(),
      getTransactionTypes(),
      getConditionTypes(),
      getFeaturesList(),
      getRoomsOptions(),
    ]);

    // Load cities if region is pre-selected
    if (localFilters.region) {
      cities.value = await getCitiesForRegion(localFilters.region);
    }

    // Load districts if city is pre-selected
    if (localFilters.city) {
      districts.value = await getDistrictsForCity(localFilters.city);
    }
  } catch (error) {
    console.error("Error loading filter data:", error);
  }
};

// Handle region change
const onRegionChange = async () => {
  localFilters.city = "";
  localFilters.district = "";
  cities.value = [];
  districts.value = [];

  if (localFilters.region) {
    try {
      cities.value = await getCitiesForRegion(localFilters.region);
    } catch (error) {
      console.error("Error loading cities:", error);
    }
  }
};

// Handle city change
const onCityChange = async () => {
  localFilters.district = "";
  districts.value = [];

  if (localFilters.city) {
    try {
      districts.value = await getDistrictsForCity(localFilters.city);
    } catch (error) {
      console.error("Error loading districts:", error);
    }
  }
};

// Handle location selection from LocationSelector
const onLocationSelected = (location: string) => {
  console.log("🏙️ PropertyFilters - Location selected:", location);
  localFilters.location = location;
  localFilters.city = location;
  // Clear region and district when using location selector
  localFilters.region = "";
  localFilters.district = "";

  // Automatically apply filters when location changes
  applyFilters();
};

// Clear all filters
const clearAllFilters = () => {
  Object.keys(localFilters).forEach((key) => {
    if (Array.isArray(localFilters[key])) {
      localFilters[key] = [];
    } else {
      localFilters[key] = "";
    }
  });
  cities.value = [];
  districts.value = [];
  applyFilters();
};

// Apply filters
const applyFilters = () => {
  console.log("🔧 PropertyFilters - Applying filters:", localFilters);

  // Clean up empty values
  const cleanedFilters = Object.fromEntries(
    Object.entries(localFilters).filter(([key, value]) => {
      if (Array.isArray(value)) return value.length > 0;
      return value !== undefined && value !== null && value !== "";
    })
  );

  console.log("🔧 PropertyFilters - Cleaned filters:", cleanedFilters);

  emit("update:modelValue", cleanedFilters);
  emit("apply", cleanedFilters);
};

// Watch for external changes
watch(
  () => props.modelValue,
  (newFilters) => {
    // Properly merge new filters while ensuring arrays are initialized
    Object.assign(localFilters, {
      ...newFilters,
      property_type: newFilters.property_type || [],
      rooms: newFilters.rooms || [],
      condition: newFilters.condition || [],
      features: newFilters.features || [],
    });
  },
  { deep: true }
);

// Initialize
onMounted(async () => {
  await loadData();
  console.log("🔧 PropertyFilters mounted - localFilters:", localFilters);
  console.log("🔧 PropertyFilters mounted - rooms:", localFilters.rooms);
});
</script>
