<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Test Direct Property Creation</h1>

    <div
      v-if="!user"
      class="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4"
    >
      <p>You need to be logged in to create a property.</p>
      <button
        @click="login"
        class="bg-blue-500 text-white px-4 py-2 rounded mt-2"
      >
        Login
      </button>
    </div>

    <form v-else @submit.prevent="handleSubmit" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700">Title</label>
        <input
          v-model="formData.title"
          type="text"
          required
          class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700"
          >Description</label
        >
        <textarea
          v-model="formData.description"
          required
          rows="4"
          class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        ></textarea>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700">Price (€)</label>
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
          >Property Type</label
        >
        <select
          v-model="formData.property_type"
          required
          class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        >
          <option value="">Select property type</option>
          <option value="apartment">Apartment</option>
          <option value="house">House</option>
          <option value="land">Land</option>
          <option value="commercial">Commercial</option>
          <option value="garage">Garage</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700"
          >Transaction Type</label
        >
        <select
          v-model="formData.transaction_type"
          required
          class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        >
          <option value="sale">Sale</option>
          <option value="rent">Rent</option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700">Region</label>
        <input
          v-model="formData.region"
          type="text"
          required
          class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700">City</label>
        <input
          v-model="formData.city"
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
          min="0"
          class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700">Rooms</label>
        <input
          v-model.number="formData.rooms"
          type="number"
          min="0"
          class="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"
        />
      </div>

      <div class="flex space-x-4">
        <button
          type="submit"
          :disabled="loading"
          class="bg-blue-500 text-white px-6 py-2 rounded disabled:opacity-50"
        >
          {{ loading ? "Creating..." : "Create Property (Direct)" }}
        </button>

        <button
          type="button"
          @click="resetForm"
          class="bg-gray-500 text-white px-6 py-2 rounded"
        >
          Reset
        </button>
      </div>
    </form>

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
      <p>Property created with ID: {{ result.id }}</p>
      <pre class="mt-2 text-sm">{{ JSON.stringify(result, null, 2) }}</pre>
    </div>
  </div>
</template>

<script setup>
const supabase = useSupabaseClient();
const user = useSupabaseUser();

const loading = ref(false);
const error = ref(null);
const result = ref(null);

const formData = ref({
  title: "Test Property in Bratislava",
  description:
    "Beautiful 2-room apartment in the city center with modern amenities.",
  price: 150000,
  property_type: "apartment",
  transaction_type: "sale",
  region: "Bratislavský",
  city: "Bratislava",
  area_total: 65,
  rooms: 2,
});

const resetForm = () => {
  formData.value = {
    title: "",
    description: "",
    price: 0,
    property_type: "",
    transaction_type: "sale",
    region: "",
    city: "",
    area_total: null,
    rooms: null,
  };
  error.value = null;
  result.value = null;
};

const login = async () => {
  try {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/test-direct-property`,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
  }
};

const handleSubmit = async () => {
  loading.value = true;
  error.value = null;
  result.value = null;

  try {
    console.log("Creating property directly with data:", formData.value);

    const { data, error: supabaseError } = await supabase
      .from("properties")
      .insert({
        ...formData.value,
        status: "active",
        features: [],
        images: [],
        expires_at: new Date(
          Date.now() + 60 * 24 * 60 * 60 * 1000
        ).toISOString(), // 60 days
      })
      .select()
      .single();

    if (supabaseError) {
      throw supabaseError;
    }

    result.value = data;
    console.log("Property created successfully:", data);
  } catch (err) {
    console.error("Error creating property:", err);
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
