<template>
  <div class="bg-white rounded-lg shadow-sm">
    <form @submit.prevent="handleSubmit" class="space-y-6 px-8 py-6">
      <!-- Form Header -->
      <div class="border-b border-gray-200 pb-6">
        <h2 class="text-2xl font-bold text-gray-900">
          {{ isEditing ? "Upraviť inzerát" : "Pridať nový inzerát" }}
        </h2>
        <p class="mt-2 text-sm text-gray-600">
          Vyplňte všetky povinné polia označené hviezdičkou (*)
        </p>
      </div>

      <!-- Title -->
      <div>
        <label for="title" class="block text-sm font-medium text-gray-700 mb-2">
          Názov inzerátu *
        </label>
        <input
          id="title"
          v-model="form.title"
          type="text"
          required
          maxlength="100"
          class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
          :class="{ 'border-red-500': errors.title }"
          placeholder="Napr. iPhone 13 Pro Max 256GB - ako nový"
        />
        <div class="flex justify-between mt-1">
          <p v-if="errors.title" class="text-sm text-red-600">
            {{ errors.title }}
          </p>
          <p class="text-sm text-gray-500 ml-auto">
            {{ form.title.length }}/100
          </p>
        </div>
      </div>

      <!-- Main Transaction Type Selection -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-3">
          Čo chcete urobiť? *
        </label>
        <div class="grid grid-cols-2 gap-4">
          <button
            type="button"
            @click="setMainTransactionType('sale')"
            class="p-4 border-2 rounded-lg text-left transition-all hover:border-orange-300 hover:bg-orange-50"
            :class="{
              'border-orange-500 bg-orange-50': mainTransactionType === 'sale',
              'border-gray-200': mainTransactionType !== 'sale',
            }"
          >
            <div class="flex items-center space-x-3">
              <div class="text-2xl">💰</div>
              <div>
                <div class="font-medium text-gray-900">Predaj</div>
                <div class="text-sm text-gray-500">
                  Predávam tovar/nehnuteľnosť
                </div>
              </div>
            </div>
          </button>

          <button
            type="button"
            @click="setMainTransactionType('rent')"
            class="p-4 border-2 rounded-lg text-left transition-all hover:border-orange-300 hover:bg-orange-50"
            :class="{
              'border-orange-500 bg-orange-50': mainTransactionType === 'rent',
              'border-gray-200': mainTransactionType !== 'rent',
            }"
          >
            <div class="flex items-center space-x-3">
              <div class="text-2xl">🏠</div>
              <div>
                <div class="font-medium text-gray-900">Prenájom</div>
                <div class="text-sm text-gray-500">Prenajímam nehnuteľnosť</div>
              </div>
            </div>
          </button>
        </div>
        <p
          v-if="errors.main_transaction_type"
          class="mt-1 text-sm text-red-600"
        >
          {{ errors.main_transaction_type }}
        </p>
      </div>

      <!-- Category Selection (show only after main transaction type is selected) -->
      <div v-if="mainTransactionType">
        <CategorySelector
          v-model="form.category"
          :required="true"
          @update:modelValue="onCategoryChange"
        />
        <p v-if="errors.category" class="mt-1 text-sm text-red-600">
          {{ errors.category }}
        </p>
      </div>

      <!-- Additional Transaction Type for Real Estate (show only for real estate categories) -->
      <div v-if="isRealEstateCategory && mainTransactionType === 'rent'">
        <div class="p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div class="flex items-center space-x-2">
            <div class="text-blue-600">ℹ️</div>
            <div class="text-sm text-blue-800">
              Pre nehnuteľnosti je automaticky nastavený prenájom
            </div>
          </div>
        </div>
      </div>

      <div v-if="isRealEstateCategory && mainTransactionType === 'sale'">
        <div class="p-4 bg-green-50 border border-green-200 rounded-lg">
          <div class="flex items-center space-x-2">
            <div class="text-green-600">ℹ️</div>
            <div class="text-sm text-green-800">
              Pre nehnuteľnosti je automaticky nastavený predaj
            </div>
          </div>
        </div>
      </div>

      <!-- Real Estate Fields (show only for real estate categories) -->
      <div v-if="isRealEstateCategory" class="space-y-4">
        <h3 class="text-lg font-medium text-gray-900">Detaily nehnuteľnosti</h3>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <!-- Total Area -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Celková plocha (m²) *
            </label>
            <input
              v-model.number="form.area_total"
              type="number"
              min="1"
              step="0.1"
              required
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              :class="{ 'border-red-500': errors.area_total }"
              placeholder="Zadajte plochu v m²"
            />
            <p v-if="errors.area_total" class="mt-1 text-sm text-red-600">
              {{ errors.area_total }}
            </p>
          </div>

          <!-- Living Area -->
          <div v-if="!isLandCategory">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Obytná plocha (m²)
            </label>
            <input
              v-model.number="form.area_living"
              type="number"
              min="1"
              step="0.1"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              placeholder="0"
            />
          </div>

          <!-- Rooms -->
          <div v-if="!isLandCategory">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Počet izieb
            </label>
            <select
              v-model.number="form.rooms"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            >
              <option :value="null">Nevyplnené</option>
              <option v-for="i in 10" :key="i" :value="i">{{ i }}</option>
            </select>
          </div>

          <!-- Bedrooms -->
          <div v-if="!isLandCategory">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Spálne
            </label>
            <select
              v-model.number="form.bedrooms"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            >
              <option :value="null">Nevyplnené</option>
              <option v-for="i in 8" :key="i" :value="i">{{ i }}</option>
            </select>
          </div>
        </div>

        <!-- Floor and Building Info -->
        <div
          v-if="isApartmentCategory || isCommercialCategory"
          class="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          <!-- Floor -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Poschodie
            </label>
            <input
              v-model.number="form.floor"
              type="number"
              min="0"
              max="100"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              placeholder="0"
            />
          </div>

          <!-- Total Floors -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Celkom poschodí
            </label>
            <input
              v-model.number="form.total_floors"
              type="number"
              min="1"
              max="100"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              placeholder="1"
            />
          </div>

          <!-- Construction Year -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Rok výstavby
            </label>
            <input
              v-model.number="form.construction_year"
              type="number"
              :min="1800"
              :max="new Date().getFullYear() + 10"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              :placeholder="new Date().getFullYear().toString()"
            />
          </div>

          <!-- Building Type -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Typ stavby
            </label>
            <select
              v-model="form.building_type"
              class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
            >
              <option value="">Nevyplnené</option>
              <option value="panel">Panelový</option>
              <option value="brick">Tehlový</option>
              <option value="monolith">Monolitický</option>
              <option value="wood">Drevený</option>
              <option value="other">Iný</option>
            </select>
          </div>
        </div>

        <!-- Additional Features -->
        <div>
          <div class="grid grid-cols-2 gap-4">
            <!-- Balcony -->
            <div v-if="isApartmentCategory || isHouseCategory">
              <div class="flex items-center space-x-3 mb-3">
                <input
                  v-model="form.has_balcony"
                  type="checkbox"
                  id="has_balcony"
                  class="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                />
                <label
                  for="has_balcony"
                  class="text-sm font-medium text-gray-700"
                >
                  Balkón/Lodžia
                </label>
              </div>
            </div>

            <!-- Parking -->
            <div>
              <div class="flex items-center space-x-3 mb-3">
                <input
                  v-model="form.has_parking"
                  type="checkbox"
                  id="has_parking"
                  class="rounded border-gray-300 text-orange-500 focus:ring-orange-500"
                />
                <label
                  for="has_parking"
                  class="text-sm font-medium text-gray-700"
                >
                  Parkovanie
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Price and Location Row -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
        <!-- Price -->
        <div>
          <label
            for="price"
            class="block text-sm font-medium text-gray-700 mb-2"
          >
            Cena (€) *
          </label>
          <div class="relative">
            <input
              id="price"
              v-model.number="form.price"
              type="number"
              min="0"
              step="0.01"
              required
              class="w-full px-3 py-2 sm:px-4 sm:py-3 pr-8 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-base"
              :class="{ 'border-red-500': errors.price }"
              placeholder="0.00"
            />
            <span class="absolute right-3 top-3 text-gray-500">€</span>
          </div>
          <p v-if="errors.price" class="mt-1 text-sm text-red-600">
            {{ errors.price }}
          </p>
        </div>

        <!-- Location -->
        <div>
          <LocationSelector v-model="form.location" :required="true" />
          <p v-if="errors.location" class="mt-1 text-sm text-red-600">
            {{ errors.location }}
          </p>
        </div>
      </div>

      <!-- Description -->
      <div>
        <label
          for="description"
          class="block text-sm font-medium text-gray-700 mb-2"
        >
          Popis *
        </label>
        <textarea
          id="description"
          v-model="form.description"
          :rows="isMobile ? 4 : 6"
          required
          maxlength="2000"
          class="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none text-base"
          :class="{ 'border-red-500': errors.description }"
          placeholder="Opíšte váš inzerát podrobne. Uveďte stav, vek, prípadné vady a ďalšie dôležité informácie..."
        ></textarea>
        <div class="flex justify-between mt-1">
          <p v-if="errors.description" class="text-sm text-red-600">
            {{ errors.description }}
          </p>
          <p class="text-sm text-gray-500 ml-auto">
            {{ form.description.length }}/2000
          </p>
        </div>
      </div>

      <!-- Image Upload Section -->
      <div>
        <ImageUpload v-model="form.images" :max-images="8" :max-size-m-b="5" />
      </div>

      <!-- Error Message -->
      <div
        v-if="submitError"
        class="p-4 bg-red-50 border border-red-200 rounded-lg"
      >
        <div class="flex">
          <svg
            class="h-5 w-5 text-red-400 mr-2"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clip-rule="evenodd"
            />
          </svg>
          <p class="text-sm text-red-600">{{ submitError }}</p>
        </div>
      </div>

      <!-- Success Message -->
      <div
        v-if="submitSuccess"
        class="p-4 bg-green-50 border border-green-200 rounded-lg"
      >
        <div class="flex">
          <svg
            class="h-5 w-5 text-green-400 mr-2"
            viewBox="0 0 20 20"
            fill="currentColor"
          >
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clip-rule="evenodd"
            />
          </svg>
          <p class="text-sm text-green-600">{{ submitSuccess }}</p>
        </div>
      </div>

      <!-- Form Actions -->
      <div
        class="flex flex-col sm:flex-row sm:justify-between gap-4 pt-6 border-t border-gray-200"
      >
        <button
          type="button"
          @click="$emit('cancel')"
          class="order-2 sm:order-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
        >
          Zrušiť
        </button>

        <button
          type="submit"
          :disabled="isSubmitting"
          class="order-1 sm:order-2 px-8 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="isSubmitting" class="flex items-center justify-center">
            <svg
              class="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
              xmlns="http://www.w3.org/2000/svg"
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
            {{ isEditing ? "Ukladám..." : "Pridávam..." }}
          </span>
          <span v-else>
            {{ isEditing ? "Uložiť zmeny" : "Pridať inzerát" }}
          </span>
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import type { CreateAdData, UpdateAdData } from "~/composables/useAds";

