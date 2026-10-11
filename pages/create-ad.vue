<template>
  <div />
</template>

<script setup lang="ts">
// Legacy URL: listings are created via /create-property (the old "ads" table no longer exists)
definePageMeta({ layout: false });
await navigateTo("/create-property", { redirectCode: 301 });
</script>
