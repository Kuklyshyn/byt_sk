<template>
  <div class="container mx-auto p-4">
    <h1 class="text-2xl font-bold mb-4">Test Migration Status</h1>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Test Properties Table -->
      <div class="border rounded-lg p-4">
        <h2 class="text-lg font-bold mb-2">Properties Table</h2>
        <button
          @click="testPropertiesTable"
          :disabled="loading"
          class="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50 mb-2"
        >
          Test Properties
        </button>
        <div v-if="propertiesResult" class="text-sm">
          <p>
            <strong>Status:</strong>
            <span
              :class="
                propertiesResult.success ? 'text-green-600' : 'text-red-600'
              "
            >
              {{ propertiesResult.success ? "SUCCESS" : "FAILED" }}
            </span>
          </p>
          <p><strong>Count:</strong> {{ propertiesResult.count || 0 }}</p>
          <p v-if="propertiesResult.error" class="text-red-600">
            <strong>Error:</strong> {{ propertiesResult.error }}
          </p>
        </div>
      </div>

      <!-- Test Ads Table (Should Fail) -->
      <div class="border rounded-lg p-4">
        <h2 class="text-lg font-bold mb-2">Ads Table (Should Not Exist)</h2>
        <button
          @click="testAdsTable"
          :disabled="loading"
          class="bg-red-500 text-white px-4 py-2 rounded disabled:opacity-50 mb-2"
        >
          Test Ads (Should Fail)
        </button>
        <div v-if="adsResult" class="text-sm">
          <p>
            <strong>Status:</strong>
            <span
              :class="adsResult.success ? 'text-red-600' : 'text-green-600'"
            >
              {{
                adsResult.success ? "UNEXPECTED SUCCESS" : "EXPECTED FAILURE"
              }}
            </span>
          </p>
          <p v-if="adsResult.error" class="text-green-600">
            <strong>Expected Error:</strong> {{ adsResult.error }}
          </p>
        </div>
      </div>

      <!-- Test useAds Composable -->
      <div class="border rounded-lg p-4">
        <h2 class="text-lg font-bold mb-2">useAds Composable</h2>
        <button
          @click="testUseAds"
          :disabled="loading"
          class="bg-green-500 text-white px-4 py-2 rounded disabled:opacity-50 mb-2"
        >
          Test useAds
        </button>
        <div v-if="useAdsResult" class="text-sm">
          <p>
            <strong>Status:</strong>
            <span
              :class="useAdsResult.success ? 'text-green-600' : 'text-red-600'"
            >
              {{ useAdsResult.success ? "SUCCESS" : "FAILED" }}
            </span>
          </p>
          <p><strong>Count:</strong> {{ useAdsResult.count || 0 }}</p>
          <p v-if="useAdsResult.error" class="text-red-600">
            <strong>Error:</strong> {{ useAdsResult.error }}
          </p>
        </div>
      </div>

      <!-- Test Homepage Functions -->
      <div class="border rounded-lg p-4">
        <h2 class="text-lg font-bold mb-2">Homepage Functions</h2>
        <button
          @click="testHomepageFunctions"
          :disabled="loading"
          class="bg-purple-500 text-white px-4 py-2 rounded disabled:opacity-50 mb-2"
        >
          Test Homepage
        </button>
        <div v-if="homepageResult" class="text-sm">
          <p>
            <strong>Status:</strong>
            <span
              :class="
                homepageResult.success ? 'text-green-600' : 'text-red-600'
              "
            >
              {{ homepageResult.success ? "SUCCESS" : "FAILED" }}
            </span>
          </p>
          <p><strong>Featured:</strong> {{ homepageResult.featured || 0 }}</p>
          <p><strong>Recent:</strong> {{ homepageResult.recent || 0 }}</p>
          <p v-if="homepageResult.error" class="text-red-600">
            <strong>Error:</strong> {{ homepageResult.error }}
          </p>
        </div>
      </div>
    </div>

    <!-- Run All Tests -->
    <div class="mt-6 text-center">
      <button
        @click="runAllTests"
        :disabled="loading"
        class="bg-indigo-500 text-white px-6 py-3 rounded-lg disabled:opacity-50"
      >
        {{ loading ? "Running Tests..." : "Run All Tests" }}
      </button>
    </div>

    <!-- Overall Status -->
    <div
      v-if="overallStatus"
      class="mt-6 p-4 rounded-lg"
      :class="
        overallStatus.success
          ? 'bg-green-100 border-green-400'
          : 'bg-red-100 border-red-400'
      "
    >
      <h3 class="font-bold text-lg mb-2">Migration Status</h3>
      <p class="text-lg">
        <span
          :class="overallStatus.success ? 'text-green-800' : 'text-red-800'"
        >
          {{
            overallStatus.success
              ? "✅ Migration Successful!"
              : "❌ Migration Issues Detected"
          }}
        </span>
      </p>
      <p class="text-sm mt-2">{{ overallStatus.message }}</p>
    </div>
  </div>