interface Props {
  initialData?: Partial<CreateAdData>;
  isEditing?: boolean;
  adId?: string;
}

interface Emits {
  (e: "submit", data: CreateAdData | UpdateAdData): void;
  (e: "cancel"): void;
  (e: "success", ad: any): void;
}

const props = withDefaults(defineProps<Props>(), {
  isEditing: false,
});

const emit = defineEmits<Emits>();

// Composables
const { validateAdData } = useAds();

// Form state
const form = reactive({
  title: props.initialData?.title || "",
  category: props.initialData?.category || "",
  transaction_type: props.initialData?.transaction_type || "",
  price: props.initialData?.price || 0,
  location: props.initialData?.location || "",
  description: props.initialData?.description || "",
  images: props.initialData?.images || [],

  // Real estate fields
  area_total: props.initialData?.area_total || undefined,
  area_living: props.initialData?.area_living || undefined,
  rooms: props.initialData?.rooms || undefined,
  bedrooms: props.initialData?.bedrooms || undefined,
  floor: props.initialData?.floor || undefined,
  total_floors: props.initialData?.total_floors || undefined,
  construction_year: props.initialData?.construction_year || undefined,
  building_type: props.initialData?.building_type || "",
  has_balcony: props.initialData?.has_balcony || false,
  has_parking: props.initialData?.has_parking || false,
});

