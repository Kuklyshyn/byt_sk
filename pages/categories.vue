<template>
  <div class="min-h-screen bg-gray-50">
    <div class="container mx-auto px-4 py-8">
      <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">Kategórie</h1>

        <div class="prose prose-lg max-w-none">
          <ul>
            <li v-for="category in mainCategories" :key="category.id">
              <NuxtLink
                :to="`/category/${category.id}`"
                class="flex items-center space-x-2 hover:text-orange-500 transition-colors py-2"
              >
                {{ getPropertyTypeIcon(category.name) }}
                {{ category.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Privacy protection policy page
definePageMeta({
  title: "Zásady ochrany súkromia - Topbyt",
  description:
    "Detailné informácie o vašich právach týkajúcich sa ochrany osobných údajov podľa GDPR",
});

// Composables
const { getMainPropertyCategories, getPropertySubcategories } =
  usePropertyCategories();
const { slovakPropertyTypes } = useLocalization();
const lastUpdated = "1. január 2025";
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

// Load initial data
const loadCategories = async () => {
  try {
    mainCategories.value = await getMainPropertyCategories();
  } catch (error) {
    console.error("Error loading categories:", error);
  }
};

// Load categories on mount
onMounted(() => {
  loadCategories();
});
const descriptionSEO = computed(() => {
  return mainCategories.value
    ? mainCategories.value
        .map(
          (category) =>
            `Kategórie na Topbyt: predaj a kúpa, kúpiť, predať, ${category.name}. Predaj v ${category.name}. Kúpiť v ${category.name}. Predaj v ${category.name}. Kúpiť v ${category.name}.`
        )
        .join(", ")
    : "Kategórie na Topbyt";
});

watchEffect(() => {
  useHead({
    title: "Kategórie - Topbyt",
    meta: [
      {
        name: "description",
        content: descriptionSEO.value,
      },
    ],
  });
});
</script>
