<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Test List Advertisements</h1>

    <div class="mb-4 flex space-x-4">
      <button
        @click="loadAds"
        :disabled="loading"
        class="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {{ loading ? "Loading..." : "Reload Ads" }}
      </button>

      <button
        @click="loadProperties"
        :disabled="loading"
        class="bg-green-500 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {{ loading ? "Loading..." : "Load Properties (Direct)" }}
      </button>
    </div>

    <div
      v-if="error"
      class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4"
    >
      <h3 class="font-bold">Error:</h3>
      <pre>{{ JSON.stringify(error, null, 2) }}</pre>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <div
        v-for="ad in ads"
        :key="ad.id"
        class="border rounded-lg p-4 shadow-sm"
      >
        <div class="mb-2">
          <h3 class="font-bold text-lg">{{ ad.title }}</h3>
          <p class="text-sm text-gray-600">
            {{ ad.category }} • {{ ad.location }}
          </p>
        </div>

        <p class="text-gray-700 mb-2 line-clamp-3">{{ ad.description }}</p>

        <div class="flex justify-between items-center mb-2">
          <span class="text-xl font-bold text-green-600"
            >€{{ ad.price?.toLocaleString() }}</span
          >
          <span
            class="px-2 py-1 rounded text-xs"
            :class="getStatusClass(ad.status)"
          >
            {{ ad.status }}
          </span>
        </div>

        <div
          v-if="ad.area_total || ad.rooms"
          class="text-sm text-gray-600 mb-2"
        >
          <span v-if="ad.area_total">{{ ad.area_total }}m²</span>
          <span v-if="ad.area_total && ad.rooms"> • </span>
          <span v-if="ad.rooms">{{ ad.rooms }} rooms</span>
        </div>

        <div
          v-if="ad.has_balcony || ad.has_parking"
          class="text-sm text-gray-600 mb-2"
        >
          <span
            v-if="ad.has_balcony"
            class="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs mr-1"
          >
            Balcony
          </span>
          <span
            v-if="ad.has_parking"
            class="inline-block bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs"
          >
            Parking
          </span>
        </div>

        <div class="text-xs text-gray-500">
          <p>ID: {{ ad.id }}</p>
          <p>Created: {{ new Date(ad.created_at).toLocaleDateString() }}</p>
          <p>Table: {{ ad.source || "properties" }}</p>
        </div>
      </div>
    </div>

    <div
      v-if="ads.length === 0 && !loading"
      class="text-center py-8 text-gray-500"
    >
      <p>No advertisements found.</p>
    </div>

    <div class="mt-8">
      <h2 class="text-xl font-bold mb-4">Debug Information</h2>
      <div class="bg-gray-100 p-4 rounded">
        <p><strong>Total ads loaded:</strong> {{ ads.length }}</p>
        <p><strong>Loading state:</strong> {{ loading }}</p>
        <p><strong>User authenticated:</strong> {{ !!user }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
const { getAds } = useAds();
const supabase = useSupabaseClient();
const user = useSupabaseUser();

const loading = ref(false);
const error = ref(null);
const ads = ref([]);

const getStatusClass = (status) => {
  switch (status) {
    case "ACTIVE":
    case "active":
      return "bg-green-100 text-green-800";
    case "SOLD":
    case "sold":
      return "bg-red-100 text-red-800";
    case "EXPIRED":
    case "expired":
      return "bg-yellow-100 text-yellow-800";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

const loadAds = async () => {
  loading.value = true;
  error.value = null;

  try {
    console.log("Loading ads using useAds composable...");
    const result = await getAds({}, 20, 0);
    ads.value = result.map((ad) => ({ ...ad, source: "useAds" }));
    console.log("Loaded ads:", result);
  } catch (err) {
    console.error("Error loading ads:", err);
    error.value = {
      message: err.message,
      code: err.code,
      details: err,
    };
  } finally {
    loading.value = false;
  }
};

const loadProperties = async () => {
  loading.value = true;
  error.value = null;

  try {
    console.log("Loading properties directly from Supabase...");
    const { data, error: supabaseError } = await supabase
      .from("properties")
      .select("*")
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .limit(20);

    if (supabaseError) {
      throw supabaseError;
    }

    // Convert properties to ad format for display
    ads.value = (data || []).map((property) => ({
      id: property.id,
      title: property.title,
      description: property.description,
      price: property.price,
      category: property.property_type,
      location: property.city,
      status:
        property.status === "active"
          ? "ACTIVE"
          : property.status?.toUpperCase(),
      created_at: property.created_at,
      area_total: property.area_total,
      rooms: property.rooms,
      has_balcony: property.features?.includes("balcony"),
      has_parking: property.features?.includes("parking"),
      source: "direct",
    }));

    console.log("Loaded properties:", data);
  } catch (err) {
    console.error("Error loading properties:", err);
    error.value = {
      message: err.message,
      code: err.code,
      details: err,
    };
  } finally {
    loading.value = false;
  }
};

// Load ads on mount
onMounted(() => {
  loadAds();
});
</script>

<style scoped>
.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
