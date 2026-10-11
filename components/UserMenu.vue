<template>
  <div class="relative">
    <!-- User menu button -->
    <button
      type="button"
      class="flex items-center space-x-2 text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500"
      @click="toggleMenu"
    >
      <!-- User avatar -->
      <img
        v-if="userAvatar && !avatarLoadError"
        :src="userAvatar"
        :alt="userDisplayName || 'Používateľ'"
        class="h-8 w-8 rounded-full object-cover"
        @error="onImageError"
      />
      <div
        v-else
        class="h-8 w-8 rounded-full bg-orange-500 flex items-center justify-center"
        :title="
          avatarLoadError
            ? `Avatar failed to load for ${userDisplayName}`
            : `No avatar found for ${userDisplayName}`
        "
      >
        <span class="text-white text-sm font-medium">
          {{ (userDisplayName || "U").charAt(0).toUpperCase() }}
        </span>
      </div>

      <!-- User name (hidden on mobile) -->
      <span class="hidden md:block text-gray-700 font-medium">
        {{ userDisplayName }}
      </span>

      <!-- Dropdown arrow -->
      <svg
        class="h-4 w-4 text-gray-400 transition-transform duration-200"
        :class="{ 'rotate-180': isMenuOpen }"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </button>

    <!-- Dropdown menu -->
    <Transition
      enter-active-class="transition ease-out duration-100"
      enter-from-class="transform opacity-0 scale-95"
      enter-to-class="transform opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75"
      leave-from-class="transform opacity-100 scale-100"
      leave-to-class="transform opacity-0 scale-95"
    >
      <div
        v-if="isMenuOpen"
        class="absolute right-0 mt-2 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none z-50"
      >
        <div class="py-1">
          <!-- User info section -->
          <div class="px-4 py-3 border-b border-gray-100">
            <p class="text-sm font-medium text-gray-900">
              {{ userDisplayName }}
            </p>
            <p class="text-sm text-gray-500 truncate">
              {{ user?.email }}
            </p>
          </div>

          <!-- Menu items -->
          <NuxtLink
            to="/profile"
            class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            @click="closeMenu"
          >
            <div class="flex items-center">
              <svg
                class="h-4 w-4 mr-3 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              Môj profil
            </div>
          </NuxtLink>

          <NuxtLink
            to="/my-ads"
            class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            @click="closeMenu"
          >
            <div class="flex items-center">
              <svg
                class="h-4 w-4 mr-3 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                />
              </svg>
              Moje inzeráty
            </div>
          </NuxtLink>

          <NuxtLink
            to="/messages"
            class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            @click="closeMenu"
          >
            <div class="flex items-center justify-between">
              <div class="flex items-center">
                <svg
                  class="h-4 w-4 mr-3 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.959 8.959 0 01-4.906-1.471L3 21l2.471-5.094A8.959 8.959 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"
                  />
                </svg>
                Moje správy
              </div>
              <!-- Unread badge -->
              <span
                v-if="unreadCount > 0"
                class="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center"
              >
                {{ unreadCount > 9 ? "9+" : unreadCount }}
              </span>
            </div>
          </NuxtLink>

          <NuxtLink
            to="/create-property"
            class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            @click="closeMenu"
          >
            <div class="flex items-center">
              <svg
                class="h-4 w-4 mr-3 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                />
              </svg>
              Pridať inzerát
            </div>
          </NuxtLink>

          <div class="border-t border-gray-100 my-1"></div>

          <button
            type="button"
            class="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            @click="handleSignOut"
          >
            <div class="flex items-center">
              <svg
                class="h-4 w-4 mr-3 text-gray-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                />
              </svg>
              Odhlásiť sa
            </div>
          </button>
        </div>
      </div>
    </Transition>
  </div>
</template>

<script setup lang="ts">
// User menu dropdown component
// Shows user info and navigation options for authenticated users

const { user, userDisplayName, userAvatar, signOut } = useAuth();
const { unreadCount } = useNotifications();

const isMenuOpen = ref(false);

// Toggle menu visibility
const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value;
};

// Close menu
const closeMenu = () => {
  isMenuOpen.value = false;
};

// Handle sign out
const handleSignOut = async () => {
  try {
    await signOut();
    closeMenu();
  } catch (error) {
    console.error("Error signing out:", error);
  }
};

// Handle image loading errors
const avatarLoadError = ref(false);
const fallbackAttempted = ref(false);

const onImageError = (event: Event) => {
  // Only log in development
  if (process.dev) {
    console.warn("Failed to load user avatar:", userAvatar.value);
  }

  const img = event.target as HTMLImageElement;

  // Try fallback URL if it's a Google image and we haven't tried yet
  if (
    !fallbackAttempted.value &&
    userAvatar.value?.includes("googleusercontent.com")
  ) {
    fallbackAttempted.value = true;
    // Try without size parameter and use different format
    const fallbackUrl = userAvatar.value.replace(/=s\d+.*$/, "=s96");
    img.src = fallbackUrl;
    return;
  }

  // Set error flag to show fallback avatar
  avatarLoadError.value = true;
};

// Watch for avatar changes to reset error state
watch(userAvatar, () => {
  avatarLoadError.value = false;
  fallbackAttempted.value = false;
});

// Close menu when clicking outside
onMounted(() => {
  const handleClickOutside = (event: Event) => {
    const target = event.target as Element;
    if (isMenuOpen.value && !target.closest(".relative")) {
      closeMenu();
    }
  };

  document.addEventListener("click", handleClickOutside);

  onUnmounted(() => {
    document.removeEventListener("click", handleClickOutside);
  });
});

// Close menu on route change
const route = useRoute();
watch(
  () => route.path,
  () => {
    closeMenu();
  }
);
</script>
