<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Check Properties in Database</h1>

    <div class="space-y-4">
      <button
        @click="loadProperties"
        :disabled="loading"
        class="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {{ loading ? "Loading..." : "Load All Properties" }}
      </button>

      <button
        v-if="user"
        @click="loadMyProperties"
        :disabled="loading"
        class="bg-green-500 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {{ loading ? "Loading..." : "Load My Properties" }}
      </button>
    </div>

    <div
      v-if="error"
      class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded"
    >
      <h3 class="font-bold">Error:</h3>
      <p>{{ error }}</p>
    </div>

    <div v-if="properties.length > 0" class="mt-6">
      <h2 class="text-xl font-bold mb-4">
        Properties Found: {{ properties.length }}
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="property in properties"
          :key="property.id"
          class="border rounded-lg p-4 bg-white shadow-sm"
        >
          <h3 class="font-bold text-lg mb-2">{{ property.title }}</h3>
          <p class="text-gray-600 mb-2">
            {{ property.property_type }} • {{ property.city }}
          </p>
          <p class="text-green-600 font-semibold mb-2">
            €{{ property.price?.toLocaleString() }}
          </p>

          <div class="text-sm text-gray-500 space-y-1">
            <p><strong>Area:</strong> {{ property.area_total }}m²</p>
            <p><strong>Status:</strong> {{ property.status }}</p>
            <p>
              <strong>Created:</strong>
              {{ new Date(property.created_at).toLocaleDateString() }}
            </p>
            <p><strong>ID:</strong> {{ property.id.slice(-8) }}</p>
          </div>

          <NuxtLink
            :to="`/properties/${property.id}`"
            class="inline-block mt-3 bg-orange-500 text-white px-3 py-1 rounded text-sm hover:bg-orange-600"
          >
            View Details
          </NuxtLink>
        </div>
      </div>
    </div>

    <div
      v-else-if="!loading && !error"
      class="mt-6 text-center py-8 text-gray-500"
    >
      <p>No properties found in the database.</p>
    </div>

    <!-- User Info -->
    <div class="mt-8 p-4 bg-gray-100 rounded">
      <h3 class="font-bold mb-2">User Info</h3>
      <p><strong>Authenticated:</strong> {{ !!user }}</p>
      <p v-if="user"><strong>User ID:</strong> {{ user.id }}</p>
      <p v-if="user"><strong>Email:</strong> {{ user.email }}</p>

      <button
        v-if="!user"
        @click="login"
        class="bg-blue-500 text-white px-4 py-2 rounded mt-2"
      >
        Login with Google
      </button>
    </div>
  </div>
</template>

<script setup>
const supabase = useSupabaseClient();
const user = useSupabaseUser();

const loading = ref(false);
const error = ref(null);
const properties = ref([]);

const login = async () => {
  try {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/check-properties`,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
    error.value = err.message;
  }
};

const loadProperties = async () => {
  loading.value = true;
  error.value = null;

  try {
    const { data, error: supabaseError } = await supabase
      .from("properties")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20);

    if (supabaseError) {
      throw supabaseError;
    }

    properties.value = data || [];
    console.log("Loaded properties:", data);
  } catch (err) {
    console.error("Error loading properties:", err);
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};

const loadMyProperties = async () => {
  if (!user.value) {
    error.value = "User not authenticated";
    return;
  }

  loading.value = true;
  error.value = null;

  try {
    const { data, error: supabaseError } = await supabase
      .from("properties")
      .select("*")
      .eq("user_id", user.value.id)
      .order("created_at", { ascending: false });

    if (supabaseError) {
      throw supabaseError;
    }

    properties.value = data || [];
    console.log("Loaded my properties:", data);
  } catch (err) {
    console.error("Error loading my properties:", err);
    error.value = err.message;
  } finally {
    loading.value = false;
  }
};

// Auto-load on mount
onMounted(() => {
  loadProperties();
});
</script>
