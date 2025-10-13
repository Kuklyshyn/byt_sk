<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Test All Fixes</h1>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Test 1: Create property with area -->
      <div class="border rounded-lg p-4">
        <h2 class="text-lg font-bold mb-2">Test 1: Create with Area</h2>
        <button
          @click="testCreateWithArea"
          :disabled="loading"
          class="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Create Property (65m²)
        </button>
      </div>

      <!-- Test 2: Create property without area -->
      <div class="border rounded-lg p-4">
        <h2 class="text-lg font-bold mb-2">Test 2: Create without Area</h2>
        <button
          @click="testCreateWithoutArea"
          :disabled="loading"
          class="bg-green-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Create Property (No Area)
        </button>
      </div>

      <!-- Test 3: Read property -->
      <div class="border rounded-lg p-4">
        <h2 class="text-lg font-bold mb-2">Test 3: Read Property</h2>
        <input
          v-model="testPropertyId"
          placeholder="Property ID"
          class="border p-2 rounded mb-2 w-full"
        />
        <button
          @click="testReadProperty"
          :disabled="loading"
          class="bg-purple-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Read Property
        </button>
      </div>

      <!-- Test 4: List properties -->
      <div class="border rounded-lg p-4">
        <h2 class="text-lg font-bold mb-2">Test 4: List Properties</h2>
        <button
          @click="testListProperties"
          :disabled="loading"
          class="bg-orange-500 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          List Properties
        </button>
      </div>
    </div>

    <!-- Results -->
    <div v-if="results.length > 0" class="mt-6">
      <h2 class="text-xl font-bold mb-4">Test Results</h2>
      <div class="space-y-4">
        <div
          v-for="(result, index) in results"
          :key="index"
          class="border rounded p-4"
          :class="
            result.success
              ? 'bg-green-50 border-green-200'
              : 'bg-red-50 border-red-200'
          "
        >
          <div class="flex justify-between items-start mb-2">
            <h3 class="font-bold">{{ result.test }}</h3>
            <span
              class="px-2 py-1 rounded text-xs"
              :class="
                result.success
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              "
            >
              {{ result.success ? "SUCCESS" : "FAILED" }}
            </span>
          </div>
          <p class="text-sm text-gray-600 mb-2">{{ result.timestamp }}</p>
          <pre class="text-sm overflow-auto bg-gray-100 p-2 rounded">{{
            JSON.stringify(result.data, null, 2)
          }}</pre>
        </div>
      </div>
    </div>

    <!-- User Status -->
    <div class="mt-6 p-4 bg-gray-100 rounded">
      <h3 class="font-bold mb-2">User Status</h3>
      <p><strong>Authenticated:</strong> {{ !!user }}</p>
      <p v-if="user"><strong>User ID:</strong> {{ user.id }}</p>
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
const { createAd, getAd, getAds } = useAds();
const supabase = useSupabaseClient();
const user = useSupabaseUser();

const loading = ref(false);
const results = ref([]);
const testPropertyId = ref("8b4d2915-72a6-4472-b489-be53c2003cbd");

const addResult = (test, success, data) => {
  results.value.unshift({
    test,
    success,
    data,
    timestamp: new Date().toLocaleTimeString(),
  });
};

const login = async () => {
  try {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/test-fixes`,
      },
    });
  } catch (err) {
    console.error("Login error:", err);
  }
};

const testCreateWithArea = async () => {
  if (!user.value) {
    addResult("Create with Area", false, { error: "User not authenticated" });
    return;
  }

  loading.value = true;
  try {
    const adData = {
      title: "Test Apartment with Area",
      description: "Beautiful apartment in city center with specified area.",
      price: 150000,
      category: "apartment",
      transaction_type: "sale",
      location: "Bratislava",
      area_total: 65,
      rooms: 2,
    };

    const result = await createAd(adData);
    addResult("Create with Area", true, {
      id: result.id,
      area_total: result.area_total,
    });
  } catch (err) {
    addResult("Create with Area", false, {
      error: err.message,
      code: err.code,
    });
  } finally {
    loading.value = false;
  }
};

const testCreateWithoutArea = async () => {
  if (!user.value) {
    addResult("Create without Area", false, {
      error: "User not authenticated",
    });
    return;
  }

  loading.value = true;
  try {
    const adData = {
      title: "Test Service Advertisement",
      description:
        "Professional service offering without specific area requirements.",
      price: 50,
      category: "commercial",
      transaction_type: "sale",
      location: "Bratislava",
      // No area_total specified
    };

    const result = await createAd(adData);
    addResult("Create without Area", true, {
      id: result.id,
      area_total: result.area_total,
    });
  } catch (err) {
    addResult("Create without Area", false, {
      error: err.message,
      code: err.code,
    });
  } finally {
    loading.value = false;
  }
};

const testReadProperty = async () => {
  if (!testPropertyId.value) {
    addResult("Read Property", false, { error: "No property ID provided" });
    return;
  }

  loading.value = true;
  try {
    const result = await getAd(testPropertyId.value);
    addResult(
      "Read Property",
      !!result,
      result || { error: "Property not found" }
    );
  } catch (err) {
    addResult("Read Property", false, { error: err.message, code: err.code });
  } finally {
    loading.value = false;
  }
};

const testListProperties = async () => {
  loading.value = true;
  try {
    const result = await getAds({}, 5, 0);
    addResult("List Properties", true, {
      count: result.length,
      properties: result.map((p) => ({
        id: p.id,
        title: p.title,
        area_total: p.area_total,
      })),
    });
  } catch (err) {
    addResult("List Properties", false, { error: err.message, code: err.code });
  } finally {
    loading.value = false;
  }
};
</script>