// Component state
const isSubmitting = ref(false);
const submitError = ref("");
const submitSuccess = ref("");
const errors = ref<Record<string, string>>({});

// Main transaction type (separate from real estate transaction_type)
const mainTransactionType = ref("");

// Real estate categories
const realEstateCategories = [
  "apartment",
  "house",
  "land",
  "commercial",
  "garage",
];
const isRealEstateCategory = computed(() => {
  // Check if category starts with any real estate category
  return realEstateCategories.some((category) =>
    form.category.startsWith(category)
  );
});

// Helper computed properties for category checks
const isLandCategory = computed(() => form.category.startsWith("land"));
const isApartmentCategory = computed(() =>
  form.category.startsWith("apartment")
);
const isHouseCategory = computed(() => form.category.startsWith("house"));
const isCommercialCategory = computed(() =>
  form.category.startsWith("commercial")
);

// Mobile detection
const isMobile = ref(false);

// Check if device is mobile
const checkMobile = () => {
  if (process.client) {
    isMobile.value = window.innerWidth < 768;
  }
};

// Handle main transaction type selection
const setMainTransactionType = (type: string) => {
  mainTransactionType.value = type;
  // Reset form when changing main transaction type
  form.category = "";
  form.transaction_type = type; // Set transaction_type for real estate
  form.area_total = undefined;
  form.area_living = undefined;
  form.rooms = undefined;
  form.bedrooms = undefined;
  form.floor = undefined;
  form.total_floors = undefined;
  form.construction_year = undefined;
  form.building_type = "";
  form.has_balcony = false;
  form.has_parking = false;
};

