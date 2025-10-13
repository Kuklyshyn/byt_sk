<template>
  <div class="min-h-screen bg-gray-50">
    <main class="max-w-4xl mx-auto py-8 px-4">
      <div class="bg-white rounded-lg shadow-sm p-6">
        <h1 class="text-2xl font-bold text-gray-900 mb-6">
          🔍 Debug Messaging System
        </h1>

        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Conversation ID (from URL)
            </label>
            <input
              v-model="conversationId"
              type="text"
              placeholder="f09eaed7-2a2f-4de3-8f04-84904c2d5d8a"
              class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          <div class="flex gap-2">
            <button
              @click="checkConversation"
              :disabled="isLoading"
              class="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
            >
              🔍 Check Conversation
            </button>

            <button
              @click="testEmailForConversation"
              :disabled="isLoading || !conversationId"
              class="bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg disabled:opacity-50"
            >
              📧 Send Test Email
            </button>
          </div>
        </div>

        <!-- Results -->
        <div v-if="results.length > 0" class="mt-8">
          <h2 class="text-lg font-semibold text-gray-900 mb-4">
            Debug Results:
          </h2>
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
                <div class="w-full">
                  <span class="font-medium">{{ result.timestamp }}</span>
                  <p class="mt-1">{{ result.message }}</p>
                  <pre
                    v-if="result.data"
                    class="mt-2 text-xs bg-gray-100 p-2 rounded overflow-x-auto whitespace-pre-wrap"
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

// Check conversation details
const checkConversation = async () => {
  try {
    isLoading.value = true;
    const supabase = useSupabaseClient();

    // Check if conversation exists
    const { data: conversation, error } = await supabase
      .from("conversations")
      .select("*, ads(title)")
      .eq("id", conversationId.value)
      .single();

    if (error) {
      addResult(false, `❌ Conversation error: ${error.message}`, error);
      return;
    }

    if (!conversation) {
      addResult(false, "❌ Conversation not found");
      return;
    }

    addResult(true, "✅ Conversation found", conversation);

    // Check profiles
    const { data: buyerProfile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", conversation.buyer_id)
      .single();

    const { data: sellerProfile } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", conversation.seller_id)
      .single();

    addResult(true, "📋 Profiles check", {
      buyer: buyerProfile,
      seller: sellerProfile,
    });
  } catch (error: any) {
    addResult(false, `❌ Check error: ${error.message}`, error);
  } finally {
    isLoading.value = false;
  }
};

// Test email for conversation
const testEmailForConversation = async () => {
  try {
    isLoading.value = true;

    const response = await $fetch("/api/send-message-notification", {
      method: "POST",
      body: {
        conversation_id: conversationId.value,
        sender_name: "Debug Test User",
        message_content:
          "Toto je debug test správa pre overenie email systému.",
        recipient_email: "kuklishinnick@gmail.com",
        ad_title: "Debug Test Inzerát",
      },
    });

    addResult(
      true,
      `✅ Debug email sent for conversation ${conversationId.value}`,
      response
    );
  } catch (error: any) {
    addResult(
      false,
      `❌ Email error: ${error.data?.message || error.message}`,
      error
    );
  } finally {
    isLoading.value = false;
  }
};
</script>
