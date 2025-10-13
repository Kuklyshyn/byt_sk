<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50">
    <div class="text-center">
      <div
        class="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto mb-4"
      ></div>
      <h2 class="text-xl font-semibold text-gray-900 mb-2">Prihlasovanie...</h2>
      <p class="text-gray-600">Prosím čakajte, prebieha overenie vášho účtu.</p>
    </div>
  </div>
</template>

<script setup lang="ts">
// OAuth callback page - handles authentication redirect from Google
// Automatically redirects user after successful authentication

// Set page meta
definePageMeta({
  layout: false,
});

const route = useRoute();
const router = useRouter();
const user = useSupabaseUser();

// Handle authentication callback
onMounted(async () => {
  // Wait a moment for Supabase to process the authentication
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (user.value) {
    // Get redirect destination from query params or default to home
    const redirectTo = (route.query.redirect as string) || "/";

    // Successful authentication - redirect to intended destination
    await router.push(redirectTo);
  } else {
    // Authentication failed - redirect to home with error
    await router.push({
      path: "/",
      query: { error: "auth_failed" },
    });
  }
});

// Watch for user changes in case authentication takes longer
watch(
  user,
  async (newUser) => {
    if (newUser) {
      const redirectTo = (route.query.redirect as string) || "/";
      await router.push(redirectTo);
    }
  },
  { immediate: true }
);
</script>
