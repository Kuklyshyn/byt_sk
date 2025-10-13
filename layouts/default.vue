<template>
  <div class="min-h-screen flex flex-col bg-light-gray">
    <!-- Header -->
    <AppHeader @show-auth="showAuthModal = true" />

    <!-- Main content -->
    <main class="flex-1 pb-16 md:pb-0">
      <slot />
    </main>

    <!-- Footer (hidden on mobile) -->
    <AppFooter @show-auth="showAuthModal = true" class="hidden md:block" />

    <!-- Mobile Navigation -->
    <MobileNavigation @show-auth="showAuthModal = true" />

    <!-- Authentication Modal -->
    <SimpleAuthModal
      :is-open="showAuthModal"
      @close="showAuthModal = false"
      @success="handleAuthSuccess"
    />

    <!-- Cookie Consent Banner -->
    <div
      v-if="showCookieBanner"
      class="fixed bottom-0 left-0 right-0 bg-white border-t-2 border-orange-500 shadow-lg z-50 p-4"
    >
      <div class="container mx-auto">
        <div
          class="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4"
        >
          <!-- Cookie info -->
          <div class="flex-1">
            <h3 class="text-sm font-semibold text-gray-900 mb-1">
              🍪 Používame cookies pre lepší zážitok
            </h3>
            <p class="text-xs text-gray-600">
              Táto stránka používa cookies. Kliknutím na "Prijať všetko"
              súhlasíte s používaním všetkých cookies.
              <NuxtLink
                to="/legal/cookies"
                class="text-orange-600 hover:text-orange-700 underline"
              >
                Viac informácií
              </NuxtLink>
            </p>
          </div>

          <!-- Action buttons -->
          <div class="flex gap-2">
            <button
              @click="rejectCookies"
              class="px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Len nevyhnutné
            </button>
            <button
              @click="acceptCookies"
              class="px-4 py-2 text-sm bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              Prijať všetko
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
// Default layout with header, footer and authentication modal

const showAuthModal = ref(false);
const showCookieBanner = ref(true); // Always show for testing

// Handle authentication success
const handleAuthSuccess = () => {
  showAuthModal.value = false;
  // Redirect will be handled by the callback page
};

// Cookie consent handlers

const acceptCookies = () => {
  const preferences = {
    essential: true,
    analytics: true,
    functional: true,
    marketing: true,
    consentDate: new Date().toISOString(),
    consentVersion: "1.0",
  };

  if (process.client) {
    localStorage.setItem("cookie-consent", JSON.stringify(preferences));

    // Dispatch event for other listeners
    window.dispatchEvent(
      new CustomEvent("cookie-consent-updated", {
        detail: preferences,
      })
    );
  }
  showCookieBanner.value = false;
};

const rejectCookies = () => {
  const preferences = {
    essential: true,
    analytics: false,
    functional: false,
    marketing: false,
    consentDate: new Date().toISOString(),
    consentVersion: "1.0",
  };

  if (process.client) {
    localStorage.setItem("cookie-consent", JSON.stringify(preferences));

    // Dispatch event for other listeners
    window.dispatchEvent(
      new CustomEvent("cookie-consent-updated", {
        detail: preferences,
      })
    );
  }
  showCookieBanner.value = false;
};

// Check for existing consent on mount
onMounted(() => {
  if (process.client) {
    const saved = localStorage.getItem("cookie-consent");
    if (saved) {
      showCookieBanner.value = false;

      // Restore consent settings
      try {
        const preferences = JSON.parse(saved);
      } catch (error) {
        console.error("Error parsing saved consent:", error);
      }
    } else {
      showCookieBanner.value = true;
    }
  }
});
</script>
