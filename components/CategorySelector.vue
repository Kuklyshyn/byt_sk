<template>
  <div class="space-y-4">
    <!-- Main Categories -->
    <div>
      <label class="block text-sm font-medium text-gray-700 mb-3">
        Kategória *
      </label>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        <button
          v-for="category in mainCategories"
          :key="category.id"
          type="button"
          @click="selectCategory(category)"
          class="p-4 border-2 rounded-lg text-left transition-all hover:border-orange-300 hover:bg-orange-50"
          :class="{
            'border-orange-500 bg-orange-50':
              selectedCategory?.id === category.id,
            'border-gray-200': selectedCategory?.id !== category.id,
          }"
        >
          <div class="flex items-center space-x-3">
            <div class="text-2xl">{{ getPropertyTypeIcon(category.name) }}</div>
            <div>
              <div class="font-medium text-gray-900 text-sm">
                {{ category.name }}
              </div>
            </div>
          </div>
        </button>
      </div>
    </div>

    <!-- Subcategories -->
    <div v-if="selectedCategory && subcategories.length > 0" class="space-y-3">
      <label class="block text-sm font-medium text-gray-700">
        Podkategória
      </label>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
        <button
          v-for="subcategory in subcategories"
          :key="subcategory.id"
          type="button"
          @click="selectSubcategory(subcategory)"
          class="p-3 border rounded-lg text-left transition-all hover:border-orange-300 hover:bg-orange-50"
          :class="{
            'border-orange-500 bg-orange-50':
              selectedSubcategory?.id === subcategory.id,
            'border-gray-200': selectedSubcategory?.id !== subcategory.id,
          }"
        >
          <div class="font-medium text-gray-900 text-sm">
            {{ subcategory.name }}
          </div>
        </button>
      </div>
    </div>

    <!-- Selected category display -->
    <div v-if="selectedCategory" class="p-3 bg-gray-50 rounded-lg">
      <div class="text-sm text-gray-600">
        Vybraná kategória:
        <span class="font-medium text-gray-900">
          {{ selectedCategory.name }}
          <span v-if="selectedSubcategory">
            → {{ selectedSubcategory.name }}</span
          >
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Category } from "~/composables/useCategories";

interface Props {
  modelValue?: string;
  required?: boolean;
}

interface Emits {
  (e: "update:modelValue", value: string): void;
}

const props = withDefaults(defineProps<Props>(), {
  required: false,
});

const emit = defineEmits<Emits>();

// Composables
const { getMainPropertyCategories, getPropertySubcategories } =
  usePropertyCategories();
const { slovakPropertyTypes } = useLocalization();

// Component state
const mainCategories = ref<Category[]>([]);
const subcategories = ref<Category[]>([]);
const selectedCategory = ref<Category | null>(null);
const selectedSubcategory = ref<Category | null>(null);

// Property type icons mapping
const propertyTypeIcons: Record<string, string> = {
  Byty: "🏠",
  Domy: "🏡",
  Pozemky: "🌾",
  "Komerčné nehnuteľnosti": "🏢",
  Garáže: "🚗",
};

// Get property type icon
const getPropertyTypeIcon = (propertyTypeName: string): string => {
  return propertyTypeIcons[propertyTypeName] || "🏠";
};

// Select main category
const selectCategory = async (category: Category) => {
  selectedCategory.value = category;
  selectedSubcategory.value = null;

  // Load subcategories
  subcategories.value = await getPropertySubcategories(category.id);

  // Emit the selected category ID
  emit("update:modelValue", category.id);
};

// Select subcategory
const selectSubcategory = (subcategory: Category) => {
  selectedSubcategory.value = subcategory;

  // Emit the selected subcategory ID
  emit("update:modelValue", subcategory.id);
};

// Load initial data
const loadCategories = async () => {
  try {
    mainCategories.value = await getMainPropertyCategories();

    // If there's an initial value, find and select the category
    if (props.modelValue) {
      // TODO: Implement finding category by ID and setting selected state
    }
  } catch (error) {
    console.error("Error loading categories:", error);
  }
};

// Watch for external value changes
watch(
  () => props.modelValue,
  async (newValue) => {
    if (newValue && !selectedCategory.value) {
      // TODO: Find and select category by ID
    }
  }
);

// Load categories on mount
onMounted(() => {
  loadCategories();
});
</script>
