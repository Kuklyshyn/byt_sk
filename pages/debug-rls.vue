<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Debug RLS Policies</h1>

    <div class="mb-4">
      <button
        @click="checkRLSPolicies"
        :disabled="loading"
        class="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
      >
        {{ loading ? "Checking..." : "Check RLS Policies" }}
      </button>
    </div>

    <div v-if="policies.length > 0" class="space-y-4">
      <h2 class="text-xl font-bold">Current RLS Policies</h2>

      <div
        v-for="table in groupedPolicies"
        :key="table.name"
        class="border rounded-lg p-4"
      >
        <h3 class="text-lg font-semibold mb-2">{{ table.name }} Table</h3>

        <div v-if="table.policies.length > 0" class="space-y-2">
          <div
            v-for="policy in table.policies"
            :key="policy.policyname"
            class="bg-gray-50 p-3 rounded"
          >
            <div class="flex justify-between items-start">
              <div>
                <p class="font-medium">{{ policy.policyname }}</p>
                <p class="text-sm text-gray-600">{{ policy.cmd }}</p>
                <p class="text-sm text-gray-500 mt-1">{{ policy.qual }}</p>
              </div>
              <span
                class="px-2 py-1 rounded text-xs"
                :class="
                  policy.permissive === 'PERMISSIVE'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-yellow-100 text-yellow-800'
                "
              >
                {{ policy.permissive }}
              </span>
            </div>
          </div>
        </div>

        <div v-else class="text-gray-500 italic">
          No RLS policies found for this table
        </div>
      </div>
    </div>

    <div
      v-if="error"
      class="mt-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded"
    >
      <h3 class="font-bold">Error:</h3>
      <pre>{{ JSON.stringify(error, null, 2) }}</pre>
    </div>

    <!-- Test Anonymous Access -->
    <div class="mt-8">
      <h2 class="text-xl font-bold mb-4">Test Anonymous Access</h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="border rounded-lg p-4">
          <h3 class="font-semibold mb-2">Properties Table</h3>
          <button
            @click="testPropertiesAccess"
            :disabled="loading"
            class="bg-green-500 text-white px-4 py-2 rounded disabled:opacity-50 mb-2"
          >
            Test Properties Access
          </button>
          <div v-if="propertiesTest" class="text-sm">
            <p>
              <strong>Status:</strong>
              <span
                :class="
                  propertiesTest.success ? 'text-green-600' : 'text-red-600'
                "
              >
                {{ propertiesTest.success ? "SUCCESS" : "FAILED" }}
              </span>
            </p>
            <p><strong>Count:</strong> {{ propertiesTest.count || 0 }}</p>
            <p v-if="propertiesTest.error" class="text-red-600">
              <strong>Error:</strong> {{ propertiesTest.error }}
            </p>
          </div>
        </div>

        <div class="border rounded-lg p-4">
          <h3 class="font-semibold mb-2">Profiles Table</h3>
          <button
            @click="testProfilesAccess"
            :disabled="loading"
            class="bg-purple-500 text-white px-4 py-2 rounded disabled:opacity-50 mb-2"
          >
            Test Profiles Access
          </button>
          <div v-if="profilesTest" class="text-sm">
            <p>
              <strong>Status:</strong>
              <span
                :class="
                  profilesTest.success ? 'text-green-600' : 'text-red-600'
                "
              >
                {{ profilesTest.success ? "SUCCESS" : "FAILED" }}
              </span>
            </p>
            <p><strong>Count:</strong> {{ profilesTest.count || 0 }}</p>
            <p v-if="profilesTest.error" class="text-red-600">
              <strong>Error:</strong> {{ profilesTest.error }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const supabase = useSupabaseClient();

const loading = ref(false);
const policies = ref([]);
const error = ref(null);
const propertiesTest = ref(null);
const profilesTest = ref(null);

const groupedPolicies = computed(() => {
  const tables = ["properties", "profiles", "ads"];
  return tables.map((tableName) => ({
    name: tableName,
    policies: policies.value.filter((p) => p.tablename === tableName),
  }));
});

const checkRLSPolicies = async () => {
  loading.value = true;
  error.value = null;

  try {
    // Query pg_policies to get current RLS policies
    const { data, error: queryError } = await supabase
      .rpc("get_rls_policies")
      .catch(async () => {
        // Fallback: try direct query if RPC doesn't exist
        return await supabase
          .from("pg_policies")
          .select("*")
          .in("tablename", ["properties", "profiles", "ads"]);
      });

    if (queryError) {
      throw queryError;
    }

    policies.value = data || [];
  } catch (err) {
    console.error("Error checking RLS policies:", err);
    error.value = {
      message: err.message,
      code: err.code,
      details: err,
    };
  } finally {
    loading.value = false;
  }
};

const testPropertiesAccess = async () => {
  try {
    const { data, error } = await supabase
      .from("properties")
      .select("id, title, status")
      .eq("status", "active")
      .limit(5);

    propertiesTest.value = {
      success: !error,
      count: data?.length || 0,
      error: error?.message,
    };
  } catch (err) {
    propertiesTest.value = {
      success: false,
      count: 0,
      error: err.message,
    };
  }
};

const testProfilesAccess = async () => {
  try {
    const { data, error } = await supabase
      .from("profiles")
      .select("id, name")
      .limit(5);

    profilesTest.value = {
      success: !error,
      count: data?.length || 0,
      error: error?.message,
    };
  } catch (err) {
    profilesTest.value = {
      success: false,
      count: 0,
      error: err.message,
    };
  }
};

// Auto-check on mount
onMounted(() => {
  checkRLSPolicies();
});
</script>
