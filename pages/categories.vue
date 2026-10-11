<template>
  <div class="bg-gray-50 py-8">
    <div class="container mx-auto px-4">
      <div class="max-w-4xl mx-auto bg-white rounded-lg shadow-sm p-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">
          Kategórie nehnuteľností
        </h1>
        <p class="text-gray-600 mb-6">
          Vyberte typ nehnuteľnosti a zobrazte aktuálne ponuky z celého
          Slovenska.
        </p>

        <ul class="grid sm:grid-cols-2 gap-3">
          <li v-for="category in categories" :key="category.id">
            <NuxtLink
              :to="{ path: '/properties', query: { property_type: category.id } }"
              class="flex items-center space-x-3 rounded-xl border border-gray-200 px-4 py-4 hover:border-orange-300 hover:text-orange-500 transition-colors"
            >
              <span class="text-2xl">{{ category.icon || "🏠" }}</span>
              <span class="font-medium">{{ category.name }}</span>
            </NuxtLink>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Static fallback keeps the page useful even if the database is unreachable
const fallback = [
  { id: "apartment", name: "Byty", icon: "🏠" },
  { id: "house", name: "Domy", icon: "🏡" },
  { id: "land", name: "Pozemky", icon: "🌾" },
  { id: "commercial", name: "Komerčné nehnuteľnosti", icon: "🏢" },
  { id: "garage", name: "Garáže", icon: "🚗" },
];

const { getMainPropertyCategories } = usePropertyCategories();

const { data } = await useAsyncData("categories-page", async () => {
  try {
    const rows = await getMainPropertyCategories();
    return rows.length ? rows : fallback;
  } catch {
    return fallback;
  }
});
const categories = computed(() => data.value ?? fallback);

useSeoMeta({
  title: "Kategórie nehnuteľností – byty, domy, pozemky | Topbyt",
  description:
    "Prehliadajte nehnuteľnosti na Slovensku podľa kategórie: byty, domy, pozemky, komerčné nehnuteľnosti a garáže.",
});
</script>
