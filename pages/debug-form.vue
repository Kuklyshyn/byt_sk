<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Debug Form Submission</h1>

    <div
      v-if="!user"
      class="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4"
    >
      <p>You need to be logged in to test form submission.</p>
      <button
        @click="login"
        class="bg-blue-500 text-white px-4 py-2 rounded mt-2"
      >
        Login
      </button>
    </div>

    <form v-else @submit.prevent="handleSubmit" class="space-y-4 max-w-md">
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
          rows="4"
          class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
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
          min="0"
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
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700">Area (m²)</label>
        <input
          v-model.number="formData.area_total"
          type="number"
          min="1"
          class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>

      <div class="flex space-x-4">
        <button
          type="submit"
          :disabled="loading"
          class="bg-blue-500 text-white px-6 py-2 rounded disabled:opacity-50"
        >
          {{ loading ? "Creating..." : "Create Ad (Debug)" }}
        </button>

        <button
          type="button"
          @click="testValidation"
          class="bg-green-500 text-white px-6 py-2 rounded"
        >
          Test Validation
        </button>
      </div>
    </form>

    <div v-if="validationResult" class="mt-4 p-4 border rounded">
      <h3 class="font-bold">Validation Result:</h3>
      <p><strong>Is Valid:</strong> {{ validationResult.isValid }}</p>
      <div v-if="Object.keys(validationResult.errors).length > 0">
        <strong>Errors:</strong>
        <ul class="list-disc list-inside">
          <li v-for="(error, field) in validationResult.errors" :key="field">
            {{ field }}: {{ error }}
          </li>
        </ul>
      </div>
    </div>

    <div
      v-if="error"
      class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded"
    >
      <h3 class="font-bold">Error:</h3>
      <pre>{{ JSON.stringify(error, null, 2) }}</pre>
    </div>

    <div
      v-if="result"
      class="mt-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded"
    >
      <h3 class="font-bold">Success!</h3>
      <p>Ad created with ID: {{ result.id }}</p>
      <pre class="mt-2 text-sm">{{ JSON.stringify(result, null, 2) }}</pre>
    </div>

    <!-- Debug Info -->
    <div class="mt-8 p-4 bg-gray-100 rounded">
      <h3 class="font-bold mb-2">Debug Info</h3>
      <p><strong>User authenticated:</strong> {{ !!user }}</p>
      <p><strong>Form data:</strong></p>
      <pre class="text-sm">{{ JSON.stringify(formData, null, 2) }}</pre>
    </div>
  </div>
</template>

<script setup>
const { createAd, validateAdData } = useAds();
const supabase = useSupabaseClient();
const user = useSupabaseUser();

const loading = ref(false);
const error = ref(null);
const result = ref(null);
const validationResult = ref(null);

const formData = ref({
  title: "Test Apartment Debug",
  description: "This is a test apartment for debugging form submission issues.",
  price: 150000,
  category: "apartment",
  location: "Bratislava",
  area_total: 65,
});

const login = async () => {
  try {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/debug-form`,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
  }
};

const testValidation = () => {
  console.log("Testing validation with data:", formData.value);
  validationResult.value = validateAdData(formData.value);
  console.log("Validation result:", validationResult.value);
};

const handleSubmit = async () => {
  loading.value = true;
  error.value = null;
  result.value = null;

  try {
    console.log("Form submission started");
    console.log("Form data:", formData.value);

    // Test validation first
    const validation = validateAdData(formData.value);
    console.log("Validation result:", validation);

    if (!validation.isValid) {
      throw new Error(
        `Validation failed: ${JSON.stringify(validation.errors)}`
      );
    }

    console.log("Validation passed, creating ad...");
    const ad = await createAd(formData.value);
    result.value = ad;
    console.log("Ad created successfully:", ad);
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
