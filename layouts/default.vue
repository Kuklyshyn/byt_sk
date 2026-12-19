<template>
  <div class="min-h-screen flex flex-col bg-light-gray">
    <!-- Header -->
    <AppHeader />

    <!-- Main content -->
    <main class="flex-1 pb-16 md:pb-0">
      <slot />
    </main>

    <!-- Footer (hidden on mobile) -->
    <AppFooter class="hidden md:block" />

    <!-- Mobile Navigation -->
    <MobileNavigation />

    <!-- Cookie consent is collected by the Google AdSense privacy message (Privacy & messaging). -->
  </div>
</template>

<script setup lang="ts">
// Default layout with header, footer and authentication modal
</script>
