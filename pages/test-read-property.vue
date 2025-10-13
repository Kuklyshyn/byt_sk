<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Test Read Property</h1>

    <div class="mb-4">
      <input
        v-model="propertyId"
        placeholder="Enter property ID"
        class="border p-2 rounded mr-2 w-96"
      />
      <button
        @click="testReadProperty"
        class="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Test Read Property
      </button>
    </div>

    <div class="mb-4 space-x-2">
      <button
        @click="testListProperties"
        class="bg-green-500 text-white px-4 py-2 rounded"
      >
        List All Properties
      </button>

      <button
        @click="testUseRealEstate"
        class="bg-purple-500 text-white px-4 py-2 rounded"
      >
        Test useRealEstate
      </button>

      <button
        @click="testUseAds"
        class="bg-orange-500 text-white px-4 py-2 rounded"
      >
        Test useAds
      </button>
    </div>

    <div v-if="loading" class="text-blue-600">Loading...</div>

    <div
      v-if="error"
      class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4"
    >
      <h3 class="font-bold">Error:</h3>
      <pre>{{ JSON.stringify(error, null, 2) }}</pre>
    </div>

    <div
      v-if="result"
      class="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded"
    >
      <h3 class="font-bold">Success:</h3>
      <pre>{{ JSON.stringify(result, null, 2) }}</pre>
    </div>

    <div class="mt-8">
      <h2 class="text-xl font-bold mb-2">Quick Test with Known ID:</h2>
      <button
        @click="testKnownId"
        class="bg-red-500 text-white px-4 py-2 rounded"
      >
        Test: 8b4d2915-72a6-4472-b489-be53c2003cbd
      </button>
    </div>
  </div>
</template>

<script setup>
const { getProperty } = useRealEstate();
const { getAd } = useAds();
const supabase = useSupabaseClient();

const propertyId = ref("8b4d2915-72a6-4472-b489-be53c2003cbd");
const loading = ref(false);
const error = ref(null);
const result = ref(null);

const testReadProperty = async () => {
  if (!propertyId.value) return;

  loading.value = true;
  error.value = null;
  result.value = null;

  try {
    console.log("Testing direct property read with ID:", propertyId.value);

    const { data, error: supabaseError } = await supabase
      .from("properties")
      .select(
        `
        *,
        profiles:user_id (
          id,
          name,
          picture,
          phone,
          location
        )
      `
      )
      .eq("id", propertyId.value)
      .eq("status", "active")
      .single();

    if (supabaseError) {
      throw supabaseError;
    }

    result.value = { method: "Direct Supabase", data };
    console.log("Success:", data);
  } catch (err) {
    console.error("Error:", err);
    error.value = {
      method: "Direct Supabase",
      message: err.message,
      code: err.code,
      status: err.status,
      details: err,
    };
  } finally {
    loading.value = false;
  }
};

const testListProperties = async () => {
  loading.value = true;
  error.value = null;
  result.value = null;

  try {
    console.log("Testing list all properties");

    const { data, error: supabaseError } = await supabase
      .from("properties")
      .select("id, title, status, created_at")
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .limit(10);

    if (supabaseError) {
      throw supabaseError;
    }

    result.value = {
      method: "List Properties",
      count: data?.length || 0,
      data,
    };
    console.log("Success:", data);
  } catch (err) {
    console.error("Error:", err);
    error.value = {
      method: "List Properties",
      message: err.message,
      code: err.code,
      details: err,
    };
  } finally {
    loading.value = false;
  }
};

const testUseRealEstate = async () => {
  if (!propertyId.value) return;

  loading.value = true;
  error.value = null;
  result.value = null;

  try {
    console.log("Testing useRealEstate with ID:", propertyId.value);
    const data = await getProperty(propertyId.value);
    result.value = { method: "useRealEstate", data };
    console.log("Success:", data);
  } catch (err) {
    console.error("Error:", err);
    error.value = {
      method: "useRealEstate",
      message: err.message,
      code: err.code,
      details: err,
    };
  } finally {
    loading.value = false;
  }
};

const testUseAds = async () => {
  if (!propertyId.value) return;

  loading.value = true;
  error.value = null;
  result.value = null;

  try {
    console.log("Testing useAds with ID:", propertyId.value);
    const data = await getAd(propertyId.value);
    result.value = { method: "useAds", data };
    console.log("Success:", data);
  } catch (err) {
    console.error("Error:", err);
    error.value = {
      method: "useAds",
      message: err.message,
      code: err.code,
      details: err,
    };
  } finally {
    loading.value = false;
  }
};

const testKnownId = () => {
  propertyId.value = "8b4d2915-72a6-4472-b489-be53c2003cbd";
  testReadProperty();
};
</script>
