<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Header -->
    <AppHeader />

    <!-- Main content -->
    <main class="max-w-4xl mx-auto px-4 py-8">
      <!-- Back button and header -->
      <div class="mb-6">
        <NuxtLink
          to="/messages"
          class="inline-flex items-center text-orange-600 hover:text-orange-700 mb-4"
        >
          <svg
            class="w-4 h-4 mr-2"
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
          Späť na správy
        </NuxtLink>

        <div v-if="property" class="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div class="flex items-center space-x-4">
            <img
              v-if="property[0].images && property[0].images.length > 0"
              :src="property[0].images[0]"
              :alt="property[0].title"
              class="w-16 h-16 object-cover rounded-lg"
            />
            <div class="flex-1">
              <h2 class="text-lg font-semibold text-gray-900">
                {{ property[0].title }}
              </h2>
              <p class="text-orange-600 font-medium">
                {{ formatPrice(property[0].price) }}
              </p>
            </div>
            <NuxtLink
              :to="`/properties/${property[0].id}`"
              class="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              Zobraziť inzerát
            </NuxtLink>
          </div>
        </div>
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

      <!-- Messages History -->
      <div v-else class="bg-white rounded-lg shadow-sm">
        <!-- Messages List -->
        <div class="p-6 max-h-96 overflow-y-auto space-y-4">
          <div
            v-for="message in messages"
            :key="message.id"
            class="flex"
            :class="isMessageFromMe(message) ? 'justify-end' : 'justify-start'"
          >
            <div
              class="max-w-xs lg:max-w-md px-4 py-2 rounded-lg"
              :class="
                isMessageFromMe(message)
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 text-gray-900'
              "
            >
              <div class="text-sm mb-1">
                <strong>{{
                  isMessageFromMe(message) ? "Vy" : getSenderName(message)
                }}</strong>
              </div>
              <p class="whitespace-pre-line">{{ message.content }}</p>
              <div class="text-xs mt-2 opacity-75">
                {{ formatTime(message.created_at) }}
                <span
                  v-if="!isMessageFromMe(message) && !message.read_at"
                  class="ml-2"
                >
                  • Nové
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Reply Form -->
        <div class="border-t p-6">
          <form @submit.prevent="sendReply" class="flex space-x-4">
            <textarea
              v-model="replyContent"
              rows="3"
              class="flex-1 px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-orange-500 focus:border-orange-500"
              placeholder="Napíšte správu..."
              :disabled="isSendingReply"
            ></textarea>
            <button
              type="submit"
              class="px-6 py-2 bg-orange-500 text-white rounded-md hover:bg-orange-600 disabled:opacity-50 self-end"
              :disabled="isSendingReply || !replyContent.trim()"
            >
              {{ isSendingReply ? "Odosielam..." : "Odoslať" }}
            </button>
          </form>

          <div
            v-if="replyError"
            class="mt-4 p-3 bg-red-50 border border-red-200 rounded-md"
          >
            <p class="text-sm text-red-600">{{ replyError }}</p>
          </div>
        </div>
      </div>
    </main>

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

const route = useRoute();
const { getPropertyMessages, sendSimpleMessage } = useSimpleMessaging();

// Component state
const isLoading = ref(true);
const error = ref("");
const messages = ref<any[]>([]);
const property = ref<any>(null);
const replyContent = ref("");
const isSendingReply = ref(false);
const replyError = ref("");

// Get current user
const user = useSupabaseUser();
const propertyId = route.params.id as string;

// Load messages for this property
const loadMessages = async () => {
  try {
    isLoading.value = true;
    error.value = "";

    // Load property info
    const supabase = useSupabaseClient();
    const { data: propertyData } = await supabase
      .from("properties")
      .select("id, title, price, images")
      .eq("id", propertyId)
      .single();

    property.value = propertyData;

    // Load messages
    const propertyMessages = await getPropertyMessages(propertyId);
    messages.value = propertyMessages;

    // Mark unread messages as read
    await markMessagesAsRead();
  } catch (err: any) {
    console.error("Error loading messages:", err);
    error.value = err.message || "Nastala chyba pri načítavaní správ";
  } finally {
    isLoading.value = false;
  }
};

// Mark messages as read
const markMessagesAsRead = async () => {
  if (!user.value) return;

  const supabase = useSupabaseClient();
  const unreadMessages = messages.value.filter(
    (m) => m.recipient_id === user.value.id && !m.read_at
  );

  if (unreadMessages.length > 0) {
    await supabase
      .from("messages")
      .update({ read_at: new Date().toISOString() })
      .in(
        "id",
        unreadMessages.map((m) => m.id)
      );
  }
};

// Check if message is from current user
const isMessageFromMe = (message: any) => {
  return user.value && message.sender_id === user.value.id;
};

// Get sender name
const getSenderName = (message: any) => {
  return message.sender_profile?.name || "Neznámy používateľ";
};

// Format price
const formatPrice = (price: number) => {
  return new Intl.NumberFormat("sk-SK", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
  }).format(price);
};

// Format time
const formatTime = (dateString: string) => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

  if (diffInHours < 24) {
    return date.toLocaleTimeString("sk-SK", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } else {
    return date.toLocaleDateString("sk-SK", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
};

// Send reply
const sendReply = async () => {
  if (!replyContent.value.trim() || !property.value) return;

  try {
    isSendingReply.value = true;
    replyError.value = "";

    // Find the other user (not current user)
    const otherUser = messages.value.find(
      (m) => m.sender_id !== user.value?.id || m.recipient_id !== user.value?.id
    );

    let recipientId;
    if (otherUser) {
      recipientId =
        otherUser.sender_id === user.value?.id
          ? otherUser.recipient_id
          : otherUser.sender_id;
    } else {
      // If no messages yet, assume we're replying to property owner
      recipientId = property.value.user_id;
    }

    await sendSimpleMessage({
      recipient_id: recipientId,
      property_id: propertyId,
      content: replyContent.value.trim(),
    });

    replyContent.value = "";
    await loadMessages();
  } catch (error: any) {
    console.error("Error sending reply:", error);
    replyError.value = error.message || "Nastala chyba pri odosielaní správy";
  } finally {
    isSendingReply.value = false;
  }
};

// Load messages on mount
onMounted(() => {
  loadMessages();
});

useHead({
  title: `Správy - ${property.value?.title || "Topbyt"}`,
});
</script>
