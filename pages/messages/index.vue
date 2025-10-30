<template>
  <div class="min-h-screen bg-gray-50 flex flex-col">
    <!-- Header -->
    <AppHeader />

    <!-- Main content -->
    <main class="max-w-4xl mx-auto px-4 py-8 flex-1">
      <!-- Page Header -->
      <div class="mb-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-2">Moje správy</h1>
        <p class="text-gray-600">Všetky správy týkajúce sa vašich inzerátov</p>
      </div>

      <!-- Loading State -->
      <div
        v-if="isLoading"
        class="bg-white rounded-lg shadow-sm p-8 text-center"
      >
        <div
          class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500 mx-auto mb-4"
        ></div>
        <p class="text-gray-600">Načítavam správy...</p>
      </div>

      <!-- Error State -->
      <div
        v-else-if="error"
        class="bg-red-50 border border-red-200 rounded-lg p-6 text-center"
      >
        <div class="text-red-500 mb-4">
          <svg
            class="w-12 h-12 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>
        <h2 class="text-xl font-semibold text-gray-900 mb-2">
          Chyba pri načítavaní
        </h2>
        <p class="text-gray-600 mb-4">{{ error }}</p>
        <button
          @click="loadMessages"
          class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          Skúsiť znovu
        </button>
      </div>

      <!-- Conversations List -->
      <div v-else-if="conversations.length > 0" class="space-y-4">
        <div
          v-for="conversation in conversations"
          :key="conversation.property_id"
          class="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
        >
          <div class="flex items-start justify-between mb-4">
            <div class="flex items-center space-x-4 flex-1">
              <img
                v-if="
                  conversation.property?.images &&
                  conversation.property.images.length > 0
                "
                :src="conversation.property.images[0]"
                :alt="conversation.property?.title"
                class="w-16 h-16 object-cover rounded-lg"
              />
              <div class="flex-1">
                <h3 class="text-lg font-semibold text-gray-900 mb-1">
                  {{ conversation.property?.title || "Inzerát bol odstránený" }}
                </h3>
                <p class="text-sm text-gray-600 mb-2">
                  {{ conversation.otherUserName }} •
                  {{ conversation.messageCount || 0 }}
                  {{
                    (conversation.messageCount || 0) === 1 ? "správa" : "správ"
                  }}
                </p>
                <p class="text-sm text-gray-700 truncate">
                  {{ conversation.lastMessage?.content || "Žiadne správy" }}
                </p>
              </div>
            </div>
            <div class="flex flex-col items-end space-y-2 px-2">
              <span
                v-if="(conversation.unreadCount || 0) > 0"
                class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800"
              >
                {{ conversation.unreadCount || 0 }} nových
              </span>
              <span class="text-xs text-gray-500">
                {{
                  formatDate(
                    conversation.lastMessage?.created_at ||
                      conversation.messages[0]?.created_at
                  )
                }}
              </span>
            </div>
          </div>

          <div class="border-t pt-4 flex items-center justify-between">
            <NuxtLink
              v-if="conversation.property?.id"
              :to="`/properties/${conversation.property.id}`"
              class="text-orange-600 hover:text-orange-700 font-medium text-sm"
            >
              Zobraziť inzerát →
            </NuxtLink>
            <NuxtLink
              :to="`/messages/property/${conversation.property_id}`"
              class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              Zobraziť konverzáciu
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Empty State -->
      <div v-else class="text-center py-12">
        <div class="text-gray-400 mb-4">
          <svg
            class="w-16 h-16 mx-auto"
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
        </div>
        <h3 class="text-lg font-semibold text-gray-900 mb-2">Žiadne správy</h3>
        <p class="text-gray-600 mb-4">
          Zatiaľ nemáte žiadne správy týkajúce sa vašich inzerátov.
        </p>
        <NuxtLink
          to="/properties"
          class="inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
        >
          Prehliadať inzeráty
        </NuxtLink>
      </div>
    </main>

    <!-- Reply Modal -->
    <div
      v-if="showReplyModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="closeReplyModal"
    >
      <div class="bg-white rounded-lg max-w-md w-full p-6">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-gray-900">
            Odpovedať na správu
          </h3>
          <button
            @click="closeReplyModal"
            class="text-gray-400 hover:text-gray-600"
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <div v-if="replyToMessage" class="mb-4 p-3 bg-gray-50 rounded-lg">
          <p class="text-sm text-gray-600 mb-1">Pôvodná správa:</p>
          <p class="text-sm text-gray-800">{{ replyToMessage.content }}</p>
        </div>

        <div class="mb-4">
          <label
            for="reply"
            class="block text-sm font-medium text-gray-700 mb-2"
          >
            Vaša odpoveď *
          </label>
          <textarea
            id="reply"
            v-model="replyContent"
            rows="4"
            class="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"
            placeholder="Napíšte odpoveď..."
            :disabled="isSendingReply"
          ></textarea>
        </div>

        <div
          v-if="replyError"
          class="mb-4 p-3 bg-red-50 border border-red-200 rounded-md"
        >
          <p class="text-sm text-red-600">{{ replyError }}</p>
        </div>

        <div class="flex justify-end space-x-3">
          <button
            @click="closeReplyModal"
            class="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50"
            :disabled="isSendingReply"
          >
            Zrušiť
          </button>
          <button
            @click="sendReply"
            class="px-4 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 disabled:opacity-50"
            :disabled="isSendingReply || !replyContent.trim()"
          >
            {{ isSendingReply ? "Odosielam..." : "Odoslať odpoveď" }}
          </button>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
  middleware: "auth",
  ssr: false,
});

