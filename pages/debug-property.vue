<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Debug Property Fetch</h1>

    <div class="mb-4">
      <input
        v-model="propertyId"
        placeholder="Enter property ID"
        class="border p-2 rounded mr-2"
      />
      <button
        @click="testFetch"
        class="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Test Fetch
      </button>
      <button
        @click="testSimpleFetch"
        class="bg-green-500 text-white px-4 py-2 rounded ml-2"
      >
        Test Simple Fetch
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
      <h2 class="text-xl font-bold mb-2">Test with known ID:</h2>
      <button
        @click="testKnownId"
        class="bg-purple-500 text-white px-4 py-2 rounded"
      >
        Test: 8b4d2915-72a6-4472-b489-be53c2003cbd
      </button>
    </div>
  </div>
</template>

<script setup>
const { getProperty, getPropertySimple } = useRealEstate();

const propertyId = ref("8b4d2915-72a6-4472-b489-be53c2003cbd");
const loading = ref(false);
const error = ref(null);
const result = ref(null);

const testFetch = async () => {
  if (!propertyId.value) return;

  loading.value = true;
  error.value = null;
  result.value = null;

  try {
    console.log("Testing getProperty with ID:", propertyId.value);
    const data = await getProperty(propertyId.value);
    result.value = data;
    console.log("Success:", data);
  } catch (err) {
    console.error("Error:", err);
    error.value = {
      message: err.message,
      code: err.code,
      status: err.status,
      details: err.details || err,
    };
  } finally {
    loading.value = false;
  }
};

const testSimpleFetch = async () => {
  if (!propertyId.value) return;

  loading.value = true;
  error.value = null;
  result.value = null;

  try {
    console.log("Testing getPropertySimple with ID:", propertyId.value);
    const data = await getPropertySimple(propertyId.value);
    result.value = data;
    console.log("Success:", data);
  } catch (err) {
    console.error("Error:", err);
    error.value = {
      message: err.message,
      code: err.code,
      status: err.status,
      details: err.details || err,
    };
  } finally {
    loading.value = false;
  }
};

const testKnownId = () => {
  propertyId.value = "8b4d2915-72a6-4472-b489-be53c2003cbd";
  testFetch();
};
</script>