</template>

<script setup>
const { getAds } = useAds();
const supabase = useSupabaseClient();

const loading = ref(false);
const propertiesResult = ref(null);
const adsResult = ref(null);
const useAdsResult = ref(null);
const homepageResult = ref(null);
const overallStatus = ref(null);

const testPropertiesTable = async () => {
  try {
    const { data, error } = await supabase
      .from("properties")
      .select("id, title, status")
      .eq("status", "active")
      .limit(5);

    propertiesResult.value = {
      success: !error,
      count: data?.length || 0,
      error: error?.message,
    };
  } catch (err) {
    propertiesResult.value = {
      success: false,
      count: 0,
      error: err.message,
    };
  }
};

const testAdsTable = async () => {
  try {
    const { data, error } = await supabase.from("ads").select("id").limit(1);

    adsResult.value = {
      success: !error,
      error: error?.message || "Table exists (unexpected)",
    };
  } catch (err) {
    adsResult.value = {
      success: false,
      error: err.message,
    };
  }
};

const testUseAds = async () => {
  try {
    const ads = await getAds({}, 5, 0);
    useAdsResult.value = {
      success: true,
      count: ads.length,
    };
  } catch (err) {
    useAdsResult.value = {
      success: false,
      count: 0,
      error: err.message,
    };
  }
};

const testHomepageFunctions = async () => {
  try {
    // Test direct properties query (simulating homepage functions)
    const { data: featured, error: featuredError } = await supabase
      .from("properties")
      .select("id, title")
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .limit(4);

    const { data: recent, error: recentError } = await supabase
      .from("properties")
      .select("id, title")
      .eq("status", "active")
      .order("created_at", { ascending: false })
      .range(4, 11);

    if (featuredError || recentError) {
      throw new Error(featuredError?.message || recentError?.message);
    }

    homepageResult.value = {
      success: true,
      featured: featured?.length || 0,
      recent: recent?.length || 0,
    };
  } catch (err) {
    homepageResult.value = {
      success: false,
      featured: 0,
      recent: 0,
      error: err.message,
    };
  }
};

const runAllTests = async () => {
  loading.value = true;

  try {
    await Promise.all([
      testPropertiesTable(),
      testAdsTable(),
      testUseAds(),
      testHomepageFunctions(),
    ]);

    // Evaluate overall status
    const propertiesOk = propertiesResult.value?.success;
    const adsGone = !adsResult.value?.success; // Ads should fail
    const useAdsOk = useAdsResult.value?.success;
    const homepageOk = homepageResult.value?.success;

    const allGood = propertiesOk && adsGone && useAdsOk && homepageOk;

    overallStatus.value = {
      success: allGood,
      message: allGood
        ? "All tests passed! Migration from ads to properties table is complete."
        : "Some tests failed. Check individual test results above.",
    };
  } catch (err) {
    overallStatus.value = {
      success: false,
      message: `Test execution failed: ${err.message}`,
    };
  } finally {
    loading.value = false;
  }
};

// Auto-run tests on mount
onMounted(() => {
  runAllTests();
});
</script>
