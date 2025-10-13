<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Simple Create Test</h1>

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
      <form @submit.prevent="createAd" class="space-y-4 max-w-lg">
        <div>
          <label class="block text-sm font-medium text-gray-700">Title *</label>
          <input
            v-model="formData.title"
            type="text"
            required
            class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          />
        </div>

        <div>
          <label class="block text-sm font-medium text-gray-700"
            >Description *</label
          >
          <textarea
            v-model="formData.description"
            required
            rows="3"
            class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
          ></textarea>
        </div>

        <div class="grid grid-cols-2 gap-4">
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
              >Area (m²) *</label
            >
            <input
              v-model.number="formData.area_total"
              type="number"
              required
              min="1"
              class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4">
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
            />
          </div>
        </div>

        <button
          type="submit"
          :disabled="loading"
          class="w-full bg-orange-500 text-white px-6 py-3 rounded-lg disabled:opacity-50 font-medium"
        >
          {{ loading ? "Creating..." : "Create Ad" }}
        </button>
      </form>

      <div
        v-if="result"
        class="mt-6 p-4 rounded"
        :class="result.success ? 'bg-green-100' : 'bg-red-100'"
      >
        <h3 class="font-bold">Result:</h3>
        <p v-if="result.success" class="text-green-700">
          ✅ Ad created successfully!
        </p>
        <p v-else class="text-red-700">❌ Error: {{ result.error }}</p>

        <div v-if="result.success && result.data" class="mt-2">
          <p><strong>ID:</strong> {{ result.data.id }}</p>
          <p><strong>Title:</strong> {{ result.data.title }}</p>
          <NuxtLink
            :to="`/properties/${result.data.id}`"
            class="inline-block mt-2 bg-blue-500 text-white px-3 py-1 rounded text-sm"
          >
            View Created Ad
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { createAd: createAdFunction } = useAds();
const supabase = useSupabaseClient();
const user = useSupabaseUser();

const loading = ref(false);
const result = ref(null);

const formData = ref({
  title: `Test Ad ${new Date().toLocaleTimeString()}`,
  description: "This is a test ad to verify creation works.",
  price: 120000,
  category: "apartment",
  location: "Bratislava",
  area_total: 60,
  images: [], // Add empty images array
});

const login = async () => {
  try {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/simple-create-test`,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
  }
};

const createAd = async () => {
  loading.value = true;
  result.value = null;

  try {
    console.log("Creating ad with data:", formData.value);

    const ad = await createAdFunction(formData.value);

    result.value = {
      success: true,
      data: ad,
    };

    console.log("Ad created successfully:", ad);
  } catch (err) {
    console.error("Error creating ad:", err);
    result.value = {
      success: false,
      error: err.message,
    };
  } finally {
    loading.value = false;
  }
};
</script>