// Handle category change
const onCategoryChange = (newCategory: string) => {
  // Check if new category is a real estate category (including subcategories)
  const isRealEstate = realEstateCategories.some((category) =>
    newCategory.startsWith(category)
  );

  // Set transaction_type for real estate categories
  if (isRealEstate) {
    form.transaction_type = mainTransactionType.value;
  } else {
    form.transaction_type = "";
  }

  // Reset real estate fields when switching away from real estate categories
  if (!isRealEstate) {
    form.area_total = undefined;
    form.area_living = undefined;
    form.rooms = undefined;
    form.bedrooms = undefined;
    form.floor = undefined;
    form.total_floors = undefined;
    form.construction_year = undefined;
    form.building_type = "";
    form.has_balcony = false;
    form.has_parking = false;
  }
};

// Image upload is now handled by ImageUpload component

// Validate form
const validateForm = () => {
  const validation = validateAdData(form);
  errors.value = validation.errors;
  return validation.isValid;
};

// Handle form submission
const handleSubmit = async () => {
  try {
    console.log("AdForm: handleSubmit started");
    isSubmitting.value = true;
    submitError.value = "";
    submitSuccess.value = "";

    // Check authentication first
    const supabase = useSupabaseClient();
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session?.user) {
      console.log("AdForm: User not authenticated");
      submitError.value =
        "Nie ste prihlásený. Prihláste sa prosím a skúste znovu.";
      return;
    }

    console.log("AdForm: User authenticated, validating form");
    console.log("AdForm: Form data:", form);

    // Validate form
    if (!validateForm()) {
      console.log("AdForm: Form validation failed");
      console.log("AdForm: Validation errors:", errors.value);
      return;
    }

    console.log("AdForm: Form validation passed, emitting submit event");

    // Emit submit event
    emit("submit", form);

    submitSuccess.value = props.isEditing
      ? "Inzerát bol úspešne aktualizovaný!"
      : "Inzerát bol úspešne pridaný!";
  } catch (error: any) {
    console.error("AdForm: Error in handleSubmit:", error);
    submitError.value =
      error.message || "Nastala chyba pri spracovaní formulára";
  } finally {
    isSubmitting.value = false;
  }
};

// Watch form changes for validation
watch(
  form,
  () => {
    if (Object.keys(errors.value).length > 0) {
      validateForm();
    }
  },
  { deep: true }
);

// Initialize mobile detection
onMounted(() => {
  checkMobile();
  window.addEventListener("resize", checkMobile);
});

onUnmounted(() => {
  if (process.client) {
    window.removeEventListener("resize", checkMobile);
  }
});
</script>
