<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Debug HTTP Requests</h1>

    <div class="space-y-4">
      <button
        @click="testDirectHTTP"
        class="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Test Direct HTTP Request
      </button>

      <button
        @click="testWithDifferentHeaders"
        class="bg-green-500 text-white px-4 py-2 rounded"
      >
        Test with Different Headers
      </button>
    </div>

    <div v-if="loading" class="text-blue-600 mt-4">Loading...</div>

    <div v-if="results.length > 0" class="mt-4 space-y-4">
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
        <h3 class="font-bold">{{ result.test }}</h3>
        <p class="text-sm text-gray-600">{{ result.timestamp }}</p>
        <div class="mt-2">
          <h4 class="font-semibold">Request:</h4>
          <pre class="text-sm overflow-auto bg-gray-100 p-2 rounded">{{
            JSON.stringify(result.request, null, 2)
          }}</pre>
        </div>
        <div class="mt-2">
          <h4 class="font-semibold">Response:</h4>
          <pre class="text-sm overflow-auto bg-gray-100 p-2 rounded">{{
            JSON.stringify(result.response, null, 2)
          }}</pre>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const config = useRuntimeConfig();

const loading = ref(false);
const results = ref([]);

const addResult = (test, success, request, response) => {
  results.value.unshift({
    test,
    success,
    request,
    response,
    timestamp: new Date().toLocaleTimeString(),
  });
};

const testDirectHTTP = async () => {
  loading.value = true;

  const propertyId = "8b4d2915-72a6-4472-b489-be53c2003cbd";
  const url = `${config.public.supabaseUrl}/rest/v1/properties`;

  const requestOptions = {
    method: "GET",
    headers: {
      apikey: config.public.supabaseAnonKey,
      Authorization: `Bearer ${config.public.supabaseAnonKey}`,
      Accept: "application/json",
      "Content-Type": "application/json",
    },
  };

  const params = new URLSearchParams({
    select: "*,profiles:user_id(id,name,picture,phone,location)",
    id: `eq.${propertyId}`,
    status: "eq.active",
  });

  const fullUrl = `${url}?${params.toString()}`;

  try {
    const response = await fetch(fullUrl, requestOptions);
    const data = await response.text();

    let parsedData;
    try {
      parsedData = JSON.parse(data);
    } catch {
      parsedData = data;
    }

    addResult(
      "Direct HTTP Request",
      response.ok,
      { url: fullUrl, options: requestOptions },
      {
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries()),
        data: parsedData,
      }
    );
  } catch (error) {
    addResult(
      "Direct HTTP Request",
      false,
      { url: fullUrl, options: requestOptions },
      { error: error.message, stack: error.stack }
    );
  } finally {
    loading.value = false;
  }
};

const testWithDifferentHeaders = async () => {
  loading.value = true;

  const propertyId = "8b4d2915-72a6-4472-b489-be53c2003cbd";
  const url = `${config.public.supabaseUrl}/rest/v1/properties`;

  const requestOptions = {
    method: "GET",
    headers: {
      apikey: config.public.supabaseAnonKey,
      Authorization: `Bearer ${config.public.supabaseAnonKey}`,
      Accept: "application/vnd.pgrst.object+json",
      "Accept-Profile": "public",
      Prefer: "return=representation",
    },
  };

  const params = new URLSearchParams({
    select: "*,profiles:user_id(id,name,picture,phone,location)",
    id: `eq.${propertyId}`,
    status: "eq.active",
  });

  const fullUrl = `${url}?${params.toString()}`;

  try {
    const response = await fetch(fullUrl, requestOptions);
    const data = await response.text();

    let parsedData;
    try {
      parsedData = JSON.parse(data);
    } catch {
      parsedData = data;
    }

    addResult(
      "Different Headers Request",
      response.ok,
      { url: fullUrl, options: requestOptions },
      {
        status: response.status,
        statusText: response.statusText,
        headers: Object.fromEntries(response.headers.entries()),
        data: parsedData,
      }
    );
  } catch (error) {
    addResult(
      "Different Headers Request",
      false,
      { url: fullUrl, options: requestOptions },
      { error: error.message, stack: error.stack }
    );
  } finally {
    loading.value = false;
  }
};
</script>
