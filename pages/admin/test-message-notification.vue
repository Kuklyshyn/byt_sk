<template>
  <div class="min-h-screen bg-gray-50">
    <main class="max-w-4xl mx-auto py-8 px-4">
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h1 class="text-2xl font-bold text-gray-900 mb-6">
          📧 Test Message Email Notification
        </h1>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Sender Name
            </label>
            <input
              v-model="testData.sender_name"
              type="text"
              placeholder="Meno odosielateľa"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Message Content
            </label>
            <textarea
              v-model="testData.message_content"
              placeholder="Obsah správy..."
              rows="3"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            ></textarea>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Ad Title
            </label>
            <input
              v-model="testData.ad_title"
              type="text"
              placeholder="Názov inzerátu"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Recipient Email
            </label>
            <input
              v-model="testData.recipient_email"
              type="email"
              placeholder="kuklishinnick@gmail.com"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
            <p class="mt-1 text-xs text-amber-600">
              📧 Pre Resend použite kuklishinnick@gmail.com
            </p>
          </div>

          <button
            @click="sendTestNotification"
            :disabled="isLoading || !testData.recipient_email"
            class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg disabled:opacity-50 font-medium"
          >
            {{ isLoading ? "Odosielam..." : "📧 Odoslať test email" }}
          </button>
        </div>

        <!-- Results -->
        <div v-if="results.length > 0" class="mt-8">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">Výsledky:</h2>
          <div class="space-y-2">
            <div
              v-for="(result, index) in results"
              :key="index"
              :class="[
                'p-3 rounded-lg text-sm',
                result.success
                  ? 'bg-green-50 border border-green-200 text-green-800'
                  : 'bg-red-50 border border-red-200 text-red-800',
              ]"
            >
              <div class="flex items-start justify-between">
                <div>
                  <span class="font-medium">{{ result.timestamp }}</span>
                  <p class="mt-1">{{ result.message }}</p>
                  <pre
                    v-if="result.data"
                    class="mt-2 text-xs bg-gray-100 p-2 rounded overflow-x-auto"
                    >{{ JSON.stringify(result.data, null, 2) }}</pre
                  >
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
definePageMeta({
  layout: false,
  middleware: ["auth", "admin"],
});

// State
const isLoading = ref(false);
const results = ref<
  Array<{
    timestamp: string;
    message: string;
    success: boolean;
    data?: any;
  }>
>([]);

const testData = reactive({
  sender_name: "Ján Novák",
  message_content:
    "Dobrý deň, mám záujem o váš inzerát. Môžeme sa dohodnúť na cene?",
  ad_title: "iPhone 14 Pro - ako nový",
  recipient_email: "kuklishinnick@gmail.com",
});

// Add result helper
const addResult = (success: boolean, message: string, data?: any) => {
  results.value.unshift({
    timestamp: new Date().toLocaleTimeString(),
    message,
    success,
    data,
  });
};

// Send test notification
const sendTestNotification = async () => {
  try {
    isLoading.value = true;

    const response = await $fetch("/api/send-message-notification", {
      method: "POST",
      body: {
        conversation_id: "test-conversation-id",
        sender_name: testData.sender_name,
        message_content: testData.message_content,
        recipient_email: testData.recipient_email,
        ad_title: testData.ad_title,
      },
    });

    addResult(
      true,
      `✅ Email notification sent successfully to ${testData.recipient_email}`,
      response
    );
  } catch (error: any) {
    console.error("Error sending message notification:", error);
    addResult(
      false,
      `❌ Error: ${error.data?.message || error.message}`,
      error
    );
  } finally {
    isLoading.value = false;
  }
};
</script>
