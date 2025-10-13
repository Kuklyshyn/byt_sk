<template>
  <!-- Mobile Bottom Navigation -->
  <nav
    v-if="isMobile"
    class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50 safe-area-pb"
  >
    <div class="flex items-center justify-around py-2">
      <!-- Home -->
      <NuxtLink
        to="/"
        class="flex flex-col items-center p-2 min-w-0 flex-1"
        :class="[
          $route.path === '/'
            ? 'text-orange-500'
            : 'text-gray-600 hover:text-orange-500',
        ]"
      >
        <svg
          class="w-6 h-6 mb-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
          />
        </svg>
        <span class="text-xs font-medium">Domov</span>
      </NuxtLink>

      <!-- Browse -->
      <NuxtLink
        to="/ads"
        class="flex flex-col items-center p-2 min-w-0 flex-1"
        :class="[
          $route.path.startsWith('/ads')
            ? 'text-orange-500'
            : 'text-gray-600 hover:text-orange-500',
        ]"
      >
        <svg
          class="w-6 h-6 mb-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <span class="text-xs font-medium">Hľadať</span>
      </NuxtLink>

      <!-- Add Ad (Center Button) -->
      <NuxtLink
        v-if="isAuthenticated"
        to="/create-ad"
        class="flex flex-col items-center p-2 min-w-0 flex-1"
      >
        <div
          class="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mb-1 shadow-lg"
          :class="[
            $route.path === '/create-ad'
              ? 'bg-orange-600'
              : 'bg-orange-500 hover:bg-orange-600',
          ]"
        >
          <svg
            class="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M12 6v6m0 0v6m0-6h6m-6 0H6"
            />
          </svg>
        </div>
        <span class="text-xs font-medium text-orange-500">Pridať</span>
      </NuxtLink>

      <!-- Login Button (if not authenticated) -->
      <button
        v-else
        @click="$emit('show-auth')"
        class="flex flex-col items-center p-2 min-w-0 flex-1"
      >
        <div
          class="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mb-1 shadow-lg hover:bg-orange-600"
        >
          <svg
            class="w-6 h-6 text-white"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M11 16l-4-4m0 0l4-4m-4 4h14m-5 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h7a3 3 0 013 3v1"
            />
          </svg>
        </div>
        <span class="text-xs font-medium text-orange-500">Prihlásiť</span>
      </button>

      <!-- Messages -->
      <NuxtLink
        v-if="isAuthenticated"
        to="/messages"
        class="flex flex-col items-center p-2 min-w-0 flex-1 relative"
        :class="[
          $route.path.startsWith('/messages')
            ? 'text-orange-500'
            : 'text-gray-600 hover:text-orange-500',
        ]"
      >
        <div class="relative">
          <svg
            class="w-6 h-6 mb-1"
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
          <!-- Unread badge -->
          <span
            v-if="unreadCount > 0"
            class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse"
          >
            {{ unreadCount > 9 ? "9+" : unreadCount }}
          </span>
        </div>
        <span class="text-xs font-medium">Správy</span>
      </NuxtLink>

      <!-- Profile/My Ads -->
      <NuxtLink
        v-if="isAuthenticated"
        to="/my-ads"
        class="flex flex-col items-center p-2 min-w-0 flex-1"
        :class="[
          $route.path.startsWith('/my-ads') ||
          $route.path.startsWith('/profile')
            ? 'text-orange-500'
            : 'text-gray-600 hover:text-orange-500',
        ]"
      >
        <svg
          class="w-6 h-6 mb-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
          />
        </svg>
        <span class="text-xs font-medium">Profil</span>
      </NuxtLink>

      <!-- Categories (if not authenticated, replace profile) -->
      <NuxtLink
        v-else
        to="/categories"
        class="flex flex-col items-center p-2 min-w-0 flex-1"
        :class="[
          $route.path.startsWith('/categories')
            ? 'text-orange-500'
            : 'text-gray-600 hover:text-orange-500',
        ]"
      >
        <svg
          class="w-6 h-6 mb-1"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
          />
        </svg>
        <span class="text-xs font-medium">Kategórie</span>
      </NuxtLink>
    </div>
  </nav>
</template>

<script setup lang="ts">
interface Emits {
  (e: "show-auth"): void;
}

const emit = defineEmits<Emits>();

// Composables
const { isAuthenticated } = useAuth();
const { unreadCount } = useNotifications();

// Reactive state
const isMobile = ref(false);

// Check if device is mobile
const checkMobile = () => {
  if (process.client) {
    isMobile.value = window.innerWidth < 768;
  }
};

// Lifecycle
onMounted(() => {
  checkMobile();
  window.addEventListener("resize", checkMobile);
});

onUnmounted(() => {
  if (process.client) {
    window.removeEventListener("resize", checkMobile);
  }
});
</script>

<style scoped>
.safe-area-pb {
  padding-bottom: env(safe-area-inset-bottom);
}
</style>
