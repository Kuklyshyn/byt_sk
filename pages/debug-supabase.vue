<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Debug Supabase Connection</h1>

    <div class="space-y-4">
      <button
        @click="testConnection"
        class="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Test Basic Connection
      </button>

      <button
        @click="testPropertiesTable"
        class="bg-green-500 text-white px-4 py-2 rounded"
      >
        Test Properties Table
      </button>

      <button
        @click="testProfilesTable"
        class="bg-yellow-500 text-white px-4 py-2 rounded"
      >
        Test Profiles Table
      </button>

      <button
        @click="testSpecificProperty"
        class="bg-red-500 text-white px-4 py-2 rounded"
      >
        Test Specific Property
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
        <pre class="mt-2 text-sm overflow-auto">{{
          JSON.stringify(result.data, null, 2)
        }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup>
const supabase = useSupabaseClient();

const loading = ref(false);
const results = ref([]);

const addResult = (test, success, data) => {
  results.value.unshift({
    test,
    success,
    data,
    timestamp: new Date().toLocaleTimeString(),
  });
};

const testConnection = async () => {
  loading.value = true;
  try {
    const { data, error } = await supabase
      .from("properties")
      .select("count")
      .limit(1);

    if (error) {
      addResult("Basic Connection", false, {
        error: error.message,
        code: error.code,
        details: error,
      });
    } else {
      addResult("Basic Connection", true, {
        message: "Connection successful",
        data,
      });
    }
  } catch (err) {
    addResult("Basic Connection", false, {
      error: err.message,
      stack: err.stack,
    });
  } finally {
    loading.value = false;
  }
};

const testPropertiesTable = async () => {
  loading.value = true;
  try {
    const { data, error } = await supabase
      .from("properties")
      .select("id, title, status")
      .eq("status", "active")
      .limit(5);

    if (error) {
      addResult("Properties Table", false, {
        error: error.message,
        code: error.code,
        details: error,
      });
    } else {
      addResult("Properties Table", true, { count: data?.length || 0, data });
    }
  } catch (err) {
    addResult("Properties Table", false, {
      error: err.message,
      stack: err.stack,
    });
  } finally {
    loading.value = false;
  }
};

const testProfilesTable = async () => {
  loading.value = true;
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, name")
      .limit(5);

    if (error) {
      addResult("Profiles Table", false, {
        error: error.message,
        code: error.code,
        details: error,
      });
    } else {
      addResult("Profiles Table", true, { count: data?.length || 0, data });
    }
  } catch (err) {
    addResult("Profiles Table", false, {
      error: err.message,
      stack: err.stack,
    });
  } finally {
    loading.value = false;
  }
};

const testSpecificProperty = async () => {
  loading.value = true;
  const propertyId = "8b4d2915-72a6-4472-b489-be53c2003cbd";

  try {
    // Test 1: Simple property fetch
    const { data: simpleData, error: simpleError } = await supabase
      .from("properties")
      .select("*")
      .eq("id", propertyId)
      .eq("status", "active")
      .single();

    if (simpleError) {
      addResult("Simple Property Fetch", false, {
        propertyId,
        error: simpleError.message,
        code: simpleError.code,
        details: simpleError,
      });
    } else {
      addResult("Simple Property Fetch", true, {
        propertyId,
        data: simpleData,
      });

      // Test 2: Property with profile join
      try {
        const { data: joinData, error: joinError } = await supabase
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
          .eq("id", propertyId)
          .eq("status", "active")
          .single();

        if (joinError) {
          addResult("Property with Profile Join", false, {
            propertyId,
            error: joinError.message,
            code: joinError.code,
            details: joinError,
          });
        } else {
          addResult("Property with Profile Join", true, {
            propertyId,
            data: joinData,
          });
        }
      } catch (joinErr) {
        addResult("Property with Profile Join", false, {
          propertyId,
          error: joinErr.message,
          stack: joinErr.stack,
        });
      }
    }
  } catch (err) {
    addResult("Simple Property Fetch", false, {
      propertyId,
      error: err.message,
      stack: err.stack,
    });
  } finally {
    loading.value = false;
  }
};
</script>
