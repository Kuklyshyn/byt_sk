<template>
  <header class="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
    <div class="container mx-auto px-4">
      <!-- Main header -->
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center space-x-2">
          <img
            src="~/assets/images/main-logo-black.svg"
            alt="Topbyt logo"
            class="h-9 w-auto"
          />
          <span class="text-xl font-bold text-primary-teal hidden sm:block">
            Topbyt
          </span>
        </NuxtLink>

        <!-- Search bar (desktop) -->
        <div class="hidden md:flex flex-1 max-w-2xl mx-8">
          <div class="relative w-full">
            <input
              v-model="searchQuery"
              type="text"
              :placeholder="searchPlaceholder"
              class="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              @keyup.enter="handleSearch"
            />
            <button
              type="button"
              class="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-orange-500 transition-colors"
              @click="handleSearch"
            >
              <svg
                class="w-5 h-5"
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
            </button>
          </div>
        </div>

        <!-- Right side actions -->
        <div class="flex items-center space-x-1 sm:space-x-4">
          <!-- Mobile search button -->
          <button
            type="button"
            class="md:hidden p-2 text-gray-600 hover:text-orange-500 transition-colors"
            @click="showMobileSearch = !showMobileSearch"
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
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </button>

          <!-- Add listing button -->
          <NuxtLink
            v-if="isAuthenticated"
            to="/create-property"
            class="hidden sm:flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <svg
              class="w-4 h-4"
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
            <span>Pridať inzerát</span>
          </NuxtLink>

          <!-- Mobile add button -->
          <NuxtLink
            v-if="isAuthenticated"
            to="/create-property"
            class="sm:hidden p-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors"
          >
            <svg
              class="w-5 h-5"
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
          </NuxtLink>

          <!-- Messages button -->
          <NuxtLink
            v-if="isAuthenticated"
            to="/messages"
            class="hidden sm:flex items-center space-x-2 text-gray-700 hover:text-orange-500 px-3 py-2 rounded-lg font-medium transition-colors relative"
          >
            <svg
              class="w-5 h-5"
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
            <span>Správy</span>
            <!-- Unread messages badge -->
            <span
              v-if="unreadCount > 0"
              class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse"
            >
              {{ unreadCount > 9 ? "9+" : unreadCount }}
            </span>
          </NuxtLink>

          <!-- Mobile messages button -->
          <NuxtLink
            v-if="isAuthenticated"
            to="/messages"
            class="sm:hidden p-2 text-gray-700 hover:text-orange-500 rounded-lg transition-colors relative"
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
                d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-3.582 8-8 8a8.959 8.959 0 01-4.906-1.471L3 21l2.471-5.094A8.959 8.959 0 013 12c0-4.418 3.582-8 8-8s8 3.582 8 8z"
              />
            </svg>
            <!-- Unread messages badge -->
            <span
              v-if="unreadCount > 0"
              class="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center animate-pulse"
            >
              {{ unreadCount > 9 ? "9+" : unreadCount }}
            </span>
          </NuxtLink>

          <!-- User menu or login button -->
          <UserMenu v-if="isAuthenticated" />
          <div v-else class="flex items-center space-x-2">
            <NuxtLink
              to="/auth/login"
              class="text-gray-700 hover:text-orange-500 px-2 sm:px-3 py-2 rounded-lg font-medium transition-colors text-sm whitespace-nowrap"
            >
              Prihlásiť sa
            </NuxtLink>
            <NuxtLink
              to="/auth/register"
              class="bg-orange-500 hover:bg-orange-600 text-white px-3 sm:px-4 py-2 rounded-lg font-medium transition-colors text-sm whitespace-nowrap"
            >
              Registrácia
            </NuxtLink>
          </div>

          <!-- Mobile menu button -->
          <button
            type="button"
            class="md:hidden p-2 text-gray-600 hover:text-orange-500 transition-colors"
            @click="showMobileMenu = !showMobileMenu"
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
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Main navigation (desktop) -->
      <nav
        class="hidden md:flex items-center space-x-6 pb-2 text-sm"
        aria-label="Hlavná navigácia"
      >
        <NuxtLink
          v-for="item in mainNav"
          :key="item.to"
          :to="item.to"
          :lang="item.lang"
          class="py-1 font-medium transition-colors border-b-2"
          :class="
            isActiveNav(item.to)
              ? 'text-orange-500 border-orange-500'
              : 'text-gray-700 border-transparent hover:text-orange-500'
          "
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <!-- Mobile search bar -->
      <div v-if="showMobileSearch" class="md:hidden pb-4">
        <div class="relative">
          <input
            v-model="searchQuery"
            type="text"
            :placeholder="searchPlaceholder"
            class="w-full pl-4 pr-12 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            @keyup.enter="handleSearch"
          />
          <button
            type="button"
            class="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 text-gray-400 hover:text-orange-500 transition-colors"
            @click="handleSearch"
          >
            <svg
              class="w-5 h-5"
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
          </button>
        </div>
      </div>

      <!-- Mobile navigation menu -->
      <div
        v-if="showMobileMenu"
        class="md:hidden border-t border-gray-200 py-4"
      >
        <nav class="space-y-2">
          <NuxtLink
            v-for="item in mainNav"
            :key="item.to"
            :to="item.to"
            :lang="item.lang"
            class="block px-4 py-2 text-gray-700 hover:text-orange-500 hover:bg-gray-50 rounded-lg transition-colors"
            @click="showMobileMenu = false"
          >
            {{ item.label }}
          </NuxtLink>

          <template v-if="isAuthenticated">
            <NuxtLink
              to="/my-ads"
              class="block px-4 py-2 text-gray-700 hover:text-orange-500 hover:bg-gray-50 rounded-lg transition-colors"
              @click="showMobileMenu = false"
            >
              Moje inzeráty
            </NuxtLink>
            <NuxtLink
              to="/messages"
              class="block px-4 py-2 text-gray-700 hover:text-orange-500 hover:bg-gray-50 rounded-lg transition-colors"
              @click="showMobileMenu = false"
            >
              Správy
            </NuxtLink>
            <NuxtLink
              to="/create-property"
              class="block px-4 py-2 text-orange-500 font-medium hover:bg-orange-50 rounded-lg transition-colors"
              @click="showMobileMenu = false"
            >
              Pridať inzerát
            </NuxtLink>
          </template>

          <template v-else>
            <NuxtLink
              to="/auth/login"
              class="block px-4 py-2 text-gray-700 hover:text-orange-500 hover:bg-gray-50 rounded-lg transition-colors"
              @click="showMobileMenu = false"
            >
              Prihlásiť sa
            </NuxtLink>
            <NuxtLink
              to="/auth/register"
              class="block px-4 py-2 text-orange-500 font-medium hover:bg-orange-50 rounded-lg transition-colors"
              @click="showMobileMenu = false"
            >
              Registrácia
            </NuxtLink>
          </template>
        </nav>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
