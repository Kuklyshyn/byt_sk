<template>
  <div class="min-h-screen bg-gray-50">
    <div class="max-w-6xl mx-auto px-4 py-8">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-2xl font-bold text-gray-900 mb-2">Moje správy</h1>
        <p class="text-gray-600">Komunikácia s ostatnými používateľmi</p>
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="flex justify-center py-12">
        <div
          class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"
        ></div>
      </div>

      <!-- Empty State -->
      <div v-else-if="conversations.length === 0" class="text-center py-12">
        <svg
          class="mx-auto h-12 w-12 text-gray-400 mb-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.959 8.959 0 01-4.906-1.471L3 21l2.471-5.094A8.959 8.959 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"
          />
        </svg>
        <h3 class="text-lg font-medium text-gray-900 mb-2">Žiadne správy</h3>
        <p class="text-gray-600 mb-6">Zatiaľ nemáte žiadne konverzácie</p>
        <NuxtLink
          to="/"
          class="inline-flex items-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          Prehliadať inzeráty
        </NuxtLink>
      </div>

      <!-- Conversations List -->
      <div v-else class="space-y-4">
        <div
          v-for="conversation in conversations"
          :key="conversation.id"
          class="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer"
          @click="openConversation(conversation.id)"
        >
          <div class="p-6">
            <div class="flex items-start space-x-4">
              <!-- Ad Image -->
              <div class="flex-shrink-0">
                <img
                  v-if="
                    conversation.ads?.images &&
                    conversation.ads.images.length > 0
                  "
                  :src="conversation.ads.images[0]"
                  :alt="conversation.ads?.title"
                  class="w-16 h-16 object-cover rounded-lg"
                />
                <div
                  v-else
                  class="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center"
                >
                  <svg
                    class="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
              </div>

              <!-- Conversation Info -->
              <div class="flex-1 min-w-0">
                <div class="flex items-start justify-between">
                  <div class="flex-1">
                    <!-- Ad Title -->
                    <h3
                      class="text-lg font-semibold text-gray-900 truncate mb-1"
                    >
                      {{ conversation.ads?.title || "Inzerát bol odstránený" }}
                    </h3>

                    <!-- Price -->
                    <p
                      v-if="conversation.ads?.price"
                      class="text-orange-600 font-semibold mb-2"
                    >
                      {{ formatPrice(conversation.ads.price) }}
                    </p>

                    <!-- Other User -->
                    <div class="flex items-center space-x-2 mb-3">
                      <div
                        class="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center"
                      >
                        <span class="text-white text-xs font-medium">
                          {{
                            getOtherUserName(conversation)
                              .charAt(0)
                              .toUpperCase()
                          }}
                        </span>
                      </div>
                      <span class="text-sm text-gray-600">{{
                        getOtherUserName(conversation)
                      }}</span>
                      <span class="text-sm text-gray-400">•</span>
                      <span class="text-sm text-gray-400">{{
                        formatMessageDate(conversation.updated_at)
                      }}</span>
                    </div>

                    <!-- Last Message -->
                    <div v-if="conversation.last_message" class="text-sm">
                      <span
                        :class="[
                          'font-medium',
                          conversation.last_message.sender_id === user?.id
                            ? 'text-orange-600'
                            : 'text-blue-600',
                        ]"
                      >
                        {{
                          conversation.last_message.sender_id === user?.id
                            ? "Vy:"
                            : `${getOtherUserName(conversation)}:`
                        }}
                      </span>
                      <span class="text-gray-600 ml-1 truncate">
                        {{ conversation.last_message.content }}
                      </span>
                    </div>
                  </div>

                  <!-- Unread Badge -->
                  <div
                    v-if="
                      conversation.unread_count && conversation.unread_count > 0
                    "
                    class="flex-shrink-0 ml-4"
                  >
                    <span
                      class="inline-flex items-center justify-center w-6 h-6 bg-orange-500 text-white text-xs font-medium rounded-full"
                    >
                      {{
                        conversation.unread_count > 9
                          ? "9+"
                          : conversation.unread_count
                      }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Conversation } from "~/composables/useMessaging";
import { useMessaging } from "~/composables/useMessaging";

// Meta
definePageMeta({
  middleware: "auth",
});

// Composables
const { getUserConversations, formatMessageDate } = useMessaging();
const { formatPrice } = useAds();
const user = useSupabaseUser();

// State
const conversations = ref<Conversation[]>([]);
const isLoading = ref(true);

// Load conversations
const loadConversations = async () => {
  try {
    isLoading.value = true;
    conversations.value = await getUserConversations();
  } catch (error) {
    console.error("Error loading conversations:", error);
  } finally {
    isLoading.value = false;
  }
};

// Get other user name
const getOtherUserName = (conversation: Conversation): string => {
  const currentUserId = user.value?.id;
  if (currentUserId === conversation.buyer_id) {
    return conversation.seller_profile?.name || "Predávajúci";
  } else {
    return conversation.buyer_profile?.name || "Kupujúci";
  }
};

// Open conversation
const openConversation = (conversationId: string) => {
  navigateTo(`/messages/${conversationId}`);
};

// Load data on mount
onMounted(() => {
  loadConversations();
});

// Set page title
useHead({
  title: "Moje správy - Tralo",
});
</script>
