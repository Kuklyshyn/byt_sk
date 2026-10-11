<template>
  <div />
</template>

<script setup lang="ts">
// Legacy URL: seller profiles live under /profile/:id (the old "ads" table no longer exists)
definePageMeta({ layout: false });
const route = useRoute();
await navigateTo(`/profile/${route.params.id}`, { redirectCode: 301 });
</script>