// App header component with OLX-style navigation and search

const { isAuthenticated } = useAuth();
const user = useSupabaseUser();
const supabase = useSupabaseClient();
const router = useRouter();

// Unread messages count
const unreadCount = ref(0);

// Get unread messages count using direct query
const updateUnreadCount = async () => {
  // Try to get user from multiple sources
  let userId = user.value?.id;

  if (!userId) {
    try {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();
      userId = authUser?.id;
    } catch (error) {
      console.error("Error getting user:", error);
    }
  }

  if (!userId) {
    unreadCount.value = 0;
    return;
  }

  try {
    // Direct query to messages table
    const { count, error } = await supabase
      .from("messages")
      .select("*", { count: "exact", head: true })
      .eq("recipient_id", userId)
      .is("read_at", null);

    if (error) {
      console.error("Error getting unread count:", error);
      unreadCount.value = 0;
      return;
    }

    // Handle NaN or null count
    const validCount = count !== null && !isNaN(count) ? count : 0;
    unreadCount.value = validCount;

    // If count query returned NaN, use manual count as fallback
    if (isNaN(count) || count === null) {
      const { data: allUnreadMessages, error: unreadError } = await supabase
        .from("messages")
        .select("id")
        .eq("recipient_id", userId)
        .is("read_at", null);

      if (!unreadError) {
        const manualCount = allUnreadMessages?.length || 0;
        unreadCount.value = manualCount;
      }
    }
  } catch (error) {
    console.error("Error getting unread count:", error);
    unreadCount.value = 0;
  }
};