const {
  getUserMessages,
  markMessageAsRead,
  replyToMessage: sendReplyMessage,
} = useSimpleMessaging();

// Component state
const isLoading = ref(true);
const error = ref("");
const messages = ref<any[]>([]);
const conversations = ref<any[]>([]);

// Reply modal state
const showReplyModal = ref(false);
const replyToMessage = ref<any>(null);
const replyContent = ref("");
const isSendingReply = ref(false);
const replyError = ref("");

// Get current user
const user = useSupabaseUser();

// Load messages and group by conversations
const loadMessages = async () => {
  try {
    isLoading.value = true;
    error.value = "";

    const userMessages = await getUserMessages();
    messages.value = userMessages;

    // Group messages by property_id to create conversations
    const conversationMap = new Map();

    userMessages.forEach((message) => {
      const propertyId = message.property_id;
      if (!propertyId) return;

      if (!conversationMap.has(propertyId)) {
        conversationMap.set(propertyId, {
          property_id: propertyId,
          property: message.property || null,
          messages: [],
          unreadCount: 0,
          messageCount: 0,
          lastMessage: null,
          otherUserName: "Neznámy používateľ",
        });
      }

      const conversation = conversationMap.get(propertyId);
      conversation.messages.push(message);
      conversation.messageCount++;

      // Count unread messages (received by current user)
      if (!isMessageFromMe(message) && !message.read_at) {
        conversation.unreadCount++;
      }

      // Set last message (most recent)
      if (
        !conversation.lastMessage ||
        new Date(message.created_at) >
          new Date(conversation.lastMessage.created_at)
      ) {
        conversation.lastMessage = message;
      }

      // Set other user name
      if (
        !conversation.otherUserName ||
        conversation.otherUserName === "Neznámy používateľ"
      ) {
        const userName = isMessageFromMe(message)
          ? getRecipientName(message)
          : getSenderName(message);
        conversation.otherUserName = userName || "Neznámy používateľ";
      }
    });

    // Convert map to array and sort by last message date
    conversations.value = Array.from(conversationMap.values()).sort((a, b) => {
      const dateA = new Date(
        a.lastMessage?.created_at || a.messages[0]?.created_at || 0
      );
      const dateB = new Date(
        b.lastMessage?.created_at || b.messages[0]?.created_at || 0
      );

      // Handle invalid dates
      const timeA = isNaN(dateA.getTime()) ? 0 : dateA.getTime();
      const timeB = isNaN(dateB.getTime()) ? 0 : dateB.getTime();

      return timeB - timeA;
    });

    // Mark all unread messages as read when user visits messages page
    const unreadMessages = userMessages.filter(
      (message) => !isMessageFromMe(message) && !message.read_at
    );

    if (unreadMessages.length > 0) {
      // Mark messages as read in background
      Promise.all(
        unreadMessages.map((message) => markMessageAsRead(message.id))
      )
        .then(() => {
          // Update conversations unread count
          conversations.value.forEach((conv) => {
            conv.unreadCount = 0;
          });

          // Trigger unread count update in header
          if (process.client) {
            window.dispatchEvent(new CustomEvent("force-update-unread-count"));
          }
        })
        .catch((err) => {
          console.error("Error marking messages as read:", err);
        });
    }
  } catch (err: any) {
    console.error("Error loading messages:", err);
    error.value = err.message || "Nastala chyba pri načítavaní správ";
  } finally {
    isLoading.value = false;
  }
};

