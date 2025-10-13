<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Debug Database State</h1>

    <div class="space-y-4">
      <button
        @click="checkTables"
        :disabled="loading"
        class="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {{ loading ? "Checking..." : "Check Tables" }}
      </button>

      <button
        @click="checkAdsTable"
        :disabled="loading"
        class="bg-green-500 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {{ loading ? "Checking..." : "Check Ads Table" }}
      </button>

      <button
        @click="checkPropertiesTable"
        :disabled="loading"
        class="bg-purple-500 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {{ loading ? "Checking..." : "Check Properties Table" }}
      </button>

      <button
        @click="checkRLSPolicies"
        :disabled="loading"
        class="bg-orange-500 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {{ loading ? "Checking..." : "Check RLS Policies" }}
      </button>
    </div>

    <div v-if="results.length > 0" class="mt-6 space-y-4">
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
        <pre class="mt-2 text-sm overflow-auto bg-gray-100 p-2 rounded">{{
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

const checkTables = async () => {
  loading.value = true;
  try {
    // Check which tables exist
    const { data, error } = await supabase
      .rpc("check_table_exists", {
        table_names: ["ads", "properties", "profiles"],
      })
      .catch(async () => {
        // Fallback: try to query each table
        const tables = {};

        try {
          await supabase.from("ads").select("count").limit(1);
          tables.ads = true;
        } catch {
          tables.ads = false;
        }

        try {
          await supabase.from("properties").select("count").limit(1);
          tables.properties = true;
        } catch {
          tables.properties = false;
        }

        try {
          await supabase.from("profiles").select("count").limit(1);
          tables.profiles = true;
        } catch {
          tables.profiles = false;
        }

        return { data: tables, error: null };
      });

    if (error) {
      addResult("Table Existence Check", false, {
        error: error.message,
        details: error,
      });
    } else {
      addResult("Table Existence Check", true, data);
    }
  } catch (err) {
    addResult("Table Existence Check", false, {
      error: err.message,
      stack: err.stack,
    });
  } finally {
    loading.value = false;
  }
};

const checkAdsTable = async () => {
  loading.value = true;
  try {
    // Get ads table structure and sample data
    const { data: adsData, error: adsError } = await supabase
      .from("ads")
      .select("*")
      .limit(5);

    if (adsError) {
      addResult("Ads Table Check", false, {
        error: adsError.message,
        details: adsError,
      });
    } else {
      // Get column information
      const columns = adsData.length > 0 ? Object.keys(adsData[0]) : [];

      addResult("Ads Table Check", true, {
        count: adsData.length,
        columns,
        sample: adsData[0] || null,
      });
    }
  } catch (err) {
    addResult("Ads Table Check", false, {
      error: err.message,
      stack: err.stack,
    });
  } finally {
    loading.value = false;
  }
};

const checkPropertiesTable = async () => {
  loading.value = true;
  try {
    // Get properties table structure and sample data
    const { data: propertiesData, error: propertiesError } = await supabase
      .from("properties")
      .select("*")
      .limit(5);

    if (propertiesError) {
      addResult("Properties Table Check", false, {
        error: propertiesError.message,
        details: propertiesError,
      });
    } else {
      // Get column information
      const columns =
        propertiesData.length > 0 ? Object.keys(propertiesData[0]) : [];

      addResult("Properties Table Check", true, {
        count: propertiesData.length,
        columns,
        sample: propertiesData[0] || null,
      });
    }
  } catch (err) {
    addResult("Properties Table Check", false, {
      error: err.message,
      stack: err.stack,
    });
  } finally {
    loading.value = false;
  }
};

const checkRLSPolicies = async () => {
  loading.value = true;
  try {
    // Try to access tables without authentication to test RLS
    const tests = [];

    // Test properties table access
    try {
      const { data: propData, error: propError } = await supabase
        .from("properties")
        .select("id, title, status")
        .eq("status", "active")
        .limit(1);

      tests.push({
        table: "properties",
        success: !propError,
        error: propError?.message,
        data: propData,
      });
    } catch (err) {
      tests.push({
        table: "properties",
        success: false,
        error: err.message,
      });
    }

    // Test profiles table access
    try {
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select("id, name")
        .limit(1);

      tests.push({
        table: "profiles",
        success: !profileError,
        error: profileError?.message,
        data: profileData,
      });
    } catch (err) {
      tests.push({
        table: "profiles",
        success: false,
        error: err.message,
      });
    }

    addResult("RLS Policies Check", true, tests);
  } catch (err) {
    addResult("RLS Policies Check", false, {
      error: err.message,
      stack: err.stack,
    });
  } finally {
    loading.value = false;
  }
};

// Auto-check on mount
onMounted(() => {
  checkTables();
});
</script>
