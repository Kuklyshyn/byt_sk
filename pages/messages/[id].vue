<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Loading State -->
    <div v-if="isLoading" class="flex justify-center items-center min-h-screen">
      <div
        class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"
      ></div>
    </div>

    <!-- Error State -->
    <div
      v-else-if="error"
      class="flex flex-col items-center justify-center min-h-screen"
    >
      <svg
        class="w-12 h-12 text-gray-400 mb-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
        />
      </svg>
      <h3 class="text-lg font-medium text-gray-900 mb-2">
        Konverzácia nebola nájdená
      </h3>
      <p class="text-gray-600 mb-6">{{ error }}</p>
      <NuxtLink
        to="/messages"
        class="inline-flex items-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
      >
        Späť na správy
      </NuxtLink>
    </div>

    <!-- Chat Interface -->
    <div v-else-if="conversation" class="flex flex-col h-screen">
      <!-- Header -->
      <div class="bg-white border-b border-gray-200 px-4 py-4">
        <div class="max-w-6xl mx-auto flex items-center justify-between">
          <div class="flex items-center space-x-4">
            <!-- Back Button -->
            <button
              @click="$router.back()"
              class="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg
                class="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <!-- Ad Info -->
            <div class="flex items-center space-x-3">
              <img
                v-if="
                  conversation.properties?.images &&
                  conversation.properties.images.length > 0
                "
                :src="conversation.properties.images[0]"
                :alt="conversation.properties?.title"
                class="w-10 h-10 object-cover rounded-lg"
              />
              <div
                class="w-10 h-10 bg-gray-200 rounded-lg flex items-center justify-center"
                v-else
              >
                <svg
                  class="w-5 h-5 text-gray-400"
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
              <div>
                <h1 class="font-semibold text-gray-900 truncate">
                  {{
                    conversation.properties?.title || "Inzerát bol odstránený"
                  }}
                </h1>
                <p class="text-sm text-gray-600">{{ otherUserName }}</p>
              </div>
            </div>
          </div>

          <!-- Ad Link -->
          <NuxtLink
            v-if="conversation.properties?.id"
            :to="`/properties/${conversation.properties.id}`"
            class="text-sm text-orange-600 hover:text-orange-700 font-medium"
          >
            Zobraziť inzerát
          </NuxtLink>
        </div>
      </div>

      <!-- Messages Container -->
      <div class="flex-1 overflow-hidden">
        <div class="max-w-6xl mx-auto h-full flex flex-col">
          <!-- Messages List -->
          <div
            ref="messagesContainer"
            class="flex-1 overflow-y-auto px-4 py-6 space-y-4"
          >
            <TransitionGroup name="message" tag="div" class="space-y-4">
              <div
                v-for="message in messages"
                :key="message.id"
                :class="[
                  'flex items-end space-x-2',
                  message.sender_id === user?.id
                    ? 'justify-end flex-row-reverse space-x-reverse'
                    : 'justify-start',
                ]"
              >
                <!-- Avatar -->
                <div class="flex-shrink-0">
                  <div
                    :class="[
                      'w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium',
                      message.sender_id === user?.id
                        ? 'bg-orange-500'
                        : 'bg-blue-500',
                    ]"
                  >
                    {{ getSenderInitial(message) }}
                  </div>
                </div>

                <!-- Message bubble -->
                <div class="flex flex-col max-w-xs lg:max-w-md">
                  <!-- Sender name (only for other users) -->
                  <div
                    v-if="message.sender_id !== user?.id"
                    class="text-xs text-gray-500 mb-1 px-1"
                  >
                    {{ getSenderName(message) }}
                  </div>

                  <div
                    :class="[
                      'px-4 py-2 rounded-lg',
                      message.sender_id === user?.id
                        ? 'bg-orange-500 text-white rounded-br-sm'
                        : 'bg-white border border-gray-200 text-gray-900 rounded-bl-sm',
                    ]"
                  >
                    <p class="text-sm">{{ message.content }}</p>
                    <div class="flex items-center justify-between mt-1">
                      <p
                        :class="[
                          'text-xs',
                          message.sender_id === user?.id
                            ? 'text-orange-100'
                            : 'text-gray-500',
                        ]"
                      >
                        {{ formatMessageDate(message.created_at) }}
                      </p>
                      <!-- Read status for sent messages -->
                      <div
                        v-if="message.sender_id === user?.id"
                        :class="[
                          'text-xs flex items-center ml-2',
                          message.is_read
                            ? 'text-orange-200'
                            : 'text-orange-300',
                        ]"
                      >
                        <svg
                          class="w-3 h-3"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path
                            v-if="message.is_read"
                            fill-rule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clip-rule="evenodd"
                          />
                          <path
                            v-else
                            fill-rule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clip-rule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </TransitionGroup>

            <!-- Typing Indicator -->
            <div v-if="isTyping" class="flex items-end space-x-2 justify-start">
              <!-- Avatar -->
              <div class="flex-shrink-0">
                <div
                  class="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-medium"
                >
                  {{ otherUserName.charAt(0).toUpperCase() }}
                </div>
              </div>

              <!-- Typing bubble -->
              <div
                class="bg-white border border-gray-200 rounded-lg rounded-bl-sm px-4 py-2"
              >
                <div class="flex space-x-1 items-center">
                  <span class="text-xs text-gray-500 mr-2"
                    >{{ otherUserName }} píše...</span
                  >
                  <div
                    class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  ></div>
                  <div
                    class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style="animation-delay: 0.1s"
                  ></div>
                  <div
                    class="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                    style="animation-delay: 0.2s"
                  ></div>
                </div>
              </div>
            </div>
          </div>

          <!-- Message Input -->
          <div class="border-t border-gray-200 bg-white px-4 py-4">
            <form @submit.prevent="sendMessage" class="flex space-x-3">
              <div class="flex-1">
                <textarea
                  v-model="newMessage"
                  @keydown.enter.prevent="handleEnterKey"
                  rows="1"
                  maxlength="1000"
                  placeholder="Napíšte správu..."
                  class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                  style="min-height: 40px; max-height: 120px"
                ></textarea>
              </div>
              <button
                type="submit"
                :disabled="isSending || !newMessage.trim()"
                class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
              >
                <svg
                  v-if="isSending"
                  class="animate-spin w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    class="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    stroke-width="4"
                  ></circle>
                  <path
                    class="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
                <svg
                  v-else
                  class="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                  />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Conversation, Message } from "~/composables/useMessaging";