// Check if message is from current user
const isMessageFromMe = (message: any) => {
  return user.value && message.sender_id === user.value.id;
};

// Format date
const formatDate = (dateString: string) => {
  if (!dateString) {
    return "Neznámy dátum";
  }

  const date = new Date(dateString);

  // Check if date is valid
  if (isNaN(date.getTime())) {
    return "Neznámy dátum";
  }

  return date.toLocaleDateString("sk-SK", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

// Mark message as read
const markAsRead = async (messageId: string) => {
  try {
    await markMessageAsRead(messageId);
    // Update local state
    const message = messages.value.find((m) => m.id === messageId);
    if (message) {
      message.read_at = new Date().toISOString();
    }

    // Trigger unread count update in header
    if (process.client) {
      window.dispatchEvent(new CustomEvent("force-update-unread-count"));
    }
  } catch (err: any) {
    console.error("Error marking message as read:", err);
  }
};

// Get sender name
const getSenderName = (message: any) => {
  if (!message || !message.sender_profile) {
    return "Neznámy používateľ";
  }
  return message.sender_profile.name || "Neznámy používateľ";
};

// Get recipient name
const getRecipientName = (message: any) => {
  if (!message || !message.recipient_profile) {
    return "Neznámy používateľ";
  }
  return message.recipient_profile.name || "Neznámy používateľ";
};

// Get property title
const getPropertyTitle = (message: any) => {
  return message.property?.title || "Zobraziť inzerát";
};

// Open reply modal
const openReplyModal = (message: any) => {
  replyToMessage.value = message;
  replyContent.value = "";
  replyError.value = "";
  showReplyModal.value = true;
};

// Close reply modal
const closeReplyModal = () => {
  showReplyModal.value = false;
  replyToMessage.value = null;
  replyContent.value = "";
  replyError.value = "";
};

// Send reply
const sendReply = async () => {
  if (!replyContent.value.trim()) {
    replyError.value = "Prosím napíšte odpoveď";
    return;
  }

  try {
    isSendingReply.value = true;
    replyError.value = "";

    await sendReplyMessage(replyToMessage.value, replyContent.value.trim());

    // Close modal and reload messages
    closeReplyModal();
    await loadMessages();
  } catch (error: any) {
    console.error("Error sending reply:", error);
    replyError.value = error.message || "Nastala chyba pri odosielaní odpovede";
  } finally {
    isSendingReply.value = false;
  }
};

// Load messages on mount
onMounted(() => {
  loadMessages();
});

useHead({
  title: "Moje správy - Topbyt",
});
</script>
