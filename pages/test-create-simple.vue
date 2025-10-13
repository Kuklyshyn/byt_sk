<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Simple Create Ad Test</h1>

    <div
      v-if="!user"
      class="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4"
    >
      <p>You need to be logged in to create an ad.</p>
      <button
        @click="login"
        class="bg-blue-500 text-white px-4 py-2 rounded mt-2"
      >
        Login with Google
      </button>
    </div>

    <div v-else>
      <form @submit.prevent="handleSubmit" class="space-y-4 max-w-lg">
        <div>
          <label class="block text-sm font-medium text-gray-700">Title *</label>
          <input
            v-model="formData.title"
            type="text"
            required
            class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            placeholder="Enter ad title"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700"
            >Description *</label
          >
          <textarea
            v-model="formData.description"
            required
            rows="4"
            class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            placeholder="Enter ad description"
          ></textarea>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700"
            >Price (€) *</label
          >
          <input
            v-model.number="formData.price"
            type="number"
            required
            min="1"
            class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700"
            >Category *</label
          >
          <select
            v-model="formData.category"
            required
            class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          >
            <option value="">Select category</option>
            <option value="apartment">Apartment</option>
            <option value="house">House</option>
            <option value="land">Land</option>
            <option value="commercial">Commercial</option>
          </select>
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700"
            >Location *</label
          >
          <input
            v-model="formData.location"
            type="text"
            required
            class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            placeholder="Enter location"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700"
            >Area (m²)</label
          >
          <input
            v-model.number="formData.area_total"
            type="number"
            min="1"
            class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-orange-500 text-white px-6 py-3 rounded-lg disabled:opacity-50 font-medium"
        >
          {{ loading ? "Creating..." : "Pridať inzerát" }}
        </button>
      </form>

      <div
        v-if="error"
        class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded"
      >
        <h3 class="font-bold">Error:</h3>
        <p>{{ error.message }}</p>
        <pre v-if="error.details" class="mt-2 text-sm">{{
          JSON.stringify(error.details, null, 2)
        }}</pre>
      </div>

      <div
        v-if="result"
        class="mt-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded"
      >
        <h3 class="font-bold">Success!</h3>
        <p>Ad created with ID: {{ result.id }}</p>
        <NuxtLink
          :to="`/properties/${result.id}`"
          class="text-blue-600 underline"
        >
          View created ad
        </NuxtLink>
      </div>
    </div>

    <!-- Debug Info -->
    <div class="mt-8 p-4 bg-gray-100 rounded">
      <h3 class="font-bold mb-2">Debug Info</h3>
      <p><strong>User:</strong> {{ user?.email || "Not logged in" }}</p>
      <p><strong>Loading:</strong> {{ loading }}</p>
      <details class="mt-2">
        <summary class="cursor-pointer font-medium">Form Data</summary>
        <pre class="mt-2 text-sm">{{ JSON.stringify(formData, null, 2) }}</pre>
      </details>
    </div>
  </div>
</template>

<script setup>
const { createAd } = useAds();
const supabase = useSupabaseClient();
const user = useSupabaseUser();

const loading = ref(false);
const error = ref(null);
const result = ref(null);

const formData = ref({
  title: "Test Simple Ad",
  description: "This is a simple test ad to debug the creation process.",
  price: 100000,
  category: "apartment",
  location: "Bratislava",
  area_total: 50,
  images: [],
});

const login = async () => {
  try {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/test-create-simple`,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    error.value = { message: err.message, details: err };
  }
};

const handleSubmit = async () => {
  loading.value = true;
  error.value = null;
  result.value = null;

  try {
    console.log("Starting ad creation with data:", formData.value);

    const ad = await createAd(formData.value);

    console.log("Ad created successfully:", ad);
    result.value = ad;
  } catch (err) {
    console.error("Error creating ad:", err);
    error.value = {
      message: err.message,
      code: err.code,
      details: err,
    };
  } finally {
    loading.value = false;
  }
};
</script>
