<template>
  <div v-if="user && props.ad && !isOwner">
    <TouchButton
      @click="handleContact"
      :disabled="isLoading"
      :loading="isLoading"
      variant="primary"
      size="md"
      class="w-full"
    >
      <template v-if="!isLoading" >
        <svg
          class="w-5 h-5 mr-2"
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
      </template>
      {{ buttonText }}
    </TouchButton>

    <!-- Contact Modal -->
    <div
      v-if="showModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      @click.self="closeModal"
    >
      <div
        class="bg-white rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto"
      >
        <!-- Modal Header -->
        <div
          class="flex items-center justify-between p-6 border-b border-gray-200"
        >
          <h3 class="text-lg font-semibold text-gray-900">
            Kontaktovať predávajúceho
          </h3>
          <button
            @click="closeModal"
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
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <!-- Modal Content -->
        <div class="p-6">
          <!-- Ad Info -->
          <div
            class="flex items-center space-x-3 mb-6 p-3 bg-gray-50 rounded-lg"
          >
            <img
              v-if="ad.images && ad.images.length > 0"
              :src="ad.images[0]"
              :alt="ad.title"
              class="w-12 h-12 object-cover rounded-lg"
            />
            <div
              class="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center"
              v-else
            >
              <svg
                class="w-6 h-6 text-gray-400"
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
            <div class="flex-1 min-w-0">
              <p class="font-medium text-gray-900 truncate">{{ ad.title }}</p>
              <p class="text-sm text-orange-600 font-semibold">
                {{ formatPrice(ad.price) }}
              </p>
            </div>
          </div>

          <!-- Seller Info -->
          <div class="flex items-center space-x-3 mb-6">
            <div
              class="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center"
            >
              <span class="text-white font-medium text-sm">
                {{ (sellerName || "U").charAt(0).toUpperCase() }}
              </span>
            </div>
            <div>
              <p class="font-medium text-gray-900">
                {{ sellerName || "Predávajúci" }}
              </p>
              <p class="text-sm text-gray-600">{{ ad.location }}</p>
            </div>
          </div>

          <!-- Message Form -->
          <form @submit.prevent="sendMessage">
            <div class="mb-4">
              <label
                for="message"
                class="block text-sm font-medium text-gray-700 mb-2"
              >
                Vaša správa
              </label>
              <textarea
                id="message"
                v-model="messageText"
                rows="4"
                required
                maxlength="1000"
                class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
                :placeholder="defaultMessage"
              ></textarea>
              <div class="flex justify-between mt-1">
                <p class="text-xs text-gray-500">Buďte zdvorilí a konkrétni</p>
                <p class="text-xs text-gray-500">
                  {{ messageText.length }}/1000
                </p>
              </div>
            </div>

            <!-- Error Message -->
            <div
              v-if="error"
              class="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg"
            >
              <p class="text-sm text-red-600">{{ error }}</p>
            </div>

            <!-- Actions -->
            <div class="flex space-x-3">
              <button
                type="button"
                @click="closeModal"
                class="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Zrušiť
              </button>
              <button
                type="submit"
                :disabled="isSending || !messageText.trim()"
                class="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {{ isSending ? "Odosielam..." : "Odoslať správu" }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Advertisement } from "~/composables/useAds";
import { useMessaging } from "~/composables/useMessaging";

interface Props {
  ad: Advertisement;
}

const props = defineProps<Props>();

// Composables
const { getOrCreateConversation } = useMessaging();
const { formatPrice } = useAds();
const { isAuthenticated } = useAuth();
const user = useSupabaseUser();

// Component state
const showModal = ref(false);
const isLoading = ref(false);
const isSending = ref(false);
const error = ref("");
const messageText = ref("");

// Computed
const isOwner = computed(() => {
  const userId = user.value?.id;
  const adUserId = props.ad.user_id;
  const isOwnerResult = userId === adUserId;

  return isOwnerResult;
});

const buttonText = computed(() => {
  if (isOwner.value) {
    return "Váš inzerát";
  }
  if (isLoading.value) {
    return "Načítavam...";
  }
  return "Kontaktovať predávajúceho";
});

const sellerName = computed(() => {
  return props.ad.profiles?.name || "Predávajúci";
});

const defaultMessage = computed(() => {
  return `Dobrý deň, mám záujem o váš inzerát "${props.ad.title}". Môžeme sa dohodnúť na stretnutí?`;
});

// Handle contact button click
const handleContact = async () => {
  if (!isAuthenticated.value) {
    // Redirect to login or show auth modal
    const { $router } = useNuxtApp();
    $router.push("/?login=required");
    return;
  }

  if (isOwner.value) {
    console.warn("Owner cannot contact themselves");
    return;
  }

  // Additional check to prevent messaging yourself
  if (user.value?.id === props.ad.user_id) {
    console.warn("Cannot message yourself - additional check");
    return;
  }

  // Final safety check
  if (!props.ad.user_id || user.value?.id === props.ad.user_id) {
    console.error("Safety check failed - cannot message yourself");
    return;
  }

  showModal.value = true;
  messageText.value = defaultMessage.value;
};

// Send message
const sendMessage = async () => {
  try {
    isSending.value = true;
    error.value = "";

    // Safety check before sending
    if (user.value?.id === props.ad.user_id) {
      error.value = "Nemôžete poslať správu sami sebe";
      console.error("Attempted to send message to self in sendMessage");
      return;
    }

    if (!messageText.value.trim()) {
      error.value = "Správa nemôže byť prázdna";
      return;
    }

    // Create or get conversation
    const conversation = await getOrCreateConversation({
      ad_id: props.ad.id,
      seller_id: props.ad.user_id,
      initial_message: messageText.value.trim(),
    });

    // Redirect to conversation
    await navigateTo(`/messages/${conversation.id}`);
  } catch (err: any) {
    console.error("Error sending message:", err);
    error.value = err.message || "Nastala chyba pri odosielaní správy";
  } finally {
    isSending.value = false;
  }
};

// Close modal
const closeModal = () => {
  showModal.value = false;
  messageText.value = "";
  error.value = "";
};

// Watch for owner changes and close modal if needed
watch(isOwner, (newIsOwner) => {
  if (newIsOwner && showModal.value) {
    closeModal();
  }
});
</script>