// Subscribe to messages changes
const subscribeToMessages = async () => {
  // Get user ID the same way as updateUnreadCount
  let userId = user.value?.id;

  if (!userId) {
    try {
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();
      userId = authUser?.id;
    } catch (error) {
      console.error("Error getting user for subscription:", error);
    }
  }

  if (!userId) {
    
    return null;
  }

 

  const channel = supabase
    .channel("messages_notifications")
    .on(
      "postgres_changes",
      {
        event: "INSERT",
        schema: "public",
        table: "messages",
        filter: `recipient_id=eq.${userId}`,
      },
      () => {
        
        updateUnreadCount();
      }
    )
    .on(
      "postgres_changes",
      {
        event: "UPDATE",
        schema: "public",
        table: "messages",
        filter: `recipient_id=eq.${userId}`,
      },
      () => {
        
        updateUnreadCount();
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
};
// Computed placeholder with fallback
const searchPlaceholder = computed(() => {
  return "Hľadajte nehnuteľnosti… (napr. 3-izbový byt Bratislava)";
});

// Alternative way to get user
const getCurrentUser = async () => {
  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();
  return authUser;
};

// Watch unread count changes
watch(unreadCount, (newCount) => {
  // Unread count updated
});

// Main navigation shared by the desktop bar and the mobile menu
const mainNav: { to: string; label: string; lang?: string }[] = [
  { to: "/properties", label: "Nehnuteľnosti" },
  { to: "/hypotecna-kalkulacka", label: "Hypotekárna kalkulačka" },
  { to: "/blog", label: "Blog" },
  { to: "/ukrajinci", label: "🇺🇦 Для українців", lang: "uk" },
];

const isActiveNav = (to: string) =>
  route.path === to || route.path.startsWith(`${to}/`);

// Component state
const searchQuery = ref("");
const showMobileSearch = ref(false);
const showMobileMenu = ref(false);

// Handle search
const handleSearch = () => {
  if (searchQuery.value.trim()) {
    router.push({
      path: "/properties",
      query: { q: searchQuery.value.trim() },
    });
    showMobileSearch.value = false;
  }
};

// Close mobile menus when route changes
const route = useRoute();
watch(
  () => route.path,
  () => {
    showMobileSearch.value = false;
    showMobileMenu.value = false;
  }
);

// Notifications subscription
let notificationSubscription: any = null;

// Close mobile menus when clicking outside
onMounted(async () => {
  const handleClickOutside = (event: Event) => {
    const target = event.target as Element;
    if (!target.closest("header")) {
      showMobileSearch.value = false;
      showMobileMenu.value = false;
    }
  };

  document.addEventListener("click", handleClickOutside);

  // Initialize message notifications for authenticated users
  const authUser = await getCurrentUser();
  if (isAuthenticated.value && (user.value?.id || authUser?.id)) {
    await updateUnreadCount();
    notificationSubscription = subscribeToMessages();
  }

  onUnmounted(() => {
    document.removeEventListener("click", handleClickOutside);
    if (notificationSubscription) {
      notificationSubscription.unsubscribe();
    }
  });
});

// Watch for authentication changes
watch(isAuthenticated, async (newValue) => {
  if (newValue) {
    let userId = user.value?.id;
    if (!userId) {
      const authUser = await getCurrentUser();
      userId = authUser?.id;
    }

    if (userId) {
      // User logged in, initialize message notifications
      await updateUnreadCount();
      notificationSubscription = subscribeToMessages();
    }
  } else {
    // User logged out, cleanup
    if (notificationSubscription) {
      notificationSubscription.unsubscribe();
      notificationSubscription = null;
    }
  }
});

// Watch for user data loading
watch(
  user,
  async (newUser) => {
    if (newUser?.id && isAuthenticated.value && !notificationSubscription) {
      await updateUnreadCount();
      notificationSubscription = subscribeToMessages();
    } else if (
      !newUser?.id &&
      isAuthenticated.value &&
      !notificationSubscription
    ) {
      // Try alternative method if useSupabaseUser doesn't work
      const authUser = await getCurrentUser();
      if (authUser?.id) {
        await updateUnreadCount();
        notificationSubscription = subscribeToMessages();
      }
    } else if (!newUser?.id) {
      // User logged out
      unreadCount.value = 0;
    }
  },
  { immediate: true }
);
</script>
