<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Quick Test</h1>

    <div v-if="!user" class="mb-4">
      <p class="mb-2">Please login first:</p>
      <button @click="login" class="bg-blue-500 text-white px-4 py-2 rounded">
        Login
      </button>
    </div>

    <div v-else class="space-y-4">
      <div>
        <h2 class="text-lg font-bold">User Info:</h2>
        <p>ID: {{ user.id }}</p>
        <p>Email: {{ user.email }}</p>
      </div>

      <div>
        <button
          @click="createQuickAd"
          :disabled="loading"
          class="bg-green-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {{ loading ? "Creating..." : "Create Quick Ad" }}
        </button>
      </div>

      <div>
        <button
          @click="checkDatabase"
          :disabled="loading"
          class="bg-purple-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {{ loading ? "Checking..." : "Check Database" }}
        </button>
      </div>
    </div>

    <div v-if="result" class="mt-4 p-4 border rounded">
      <h3 class="font-bold">Result:</h3>
      <pre>{{ JSON.stringify(result, null, 2) }}</pre>
    </div>
  </div>
</template>

<script setup>
const { createAd } = useAds();
const supabase = useSupabaseClient();
const user = useSupabaseUser();

const loading = ref(false);
const result = ref(null);

const login = async () => {
  try {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/quick-test`,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
  }
};

const createQuickAd = async () => {
  loading.value = true;
  result.value = null;

  try {
    const adData = {
      title: `Quick Test ${Date.now()}`,
      description: "Quick test ad with minimal data to verify creation works.",
      price: 100000,
      category: "apartment",
      location: "Bratislava",
      area_total: 50,
      images: [],
    };

    console.log("Creating ad:", adData);
    const ad = await createAd(adData);

    result.value = {
      action: "create",
      success: true,
      data: ad,
    };
  } catch (err) {
    console.error("Error:", err);
    result.value = {
      action: "create",
      success: false,
      error: err.message,
      details: err,
    };
  } finally {
    loading.value = false;
  }
};

const checkDatabase = async () => {
  loading.value = true;
  result.value = null;

  try {
    const { data, error } = await supabase
      .from("properties")
      .select("id, title, created_at, user_id")
      .eq("user_id", user.value.id)
      .order("created_at", { ascending: false })
      .limit(5);

    if (error) throw error;

    result.value = {
      action: "check",
      success: true,
      count: data?.length || 0,
      data: data,
    };
  } catch (err) {
    console.error("Error:", err);
    result.value = {
      action: "check",
      success: false,
      error: err.message,
    };
  } finally {
    loading.value = false;
  }
};
</script>
