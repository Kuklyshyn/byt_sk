<template>
  <div class="min-h-screen bg-gray-50">
    <AppHeader />

    <main class="max-w-4xl mx-auto px-4 py-8">
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h1 class="text-2xl font-bold text-gray-900 mb-6">
          🧪 Test Email Notifications
        </h1>

        <!-- Test Controls -->
        <div class="space-y-6">
          <!-- Test Expire Ads Function -->
          <div class="border border-gray-200 rounded-lg p-4">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">
              Test Expire Ads Function
            </h2>
            <p class="text-sm text-gray-600 mb-4">
              This will call the Supabase Edge Function to expire old ads and
              send notifications.
            </p>
            <button
              @click="testExpireAds"
              :disabled="isLoading"
              class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
            >
              {{ isLoading ? "Testing..." : "Test Expire Ads" }}
            </button>
          </div>

          <!-- Test Send Notification Function -->
          <div class="border border-gray-200 rounded-lg p-4">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">
              Test Send Notification
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Notification Type
                </label>
                <select
                  v-model="testNotification.type"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="ad_expired">Ad Expired</option>
                  <option value="ad_expiring_soon">Ad Expiring Soon</option>
                  <option value="ad_renewal_reminder">Renewal Reminder</option>
                </select>
              </div>

              <div>
                <label class="block text-sm font-medium text-gray-700 mb-2">
                  Test Email
                </label>
                <input
                  v-model="testNotification.email"
                  type="email"
                  placeholder="test@example.com"
                  class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <p class="mt-1 text-xs text-amber-600">
                  📧 Resend: Pre-verified email (kuklishinnick@gmail.com)
                  pre-filled for testing.
                  <a
                    href="https://resend.com/domains"
                    target="_blank"
                    class="underline"
                    >Verify domain</a
                  >
                  to send to other addresses.
                </p>
              </div>
            </div>

            <div class="mb-4">
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Select Ad (optional)
              </label>
              <select
                v-model="testNotification.ad_id"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="">No specific ad</option>
                <option v-for="ad in userAds" :key="ad.id" :value="ad.id">
                  {{ ad.title }} ({{ ad.status }})
                </option>
              </select>
            </div>

            <div class="flex gap-2 flex-wrap">
              <button
                @click="previewTestEmail"
                :disabled="isLoading"
                class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
              >
                Preview Email
              </button>
              <button
                @click="testResendEmail"
                :disabled="isLoading || !testNotification.email"
                class="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg disabled:opacity-50 font-medium"
              >
                📧 Send via Resend
              </button>
              <button
                @click="testSendNotification"
                :disabled="isLoading || !testNotification.email"
                class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
              >
                {{ isLoading ? "Sending..." : "Send via Edge Function" }}
              </button>
            </div>
          </div>

          <!-- Create Test Data -->
          <div class="border border-gray-200 rounded-lg p-4">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">
              Create Test Data
            </h2>
            <p class="text-sm text-gray-600 mb-4">
              Create ads with different ages to test the expiration system.
            </p>

            <div class="flex flex-wrap gap-2 mb-4">
              <button
                @click="createTestAd(1)"
                :disabled="isLoading"
                class="bg-green-500 hover:bg-green-600 text-white px-3 py-2 rounded text-sm disabled:opacity-50"
              >
                Create 1-day old ad
              </button>
              <button
                @click="createTestAd(28)"
                :disabled="isLoading"
                class="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded text-sm disabled:opacity-50"
              >
                Create 28-day old ad
              </button>
              <button
                @click="createTestAd(31)"
                :disabled="isLoading"
                class="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded text-sm disabled:opacity-50"
              >
                Create 31-day old ad
              </button>
            </div>
          </div>

          <!-- Results -->
          <div
            v-if="results.length > 0"
            class="border border-gray-200 rounded-lg p-4"
          >
            <h2 class="text-lg font-semibold text-gray-900 mb-4">
              Test Results
            </h2>
            <div class="space-y-2 max-h-64 overflow-y-auto">
              <div
                v-for="(result, index) in results"
                :key="index"
                class="p-3 rounded-lg text-sm"
                :class="
                  result.success
                    ? 'bg-green-50 text-green-800'
                    : 'bg-red-50 text-red-800'
                "
              >
                <div class="font-medium">{{ result.timestamp }}</div>
                <div>{{ result.message }}</div>
                <div v-if="result.data" class="mt-1 text-xs opacity-75">
                  {{ JSON.stringify(result.data, null, 2) }}
                </div>
              </div>
            </div>
            <button
              @click="clearResults"
              class="mt-4 text-sm text-gray-500 hover:text-gray-700"
            >
              Clear Results
            </button>
          </div>

          <!-- Current User Ads -->
          <div class="border border-gray-200 rounded-lg p-4">
            <h2 class="text-lg font-semibold text-gray-900 mb-4">
              Your Ads ({{ userAds.length }})
            </h2>
            <div class="space-y-2 max-h-48 overflow-y-auto">
              <div
                v-for="ad in userAds"
                :key="ad.id"
                class="flex items-center justify-between p-2 bg-gray-50 rounded"
              >
                <div class="flex-1 min-w-0">
                  <div class="text-sm font-medium text-gray-900 truncate">
                    {{ ad.title }}
                  </div>
                  <div class="text-xs text-gray-500">
                    {{ formatDate(ad.created_at) }} • {{ ad.status }} •
                    {{ getDaysUntilExpiry(ad.created_at) }} days left
                  </div>
                </div>
                <div class="ml-2">
                  <span
                    class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium"
                    :class="
                      getExpiryStatus(ad.created_at, ad.status).bgColor +
                      ' ' +
                      getExpiryStatus(ad.created_at, ad.status).color
                    "
                  >
                    {{ getExpiryStatus(ad.created_at, ad.status).text }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup lang="ts">
import type { Advertisement } from "~/composables/useAds";

definePageMeta({
  layout: false,
  middleware: ["auth", "admin"],
});

// Composables
const { getUserAds, createAd, formatDate } = useAds();
const { getDaysUntilExpiry, getExpiryStatus } = useAdLifecycle();
const { generateEmailPreview, previewEmail, sendTestEmail } = useEmailService();
const supabase = useSupabaseClient();
const user = useSupabaseUser();

// State
const isLoading = ref(false);
const userAds = ref<Advertisement[]>([]);
const results = ref<
  Array<{
    timestamp: string;
    message: string;
    success: boolean;
    data?: any;
  }>
>([]);

const testNotification = reactive({
  type: "ad_expired" as
    | "ad_expired"
    | "ad_expiring_soon"
    | "ad_renewal_reminder",
  email: "",
  ad_id: "",
});

// Test expire ads function
const testExpireAds = async () => {
  try {
    isLoading.value = true;

    // Call the Supabase Edge Function
    const { data, error } = await supabase.functions.invoke("expire-ads", {
      body: {},
    });

    if (error) {
      throw error;
    }

    addResult(true, "Expire ads function executed successfully", data);

    // Reload ads to see changes
    await loadUserAds();
  } catch (error: any) {
    console.error("Error testing expire ads:", error);
    addResult(false, `Error: ${error.message}`, error);
  } finally {
    isLoading.value = false;
  }
};

// Test send notification function
const testSendNotification = async () => {
  try {
    isLoading.value = true;

    const payload = {
      type: testNotification.type,
      user_id: user.value?.id,
      email: testNotification.email,
      ad_id: testNotification.ad_id || undefined,
    };

    // Try Nuxt API first (no CORS issues), fallback to Edge Function
    let data, error;

    try {
      // Use Nuxt API endpoint (recommended)
      data = await $fetch("/api/send-notification", {
        method: "POST",
        body: payload,
      });
    } catch (nuxtError: any) {
      // Fallback to Supabase Edge Function
      const result = await supabase.functions.invoke("send-notifications", {
        body: payload,
      });

      data = result.data;
      error = result.error;
    }

    if (error) {
      throw error;
    }

    addResult(
      true,
      `Notification sent successfully to ${testNotification.email}`,
      data
    );
  } catch (error: any) {
    console.error("Error testing notification:", error);
    addResult(false, `Error: ${error.message}`, error);
  } finally {
    isLoading.value = false;
  }
};

// Create test ad with specific age
const createTestAd = async (daysOld: number) => {
  try {
    isLoading.value = true;

    // Calculate the created_at date
    const createdAt = new Date();
    createdAt.setDate(createdAt.getDate() - daysOld);

    const testAdData = {
      title: `Test Ad (${daysOld} days old)`,
      description: `This is a test advertisement created ${daysOld} days ago for testing the expiration system.`,
      price: Math.floor(Math.random() * 1000) + 100,
      category: "other",
      location: "Bratislava",
      images: [],
    };

    // Create the ad
    const newAd = await createAd(testAdData);

    // Update the created_at timestamp directly in the database
    const { error: updateError } = await supabase
      .from("ads")
      .update({
        created_at: createdAt.toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", newAd.id);

    if (updateError) {
      throw updateError;
    }

    addResult(true, `Created test ad that is ${daysOld} days old`, {
      id: newAd.id,
      title: testAdData.title,
    });

    // Reload ads
    await loadUserAds();
  } catch (error: any) {
    console.error("Error creating test ad:", error);
    addResult(false, `Error creating test ad: ${error.message}`, error);
  } finally {
    isLoading.value = false;
  }
};

// Load user ads
const loadUserAds = async () => {
  try {
    userAds.value = await getUserAds();
  } catch (error) {
    console.error("Error loading user ads:", error);
  }
};

// Add result to the results array
const addResult = (success: boolean, message: string, data?: any) => {
  results.value.unshift({
    timestamp: new Date().toLocaleTimeString(),
    message,
    success,
    data,
  });

  // Keep only last 20 results
  if (results.value.length > 20) {
    results.value = results.value.slice(0, 20);
  }
};

// Clear results
const clearResults = () => {
  results.value = [];
};

// Preview test email
const previewTestEmail = () => {
  // Get ad data if ad_id is selected
  let adData = null;
  if (testNotification.ad_id) {
    adData = userAds.value.find((ad) => ad.id === testNotification.ad_id);
  }

  // Generate email template
  const template = generateEmailPreview(testNotification.type, adData);

  // Open preview
  previewEmail(template);

  addResult(true, `Email preview opened for ${testNotification.type}`, {
    subject: template.subject,
    adTitle: adData?.title,
  });
};

// Test Resend email directly
const testResendEmail = async () => {
  try {
    isLoading.value = true;

    // Check if email is the verified one for Resend
    if (testNotification.email !== "kuklishinnick@gmail.com") {
      addResult(
        false,
        `❌ Resend limitation: Can only send to verified email (kuklishinnick@gmail.com). Current: ${testNotification.email}`,
        {
          note: "Verify a domain at resend.com/domains to send to other addresses",
          currentEmail: testNotification.email,
          verifiedEmail: "kuklishinnick@gmail.com",
        }
      );
      return;
    }

    // Get ad data if ad_id is selected
    let adData = null;
    if (testNotification.ad_id) {
      adData = userAds.value.find((ad) => ad.id === testNotification.ad_id);
    }

    // Generate email template
    const template = generateEmailPreview(testNotification.type, adData);

    // Send email using Resend
    const success = await sendTestEmail(testNotification.email, template);

    if (success) {
      addResult(
        true,
        `✅ Resend email sent successfully to ${testNotification.email}`,
        {
          type: testNotification.type,
          subject: template.subject,
          adTitle: adData?.title,
          service: "Resend API",
        }
      );
    } else {
      addResult(
        false,
        `❌ Failed to send Resend email to ${testNotification.email}`,
        { type: testNotification.type }
      );
    }
  } catch (error: any) {
    console.error("Error sending Resend email:", error);
    addResult(false, `❌ Resend error: ${error.message}`, error);
  } finally {
    isLoading.value = false;
  }
};

// Initialize
onMounted(async () => {
  await loadUserAds();

  // Set default test email - use Resend verified email for testing
  // In production, you would use the actual user's email after domain verification
  testNotification.email = "kuklishinnick@gmail.com"; // Resend verified email

  // Alternative: use current user's email if it matches verified email
  // if (user.value?.email === "kuklishinnick@gmail.com") {
  //   testNotification.email = user.value.email;
  // }
});
</script>
