<template>
  <div class="min-h-screen bg-gray-50">
    <main class="max-w-4xl mx-auto py-8 px-4">
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h1 class="text-2xl font-bold text-gray-900 mb-6">
          🧪 Test Real Message Email
        </h1>

        <div class="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
          <h3 class="font-medium text-blue-800 mb-2">Інструкції:</h3>
          <ol class="list-decimal list-inside text-blue-700 space-y-1">
            <li>Відправте повідомлення в реальній системі</li>
            <li>
              Скопіюйте conversation ID з URL (наприклад:
              f09eaed7-2a2f-4de3-8f04-84904c2d5d8a)
            </li>
            <li>Вставте ID нижче і натисніть кнопку</li>
            <li>Email буде відправлено на kuklishinnick@gmail.com</li>
          </ol>
        </div>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Conversation ID
            </label>
            <input
              v-model="conversationId"
              type="text"
              placeholder="f09eaed7-2a2f-4de3-8f04-84904c2d5d8a"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Test Message Content
            </label>
            <textarea
              v-model="testMessage"
              placeholder="Test správa pre email uведомлення..."
              rows="3"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            ></textarea>
          </div>

          <button
            @click="sendTestEmail"
            :disabled="isLoading || !conversationId"
            class="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg disabled:opacity-50 font-medium"
          >
            {{
              isLoading
                ? "Odosielam..."
                : "📧 Odoslať email pre túto konverzáciu"
            }}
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
const conversationId = ref("f09eaed7-2a2f-4de3-8f04-84904c2d5d8a");
const testMessage = ref(
  "Dobrý deň, toto je test email uведомлення pre vašu správu."
);

const results = ref<
  Array<{
    timestamp: string;
    message: string;
    success: boolean;
    data?: any;
  }>
>([]);

// Add result helper
const addResult = (success: boolean, message: string, data?: any) => {
  results.value.unshift({
    timestamp: new Date().toLocaleTimeString(),
    message,
    success,
    data,
  });
};

// Send test email for real conversation
const sendTestEmail = async () => {
  try {
    isLoading.value = true;

    const response = await $fetch("/api/send-message-notification", {
      method: "POST",
      body: {
        conversation_id: conversationId.value,
        sender_name: "Test Používateľ",
        message_content: testMessage.value,
        recipient_email: "kuklishinnick@gmail.com",
        ad_title: "Test Inzerát (z reálnej konverzácie)",
      },
    });

    addResult(
      true,
      `✅ Email notification sent for conversation ${conversationId.value}`,
      response
    );
  } catch (error: any) {
    console.error("Error sending test email:", error);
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