import { useMessaging } from "~/composables/useMessaging";
import { useNotifications } from "~/composables/useNotifications";

// Meta
definePageMeta({
  middleware: "auth",
});

// Route
const route = useRoute();
const conversationId = route.params.id as string;

// Composables
const {
  getConversation,
  getConversationMessages,
  sendMessage: sendMessageApi,
  markMessagesAsRead,
  subscribeToMessages,
  formatMessageDate,
} = useMessaging();
const user = useSupabaseUser();

// State
const conversation = ref<Conversation | null>(null);
const messages = ref<Message[]>([]);
const newMessage = ref("");
const isLoading = ref(true);
const isSending = ref(false);
const isTyping = ref(false);
const error = ref("");

// Refs
const messagesContainer = ref<HTMLElement>();

// Computed
const otherUserName = computed(() => {
  if (!conversation.value || !user.value) return "";

  const currentUserId = user.value.id;
  if (currentUserId === conversation.value.buyer_id) {
    return conversation.value.seller_profile?.name || "Predávajúci";
  } else {
    return conversation.value.buyer_profile?.name || "Kupujúci";
  }
});

// Load conversation and messages
const loadConversation = async () => {
  try {
    isLoading.value = true;
    error.value = "";

    // Load conversation
    const conv = await getConversation(conversationId);
    if (!conv) {
      error.value = "Konverzácia nebola nájdená";
      return;
    }
    conversation.value = conv;

    // Load messages
    const msgs = await getConversationMessages(conversationId);
    messages.value = msgs;

    // Mark messages as read (using only one function to avoid duplication)
    await markMessagesAsRead(conversationId);

    // Scroll to bottom
    nextTick(() => {
      scrollToBottom();
    });
  } catch (err: any) {
    console.error("Error loading conversation:", err);
    error.value = err.message || "Nastala chyba pri načítavaní konverzácie";
  } finally {
    isLoading.value = false;
  }
};

// Send message
const sendMessage = async () => {
  if (!newMessage.value.trim() || isSending.value) return;

  try {
    isSending.value = true;

    const sentMessage = await sendMessageApi({
      conversation_id: conversationId,
      content: newMessage.value.trim(),
    });

    // Add the sent message to the local list immediately
    messages.value.push(sentMessage);

    newMessage.value = "";

    // Scroll to bottom
    nextTick(() => {
      scrollToBottom();
    });
  } catch (err: any) {
    console.error("Error sending message:", err);
    // Show error to user
  } finally {
    isSending.value = false;
  }
};

// Handle Enter key
const handleEnterKey = (event: KeyboardEvent) => {
  if (!event.shiftKey) {
    sendMessage();
  }
};

// Scroll to bottom
const scrollToBottom = () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight;
  }
};

// Get sender name
const getSenderName = (message: Message): string => {
  if (message.sender_id === user.value?.id) {
    return "Vy";
  }
  return message.sender_profile?.name || "Používateľ";
};

// Get sender initial
const getSenderInitial = (message: Message): string => {
  const name = getSenderName(message);
  return name.charAt(0).toUpperCase();
};

// Subscribe to new messages
let messageSubscription: any = null;

onMounted(async () => {
  await loadConversation();

  // Subscribe to new messages
  if (conversationId) {
    messageSubscription = subscribeToMessages(
      conversationId,
      (message: Message) => {
        messages.value.push(message);

        // Mark as read if not from current user
        if (message.sender_id !== user.value?.id) {
          markMessagesAsRead(conversationId);
        }

        // Scroll to bottom
        nextTick(() => {
          scrollToBottom();
        });
      }
    );
  }
});

onUnmounted(() => {
  if (messageSubscription) {
    messageSubscription.unsubscribe();
  }
});

// Set page title
useHead({
  title: computed(() => {
    if (conversation.value?.properties?.title) {
      return `${conversation.value.properties.title} - Správy`;
    }
    return "Správy - Topbyt";
  }),
});
</script>
